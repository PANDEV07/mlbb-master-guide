import type {
  ActiveSubscriptionSummary,
  UserRole,
} from "../types/subscription.types";

export function parseOwnerEmails(rawEnv: string | undefined): Set<string> {
  if (!rawEnv) return new Set();
  return new Set(
    rawEnv
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter((item) => item.length > 3 && item.includes("@")),
  );
}

export function isOwnerEmail(
  email: string,
  ownerEmailsEnv: string | undefined = process.env.OWNER_EMAILS,
): boolean {
  const set = parseOwnerEmails(ownerEmailsEnv);
  return set.has(email.trim().toLowerCase());
}

export function resolveEffectiveRole(
  dbRole: string,
  email: string,
  ownerEmailsEnv: string | undefined = process.env.OWNER_EMAILS,
): UserRole {
  if (isOwnerEmail(email, ownerEmailsEnv)) return "OWNER";
  if (dbRole === "OWNER" || dbRole === "ADMIN") return dbRole;
  return "USER";
}

export function isSubscriptionCurrentlyActive(
  sub: Pick<ActiveSubscriptionSummary, "status" | "expiresAt"> | null,
  now: Date = new Date(),
): boolean {
  if (!sub || sub.status !== "ACTIVE") return false;
  if (sub.expiresAt === null) return true; // VIP Lifetime
  return new Date(sub.expiresAt).getTime() > now.getTime();
}

export function evaluateProAccess(params: {
  role: UserRole | null;
  activeSubscription: ActiveSubscriptionSummary | null;
  previewFreeMode: boolean;
  now?: Date;
}): {
  hasRealProAccess: boolean;
  hasProAccess: boolean;
  accessSource: "OWNER" | "SUBSCRIPTION" | "FREE";
} {
  const { role, activeSubscription, previewFreeMode, now = new Date() } = params;

  const isPrivileged = role === "OWNER" || role === "ADMIN";
  const subActive = isSubscriptionCurrentlyActive(activeSubscription, now);
  const hasRealProAccess = isPrivileged || subActive;

  // Owner/Admin boleh menyalakan mode pratinjau User Gratis untuk menguji paywall
  const hasProAccess =
    isPrivileged && previewFreeMode ? false : hasRealProAccess;

  const accessSource: "OWNER" | "SUBSCRIPTION" | "FREE" = !hasProAccess
    ? "FREE"
    : isPrivileged
      ? "OWNER"
      : "SUBSCRIPTION";

  return {
    hasRealProAccess,
    hasProAccess,
    accessSource,
  };
}
