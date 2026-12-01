import { NextResponse } from "next/server";
import { z } from "zod";
import { loginUserWithPassword } from "@/features/subscription/server/auth-session.service";

export const runtime = "nodejs";

const LoginSchema = z.object({
  email: z.string().email("Format email tidak valid."),
  password: z.string().min(1, "Kata sandi wajib diisi.").max(128),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = LoginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Data masuk tidak valid.",
        },
        { status: 400 },
      );
    }

    const result = await loginUserWithPassword(parsed.data);
    if (!result.success) {
      return NextResponse.json(result, { status: 401 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("[POST /api/auth/login]", error);
    return NextResponse.json(
      { success: false, error: "Gagal memproses proses masuk." },
      { status: 500 },
    );
  }
}
