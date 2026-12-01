import { NextResponse } from "next/server";
import { z } from "zod";
import { registerUserWithPassword } from "@/features/subscription/server/auth-session.service";

export const runtime = "nodejs";

const RegisterSchema = z.object({
  email: z.string().email("Format email tidak valid."),
  displayName: z
    .string()
    .trim()
    .min(2, "Nama tampilan minimal 2 karakter.")
    .max(80, "Nama tampilan maksimal 80 karakter."),
  password: z.string().min(6, "Kata sandi minimal 6 karakter.").max(128),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = RegisterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Data pendaftaran tidak valid.",
        },
        { status: 400 },
      );
    }

    const result = await registerUserWithPassword(parsed.data);
    if (!result.success) {
      return NextResponse.json(result, { status: 409 });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("[POST /api/auth/register]", error);
    return NextResponse.json(
      { success: false, error: "Gagal memproses pendaftaran akun." },
      { status: 500 },
    );
  }
}
