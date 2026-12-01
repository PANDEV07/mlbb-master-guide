import { NextResponse } from "next/server";
import { z } from "zod";
import { setOwnerPreviewFreeMode } from "@/features/subscription/server/auth-session.service";

export const runtime = "nodejs";

const PreviewModeSchema = z.object({
  enabled: z.boolean(),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = PreviewModeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Parameter mode pratinjau tidak valid." },
        { status: 400 },
      );
    }

    const result = await setOwnerPreviewFreeMode(parsed.data.enabled);
    if (!result.success) {
      return NextResponse.json(result, { status: 403 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("[POST /api/subscription/preview-mode]", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengubah mode pratinjau." },
      { status: 500 },
    );
  }
}
