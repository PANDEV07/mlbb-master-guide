import { NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { userSubscriptions } from "@/lib/db/schema";
import { computeExpiryDate } from "@/features/subscription/data/plans";
import {
  getMidtransConfig,
  verifyMidtransSignature,
} from "@/features/subscription/server/midtrans";
import type { SubscriptionPlanCode } from "@/features/subscription/types/subscription.types";

export const runtime = "nodejs";

/**
 * Endpoint Payment Notification Webhook resmi Midtrans.
 * Daftarkan URL ini di Dashboard Midtrans -> Settings -> Configuration -> Payment Notification URL:
 * https://mlbb-master-guide.vercel.app/api/subscription/webhook
 */
export async function POST(request: Request) {
  const cfg = getMidtransConfig();
  if (!cfg) {
    return NextResponse.json(
      { success: false, error: "MIDTRANS_SERVER_KEY belum dikonfigurasi." },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json()) as {
      order_id?: string;
      status_code?: string;
      gross_amount?: string;
      signature_key?: string;
      transaction_status?: string;
      fraud_status?: string;
      payment_type?: string;
    };

    const orderId = body.order_id ?? "";
    const statusCode = body.status_code ?? "";
    const grossAmount = body.gross_amount ?? "";
    const signatureKey = body.signature_key ?? "";

    const validSig = verifyMidtransSignature({
      orderId,
      statusCode,
      grossAmount,
      signatureKey,
      serverKey: cfg.serverKey,
    });

    if (!validSig) {
      return NextResponse.json(
        { success: false, error: "Signature Midtrans tidak valid." },
        { status: 401 },
      );
    }

    const db = getDb();
    const rows = await db
      .select()
      .from(userSubscriptions)
      .where(eq(userSubscriptions.externalOrderId, orderId))
      .limit(1);

    const order = rows[0];
    if (!order) {
      return NextResponse.json(
        { success: false, error: "Order tidak ditemukan." },
        { status: 404 },
      );
    }

    const txStatus = body.transaction_status ?? "";
    const fraudStatus = body.fraud_status ?? "accept";
    const isPaid =
      txStatus === "settlement" ||
      (txStatus === "capture" && fraudStatus === "accept");

    if (isPaid) {
      // Idempoten: jika sudah ACTIVE, langsung balas 200 OK tanpa memperpanjang ganda
      if (order.status === "ACTIVE") {
        return NextResponse.json({ success: true, alreadyActive: true });
      }

      const now = new Date();
      // Cek apakah user sudah punya langganan aktif sebelumnya agar durasi tersambung
      const activeRows = await db
        .select()
        .from(userSubscriptions)
        .where(
          and(
            eq(userSubscriptions.userId, order.userId),
            eq(userSubscriptions.status, "ACTIVE"),
          ),
        )
        .orderBy(desc(userSubscriptions.expiresAt))
        .limit(1);

      const prevActive = activeRows[0];
      const baseStart =
        prevActive?.expiresAt && prevActive.expiresAt > now
          ? prevActive.expiresAt
          : now;
      const expiresAt = computeExpiryDate(
        order.planCode as SubscriptionPlanCode,
        baseStart,
      );

      await db
        .update(userSubscriptions)
        .set({
          status: "ACTIVE",
          startsAt: now,
          expiresAt,
          note: `Lunas otomatis via Midtrans (${body.payment_type ?? "qris"})`,
        })
        .where(eq(userSubscriptions.id, order.id));

      return NextResponse.json({ success: true, activated: true });
    }

    if (txStatus === "expire" || txStatus === "cancel" || txStatus === "deny") {
      if (order.status === "PENDING") {
        await db
          .update(userSubscriptions)
          .set({
            status: txStatus === "expire" ? "EXPIRED" : "CANCELED",
            note: `Pembayaran Midtrans ${txStatus}`,
          })
          .where(eq(userSubscriptions.id, order.id));
      }
      return NextResponse.json({ success: true, status: txStatus });
    }

    return NextResponse.json({ success: true, ignored: true });
  } catch (error) {
    console.error("[POST /api/subscription/webhook]", error);
    return NextResponse.json(
      { success: false, error: "Gagal memproses notifikasi Midtrans." },
      { status: 400 },
    );
  }
}
