import { NextResponse } from "next/server";
import { z } from "zod";
import { grantOrRevokeProByOwner } from "@/features/subscription/server/auth-session.service";

export const runtime = "nodejs";

const OwnerGrantSchema = z.object({
  targetEmail: z.string().email("Format email target tidak valid."),
  action: z.enum(["GRANT_30D", "GRANT_90D", "GRANT_LIFETIME", "REVOKE"]),
  note: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = OwnerGrantSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Permintaan tidak valid.",
        },
        { status: 400 },
      );
    }

    const result = await grantOrRevokeProByOwner(parsed.data);
    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("[POST /api/subscription/owner-grant]", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui akses VIP pengguna." },
      { status: 500 },
    );
  }
}
