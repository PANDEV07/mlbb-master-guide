import { NextResponse } from "next/server";
import { getCurrentViewer } from "@/features/subscription/server/auth-session.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const viewer = await getCurrentViewer();
  return NextResponse.json({
    success: true,
    viewer,
  });
}
