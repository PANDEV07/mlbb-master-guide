import { createHash, timingSafeEqual } from "node:crypto";
import { SITE_URL } from "@/lib/metadata";

export interface MidtransConfig {
  serverKey: string;
  clientKey: string | null;
  isProduction: boolean;
  snapApiUrl: string;
}

export function getMidtransConfig(): MidtransConfig | null {
  const serverKey = process.env.MIDTRANS_SERVER_KEY?.trim();
  if (!serverKey) return null;

  const isProduction = process.env.MIDTRANS_IS_PRODUCTION === "true";
  return {
    serverKey,
    clientKey: process.env.MIDTRANS_CLIENT_KEY?.trim() || null,
    isProduction,
    snapApiUrl: isProduction
      ? "https://app.midtrans.com/snap/v1/transactions"
      : "https://app.sandbox.midtrans.com/snap/v1/transactions",
  };
}

export function computeMidtransSignature(params: {
  orderId: string;
  statusCode: string;
  grossAmount: string;
  serverKey: string;
}): string {
  return createHash("sha512")
    .update(
      `${params.orderId}${params.statusCode}${params.grossAmount}${params.serverKey}`,
    )
    .digest("hex");
}

export function verifyMidtransSignature(params: {
  orderId: string;
  statusCode: string;
  grossAmount: string;
  signatureKey: string;
  serverKey: string;
}): boolean {
  if (!params.signatureKey || !params.serverKey) return false;
  const expected = computeMidtransSignature({
    orderId: params.orderId,
    statusCode: params.statusCode,
    grossAmount: params.grossAmount,
    serverKey: params.serverKey,
  });

  const actualBuf = Buffer.from(params.signatureKey.trim().toLowerCase(), "utf8");
  const expectedBuf = Buffer.from(expected.toLowerCase(), "utf8");
  if (actualBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(actualBuf, expectedBuf);
}

export async function createMidtransSnapTransaction(params: {
  orderId: string;
  amountIdr: number;
  planCode: string;
  planName: string;
  customerName: string;
  customerEmail: string;
}): Promise<
  | { success: true; token: string; redirectUrl: string }
  | { success: false; error: string }
> {
  const cfg = getMidtransConfig();
  if (!cfg) {
    return {
      success: false,
      error: "MIDTRANS_SERVER_KEY belum dikonfigurasi pada server.",
    };
  }

  const authHeader = `Basic ${Buffer.from(`${cfg.serverKey}:`).toString("base64")}`;
  const response = await fetch(cfg.snapApiUrl, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: authHeader,
    },
    body: JSON.stringify({
      transaction_details: {
        order_id: params.orderId,
        gross_amount: params.amountIdr,
      },
      item_details: [
        {
          id: params.planCode,
          price: params.amountIdr,
          quantity: 1,
          name: params.planName.slice(0, 50),
        },
      ],
      customer_details: {
        first_name: params.customerName.slice(0, 50),
        email: params.customerEmail,
      },
      callbacks: {
        finish: `${SITE_URL}/account?payment=finish`,
      },
    }),
  });

  const payload = (await response.json().catch(() => null)) as {
    token?: string;
    redirect_url?: string;
    error_messages?: string[];
  } | null;

  if (!response.ok || !payload?.redirect_url || !payload?.token) {
    return {
      success: false,
      error:
        payload?.error_messages?.[0] ??
        `Midtrans mengembalikan status HTTP ${response.status}.`,
    };
  }

  return {
    success: true,
    token: payload.token,
    redirectUrl: payload.redirect_url,
  };
}
