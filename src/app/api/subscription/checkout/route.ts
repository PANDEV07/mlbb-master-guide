import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/client";
import { userSubscriptions } from "@/lib/db/schema";
import {
  activateSubscriptionForUser,
  getCurrentViewer,
} from "@/features/subscription/server/auth-session.service";
import {
  createMidtransSnapTransaction,
  getMidtransConfig,
} from "@/features/subscription/server/midtrans";
import { getPlanByCode } from "@/features/subscription/data/plans";

export const runtime = "nodejs";

const CheckoutSchema = z.object({
  planCode: z.enum(["PRO_MONTHLY", "PRO_SEASON"]),
  paymentMethod: z
    .enum(["QRIS", "GOPAY", "DANA", "OVO", "VA_BCA"])
    .default("QRIS"),
});

export async function POST(request: Request) {
  try {
    const viewer = await getCurrentViewer();
    if (!viewer.authenticated || !viewer.user) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Silakan masuk atau daftar akun terlebih dahulu sebelum berlangganan.",
        },
        { status: 401 },
      );
    }

    const body: unknown = await request.json();
    const parsed = CheckoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Pilihan paket langganan tidak valid." },
        { status: 400 },
      );
    }

    const plan = getPlanByCode(parsed.data.planCode);
    if (!plan) {
      return NextResponse.json(
        { success: false, error: "Paket tidak ditemukan." },
        { status: 404 },
      );
    }

    // 1. Jalur Produksi / Midtrans Snap (aktif otomatis begitu MIDTRANS_SERVER_KEY diisi di env)
    const midtransCfg = getMidtransConfig();
    if (midtransCfg) {
      const orderId = `MLBB-${plan.code}-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 7)
        .toUpperCase()}`;

      const db = getDb();
      await db.insert(userSubscriptions).values({
        userId: viewer.user.id,
        planCode: plan.code,
        status: "PENDING",
        provider: "MIDTRANS",
        externalOrderId: orderId,
        amountIdr: plan.priceIdr,
        startsAt: new Date(),
        expiresAt: null,
        note: `Menunggu pembayaran Midtrans (${midtransCfg.isProduction ? "Live" : "Sandbox"})`,
      });

      const snap = await createMidtransSnapTransaction({
        orderId,
        amountIdr: plan.priceIdr,
        planCode: plan.code,
        planName: plan.name,
        customerName: viewer.user.displayName,
        customerEmail: viewer.user.email,
      });

      if (!snap.success) {
        return NextResponse.json(
          { success: false, error: snap.error },
          { status: 502 },
        );
      }

      return NextResponse.json({
        success: true,
        mode: "MIDTRANS",
        orderId,
        snapToken: snap.token,
        redirectUrl: snap.redirectUrl,
        message: "Mengarahkan ke halaman pembayaran resmi Midtrans...",
      });
    }

    // 2. Jalur Simulasi Lokal (HANYA aktif saat SUBSCRIPTION_SANDBOX_ENABLED=true di lokal)
    const sandboxAllowed =
      process.env.SUBSCRIPTION_SANDBOX_ENABLED === "true" &&
      process.env.NODE_ENV !== "production";

    if (!sandboxAllowed) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Gateway pembayaran Midtrans sedang dalam konfigurasi akhir di server. Silakan hubungi Owner atau coba kembali sebentar lagi.",
        },
        { status: 503 },
      );
    }

    const subscription = await activateSubscriptionForUser({
      userId: viewer.user.id,
      planCode: plan.code,
      provider: "SANDBOX",
      note: `Simulasi Checkout Lokal via ${parsed.data.paymentMethod}`,
    });

    return NextResponse.json({
      success: true,
      mode: "SANDBOX",
      subscription,
      message: `Pembayaran Sandbox (${parsed.data.paymentMethod}) berhasil! ${plan.name} kini aktif.`,
    });
  } catch (error) {
    console.error("[POST /api/subscription/checkout]", error);
    return NextResponse.json(
      { success: false, error: "Gagal memproses checkout langganan." },
      { status: 500 },
    );
  }
}
