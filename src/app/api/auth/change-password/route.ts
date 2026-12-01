import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { appUsers } from "@/lib/db/schema";
import { getCurrentViewer } from "@/features/subscription/server/auth-session.service";
import {
  hashPassword,
  verifyPassword,
} from "@/features/subscription/server/password";

export const runtime = "nodejs";

const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Kata sandi saat ini wajib diisi."),
  newPassword: z
    .string()
    .min(6, "Kata sandi baru minimal 6 karakter.")
    .max(128),
});

export async function POST(request: Request) {
  try {
    const viewer = await getCurrentViewer();
    if (!viewer.authenticated || !viewer.user) {
      return NextResponse.json(
        { success: false, error: "Silakan masuk terlebih dahulu." },
        { status: 401 },
      );
    }

    const body: unknown = await request.json();
    const parsed = ChangePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error:
            parsed.error.issues[0]?.message ?? "Format kata sandi tidak valid.",
        },
        { status: 400 },
      );
    }

    const db = getDb();
    const rows = await db
      .select()
      .from(appUsers)
      .where(eq(appUsers.id, viewer.user.id))
      .limit(1);

    const user = rows[0];
    if (!user || !verifyPassword(parsed.data.currentPassword, user.passwordHash)) {
      return NextResponse.json(
        { success: false, error: "Kata sandi saat ini tidak cocok." },
        { status: 400 },
      );
    }

    await db
      .update(appUsers)
      .set({ passwordHash: hashPassword(parsed.data.newPassword) })
      .where(eq(appUsers.id, user.id));

    return NextResponse.json({
      success: true,
      message: "Kata sandi berhasil diperbarui.",
    });
  } catch (error) {
    console.error("[POST /api/auth/change-password]", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui kata sandi." },
      { status: 500 },
    );
  }
}
