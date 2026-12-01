import { NextResponse } from "next/server";
import { logoutCurrentSession } from "@/features/subscription/server/auth-session.service";

export const runtime = "nodejs";

export async function POST() {
  await logoutCurrentSession();
  return NextResponse.json({ success: true });
}
