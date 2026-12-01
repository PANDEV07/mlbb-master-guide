import { cache } from "react";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { and, desc, eq, gt } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import {
  appUsers,
  userSessions,
  userSubscriptions,
} from "@/lib/db/schema";
import {
  computeExpiryDate,
  formatPlanLabel,
  getPlanByCode,
} from "../data/plans";
import {
  evaluateProAccess,
  isSubscriptionCurrentlyActive,
  resolveEffectiveRole,
} from "./access-evaluator";
import {
  generateSessionToken,
  hashPassword,
  hashSessionToken,
  verifyPassword,
} from "./password";
import type {
  ActiveSubscriptionSummary,
  AuthViewer,
  PaymentProvider,
  SubscriptionPlanCode,
  SubscriptionStatus,
  UserRole,
} from "../types/subscription.types";

export const SESSION_COOKIE_NAME = "mlbb_master_session";
const SESSION_TTL_DAYS = 30;
const VIEWER_CACHE_TTL_MS = 60 * 1000; // 60 detik per token di memori Lambda
const MAX_VIEWER_CACHE_ENTRIES = 500;

const viewerMemCache = new Map<
  string,
  { viewer: AuthViewer; expiresAt: number }
>();

export function invalidateViewerCacheByTokenHash(tokenHash: string): void {
  viewerMemCache.delete(tokenHash);
}

export function invalidateViewerCacheByUserId(userId: string): void {
  for (const [key, entry] of viewerMemCache.entries()) {
    if (entry.viewer.user?.id === userId) {
      viewerMemCache.delete(key);
    }
  }
}

function mapSubscriptionRow(
  row: typeof userSubscriptions.$inferSelect,
): ActiveSubscriptionSummary {
  return {
    id: row.id,
    planCode: row.planCode as SubscriptionPlanCode,
    planLabel: formatPlanLabel(row.planCode),
    status: row.status as SubscriptionStatus,
    provider: row.provider as PaymentProvider,
    amountIdr: row.amountIdr,
    startsAt: row.startsAt.toISOString(),
    expiresAt: row.expiresAt ? row.expiresAt.toISOString() : null,
    note: row.note ?? null,
  };
}

function createGuestViewer(): AuthViewer {
  return {
    authenticated: false,
    user: null,
    hasRealProAccess: false,
    previewFreeMode: false,
    hasProAccess: false,
    accessSource: "FREE",
    activeSubscription: null,
    recentSubscriptions: [],
  };
}

/**
 * Mengambil status sesi & hak akses Pro pengguna saat ini secara aman di server.
 * Menggunakan React.cache() agar hanya 1 query per request halaman.
 */
export const getCurrentViewer = cache(async (): Promise<AuthViewer> => {
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!rawToken || rawToken.length < 32) {
      return createGuestViewer();
    }

    const tokenHash = hashSessionToken(rawToken);
    const nowMs = Date.now();
    const cached = viewerMemCache.get(tokenHash);
    if (cached && cached.expiresAt > nowMs) {
      return cached.viewer;
    }

    const db = getDb();
    const now = new Date(nowMs);

    const sessionRows = await db
      .select({
        sessionId: userSessions.id,
        previewFreeMode: userSessions.previewFreeMode,
        expiresAt: userSessions.expiresAt,
        userId: appUsers.id,
        email: appUsers.email,
        displayName: appUsers.displayName,
        role: appUsers.role,
      })
      .from(userSessions)
      .innerJoin(appUsers, eq(userSessions.userId, appUsers.id))
      .where(
        and(
          eq(userSessions.tokenHash, tokenHash),
          gt(userSessions.expiresAt, now),
        ),
      )
      .limit(1);

    const session = sessionRows[0];
    if (!session) {
      return createGuestViewer();
    }

    const effectiveRole: UserRole = resolveEffectiveRole(
      session.role,
      session.email,
    );

    // Sinkronkan role OWNER ke DB bila email baru ditambahkan ke OWNER_EMAILS
    if (effectiveRole === "OWNER" && session.role !== "OWNER") {
      await db
        .update(appUsers)
        .set({ role: "OWNER" })
        .where(eq(appUsers.id, session.userId))
        .catch(() => undefined);
    }

    const subRows = await db
      .select()
      .from(userSubscriptions)
      .where(eq(userSubscriptions.userId, session.userId))
      .orderBy(desc(userSubscriptions.createdAt))
      .limit(10);

    const mappedSubs = subRows.map(mapSubscriptionRow);
    const activeSubscription =
      mappedSubs.find((s) => isSubscriptionCurrentlyActive(s, now)) ?? null;

    const previewFreeMode =
      (effectiveRole === "OWNER" || effectiveRole === "ADMIN") &&
      session.previewFreeMode;

    const access = evaluateProAccess({
      role: effectiveRole,
      activeSubscription,
      previewFreeMode,
      now,
    });

    const viewer: AuthViewer = {
      authenticated: true,
      user: {
        id: session.userId,
        email: session.email,
        displayName: session.displayName,
        role: effectiveRole,
      },
      hasRealProAccess: access.hasRealProAccess,
      previewFreeMode,
      hasProAccess: access.hasProAccess,
      accessSource: access.accessSource,
      activeSubscription,
      recentSubscriptions: mappedSubs,
    };

    if (viewerMemCache.size >= MAX_VIEWER_CACHE_ENTRIES) {
      const oldestKey = viewerMemCache.keys().next().value;
      if (oldestKey) viewerMemCache.delete(oldestKey);
    }
    viewerMemCache.set(tokenHash, {
      viewer,
      expiresAt: nowMs + VIEWER_CACHE_TTL_MS,
    });

    return viewer;
  } catch (error) {
    console.error("[getCurrentViewer]", error);
    return createGuestViewer();
  }
});

/**
 * Guard wajib untuk seluruh API Pro (`/api/draft/builds`, `/api/matchups/*`, `/api/counters/analyze`).
 * Mengembalikan `null` jika diizinkan, atau `NextResponse` 403 bila belum berlangganan Pro.
 */
export async function requireProApiAccess(): Promise<NextResponse | null> {
  const viewer = await getCurrentViewer();
  if (viewer.hasProAccess) return null;

  return NextResponse.json(
    {
      success: false,
      code: "PRO_REQUIRED",
      error: viewer.authenticated
        ? "Fitur ini khusus pelanggan MLBB Master Pro. Aktifkan Pro Pass untuk membuka akses penuh."
        : "Masuk dan aktifkan MLBB Master Pro untuk menggunakan fitur analisis ini.",
    },
    { status: 403 },
  );
}

async function createSessionCookieForUser(userId: string): Promise<void> {
  const rawToken = generateSessionToken();
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(
    Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000,
  );

  const db = getDb();
  await db.insert(userSessions).values({
    userId,
    tokenHash,
    previewFreeMode: false,
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function registerUserWithPassword(params: {
  email: string;
  displayName: string;
  password: string;
}): Promise<
  | { success: true; user: { id: string; email: string; displayName: string; role: UserRole } }
  | { success: false; error: string }
> {
  const email = params.email.trim().toLowerCase();
  const displayName = params.displayName.trim();
  const password = params.password;

  if (!email.includes("@") || email.length < 5) {
    return { success: false, error: "Format email tidak valid." };
  }
  if (displayName.length < 2 || displayName.length > 80) {
    return {
      success: false,
      error: "Nama tampilan harus antara 2 hingga 80 karakter.",
    };
  }
  if (password.length < 6) {
    return { success: false, error: "Kata sandi minimal 6 karakter." };
  }

  const db = getDb();
  const existing = await db
    .select({ id: appUsers.id })
    .from(appUsers)
    .where(eq(appUsers.email, email))
    .limit(1);

  if (existing.length > 0) {
    return {
      success: false,
      error: "Email ini sudah terdaftar. Silakan masuk dengan akun tersebut.",
    };
  }

  const role: UserRole = resolveEffectiveRole("USER", email);
  const passwordHash = hashPassword(password);

  const inserted = await db
    .insert(appUsers)
    .values({
      email,
      displayName,
      passwordHash,
      role,
    })
    .returning({
      id: appUsers.id,
      email: appUsers.email,
      displayName: appUsers.displayName,
      role: appUsers.role,
    });

  const user = inserted[0];
  if (!user) {
    return { success: false, error: "Gagal membuat akun baru." };
  }

  await createSessionCookieForUser(user.id);

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      role: user.role as UserRole,
    },
  };
}

export async function loginUserWithPassword(params: {
  email: string;
  password: string;
}): Promise<
  | { success: true; user: { id: string; email: string; displayName: string; role: UserRole } }
  | { success: false; error: string }
> {
  const email = params.email.trim().toLowerCase();
  const db = getDb();

  const rows = await db
    .select()
    .from(appUsers)
    .where(eq(appUsers.email, email))
    .limit(1);

  const user = rows[0];
  if (!user || !verifyPassword(params.password, user.passwordHash)) {
    return {
      success: false,
      error: "Email atau kata sandi salah.",
    };
  }

  const effectiveRole = resolveEffectiveRole(user.role, user.email);
  if (effectiveRole !== user.role) {
    await db
      .update(appUsers)
      .set({ role: effectiveRole })
      .where(eq(appUsers.id, user.id));
  }

  await createSessionCookieForUser(user.id);

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      role: effectiveRole,
    },
  };
}

export async function logoutCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    const tokenHash = hashSessionToken(rawToken);
    invalidateViewerCacheByTokenHash(tokenHash);
    const db = getDb();
    await db
      .delete(userSessions)
      .where(eq(userSessions.tokenHash, tokenHash))
      .catch(() => undefined);
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function setOwnerPreviewFreeMode(
  enabled: boolean,
): Promise<{ success: boolean; previewFreeMode?: boolean; error?: string }> {
  const viewer = await getCurrentViewer();
  if (
    !viewer.authenticated ||
    !viewer.user ||
    (viewer.user.role !== "OWNER" && viewer.user.role !== "ADMIN")
  ) {
    return { success: false, error: "Hanya akun Owner/Admin yang dapat menggunakan mode pratinjau." };
  }

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) {
    return { success: false, error: "Sesi tidak ditemukan." };
  }

  const tokenHash = hashSessionToken(rawToken);
  const db = getDb();
  await db
    .update(userSessions)
    .set({ previewFreeMode: enabled })
    .where(eq(userSessions.tokenHash, tokenHash));
  invalidateViewerCacheByTokenHash(tokenHash);

  return { success: true, previewFreeMode: enabled };
}

export async function activateSubscriptionForUser(params: {
  userId: string;
  planCode: SubscriptionPlanCode;
  provider: PaymentProvider;
  externalOrderId?: string;
  note?: string;
}): Promise<ActiveSubscriptionSummary> {
  const db = getDb();
  const now = new Date();
  const plan = getPlanByCode(params.planCode);
  const amountIdr =
    params.provider === "OWNER_GRANT" ? 0 : (plan?.priceIdr ?? 0);

  // Perpanjang dari tanggal berakhir langganan aktif saat ini bila masih aktif
  const existing = await db
    .select()
    .from(userSubscriptions)
    .where(
      and(
        eq(userSubscriptions.userId, params.userId),
        eq(userSubscriptions.status, "ACTIVE"),
      ),
    )
    .orderBy(desc(userSubscriptions.expiresAt))
    .limit(1);

  const currentActive = existing[0];
  const baseStart =
    currentActive?.expiresAt && currentActive.expiresAt > now
      ? currentActive.expiresAt
      : now;

  const expiresAt = computeExpiryDate(params.planCode, baseStart);
  const externalOrderId =
    params.externalOrderId ??
    `${params.provider}-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  const inserted = await db
    .insert(userSubscriptions)
    .values({
      userId: params.userId,
      planCode: params.planCode,
      status: "ACTIVE",
      provider: params.provider,
      externalOrderId,
      amountIdr,
      startsAt: now,
      expiresAt,
      note: params.note ?? null,
    })
    .returning();

  invalidateViewerCacheByUserId(params.userId);
  return mapSubscriptionRow(inserted[0]!);
}

export async function grantOrRevokeProByOwner(params: {
  targetEmail: string;
  action: "GRANT_30D" | "GRANT_90D" | "GRANT_LIFETIME" | "REVOKE";
  note?: string;
}): Promise<{ success: true; message: string } | { success: false; error: string }> {
  const viewer = await getCurrentViewer();
  if (
    !viewer.authenticated ||
    !viewer.user ||
    (viewer.user.role !== "OWNER" && viewer.user.role !== "ADMIN")
  ) {
    return { success: false, error: "Akses ditolak. Khusus Owner/Admin." };
  }

  const email = params.targetEmail.trim().toLowerCase();
  const db = getDb();

  const users = await db
    .select()
    .from(appUsers)
    .where(eq(appUsers.email, email))
    .limit(1);

  const target = users[0];
  if (!target) {
    return {
      success: false,
      error: `Akun dengan email ${email} belum terdaftar. Minta pengguna mendaftar terlebih dahulu di /login.`,
    };
  }

  if (params.action === "REVOKE") {
    await db
      .update(userSubscriptions)
      .set({ status: "CANCELED", note: params.note ?? "Dicabut oleh Owner" })
      .where(
        and(
          eq(userSubscriptions.userId, target.id),
          eq(userSubscriptions.status, "ACTIVE"),
        ),
      );
    invalidateViewerCacheByUserId(target.id);
    return {
      success: true,
      message: `Akses Pro untuk ${target.email} telah dinonaktifkan.`,
    };
  }

  const planCode: SubscriptionPlanCode =
    params.action === "GRANT_LIFETIME"
      ? "VIP_LIFETIME"
      : params.action === "GRANT_90D"
        ? "PRO_SEASON"
        : "PRO_MONTHLY";

  await activateSubscriptionForUser({
    userId: target.id,
    planCode,
    provider: "OWNER_GRANT",
    note: params.note ?? `Diberikan langsung oleh Owner (${viewer.user.email})`,
  });

  return {
    success: true,
    message: `Akses ${formatPlanLabel(planCode)} berhasil diaktifkan untuk ${target.email}.`,
  };
}
