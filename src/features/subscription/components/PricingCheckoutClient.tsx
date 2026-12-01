"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Crown,
  Loader2,
  QrCode,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import {
  SUBSCRIPTION_PLANS,
  formatRupiah,
} from "../data/plans";
import { notifyAuthChanged } from "./HeaderAuthControls";
import type {
  AuthViewer,
  SubscriptionPlanCode,
} from "../types/subscription.types";

const PAYMENT_METHODS = [
  { id: "QRIS", label: "QRIS (Semua E-Wallet & M-Banking)" },
  { id: "GOPAY", label: "GoPay" },
  { id: "DANA", label: "DANA" },
  { id: "OVO", label: "OVO" },
  { id: "VA_BCA", label: "Virtual Account BCA" },
] as const;

const FREE_FEATURES = [
  "Dashboard Meta & Tier List S–D Resmi Moonton",
  "Database 133 Hero, Skill Bahasa Indonesia & Kombo",
  "Database 104 Item + Resep & Harga Gold",
  "Panduan & Rakitan Build (393 Template + Custom)",
  "Pusat Patch & Pencarian Cepat",
];

interface PricingCheckoutClientProps {
  viewer: AuthViewer;
  redirectAfter: string;
  gatewayMode:
    | "MIDTRANS_LIVE"
    | "MIDTRANS_SANDBOX"
    | "LOCAL_SANDBOX"
    | "UNCONFIGURED";
}

export function PricingCheckoutClient({
  viewer,
  redirectAfter,
  gatewayMode,
}: PricingCheckoutClientProps) {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] =
    useState<Exclude<SubscriptionPlanCode, "VIP_LIFETIME">>("PRO_SEASON");
  const [paymentMethod, setPaymentMethod] =
    useState<(typeof PAYMENT_METHODS)[number]["id"]>("QRIS");
  const [isPaying, setIsPaying] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const chosenPlanInfo =
    SUBSCRIPTION_PLANS.find((p) => p.code === selectedPlan) ??
    SUBSCRIPTION_PLANS[0]!;

  const handleSandboxCheckout = async () => {
    setStatusMsg(null);
    if (!viewer.authenticated) {
      router.push(`/login?next=${encodeURIComponent("/pricing")}`);
      return;
    }

    setIsPaying(true);
    try {
      const res = await fetch("/api/subscription/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planCode: selectedPlan,
          paymentMethod,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        mode?: "MIDTRANS" | "SANDBOX";
        redirectUrl?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setStatusMsg({
          type: "error",
          text: data.error ?? "Gagal memproses pembayaran.",
        });
        return;
      }

      if (data.mode === "MIDTRANS" && data.redirectUrl) {
        setStatusMsg({
          type: "success",
          text: "Mengarahkan ke halaman pembayaran resmi Midtrans (QRIS / E-Wallet / VA)...",
        });
        window.location.href = data.redirectUrl;
        return;
      }

      setStatusMsg({
        type: "success",
        text:
          data.message ??
          "Langganan Pro berhasil diaktifkan! Mengarahkan...",
      });

      const target =
        redirectAfter.startsWith("/") && !redirectAfter.startsWith("//")
          ? redirectAfter
          : "/draft";

      window.setTimeout(() => {
        notifyAuthChanged();
        router.push(target);
        router.refresh();
      }, 900);
    } catch {
      setStatusMsg({
        type: "error",
        text: "Terjadi kesalahan jaringan saat checkout.",
      });
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Status jika user sudah OWNER atau sudah PRO */}
      {viewer.hasRealProAccess && viewer.user && (
        <Surface className="flex flex-wrap items-center justify-between gap-3 border-[#4ADE80]/50 bg-[#4ADE80]/10 p-4">
          <div className="flex items-center gap-2.5 text-xs text-[#E6EAF5]">
            <Crown className="h-5 w-5 text-[#F5B83D]" aria-hidden="true" />
            <span>
              {viewer.user.role === "OWNER" || viewer.user.role === "ADMIN" ? (
                <>
                  Akun kamu (<b>{viewer.user.email}</b>) memiliki role{" "}
                  <b className="text-[#F5B83D]">{viewer.user.role}</b> — akses
                  penuh seumur hidup ke seluruh 4 modul Pro sudah terbuka tanpa
                  perlu berlangganan.
                </>
              ) : (
                <>
                  Langganan <b>{viewer.activeSubscription?.planLabel}</b> kamu
                  sedang <b className="text-[#4ADE80]">AKTIF</b>! Pembelian baru
                  akan otomatis memperpanjang masa aktifmu.
                </>
              )}
            </span>
          </div>
          <Link
            href="/account"
            className="font-display border border-[#4ADE80]/50 bg-[#0A0E1A] px-3 py-1.5 text-xs text-[#4ADE80] hover:border-[#F5B83D] hover:text-[#F5B83D]"
          >
            Buka Dashboard Akun →
          </Link>
        </Surface>
      )}

      {/* 3 Kartu Paket: Gratis + 2 Paket Pro */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Paket Gratis */}
        <Surface className="flex flex-col justify-between p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg text-[#E6EAF5]">
                Gratis Selamanya
              </span>
              <Badge tone="neutral">Publik</Badge>
            </div>
            <div>
              <p className="font-display text-4xl text-[#E6EAF5]">Rp0</p>
              <p className="mt-1 text-xs text-[#9AA6C4]">
                Akses ensiklopedia inti &amp; Tier List S–D tanpa perlu login.
              </p>
            </div>
            <ul className="space-y-2 border-t border-white/10 pt-4">
              {FREE_FEATURES.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-xs text-[#CBD5E1]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/"
            className="font-display mt-6 block border border-white/15 bg-[#0A0E1A] py-2.5 text-center text-xs text-[#9AA6C4] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
          >
            Lanjutkan dengan Akses Gratis
          </Link>
        </Surface>

        {/* 2 Paket Pro */}
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isSelected = selectedPlan === plan.code;
          return (
            <Surface
              key={plan.code}
              elevated={Boolean(plan.badge)}
              className={cn(
                "flex flex-col justify-between p-6 transition-all",
                isSelected
                  ? "border-[#F5B83D] bg-[#131E3D] shadow-[0_0_24px_rgba(245,184,61,0.22)]"
                  : "border-[#22D3EE]/30",
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg text-[#F5B83D]">
                    {plan.name}
                  </span>
                  {plan.badge ? (
                    <Badge tone="gold">{plan.badge}</Badge>
                  ) : (
                    <Badge tone="blue">{plan.durationDays} Hari</Badge>
                  )}
                </div>

                <div>
                  <p className="font-display text-4xl text-[#E6EAF5]">
                    {formatRupiah(plan.priceIdr)}
                  </p>
                  <p className="mt-1 text-xs text-[#9AA6C4]">{plan.tagline}</p>
                </div>

                <ul className="space-y-2 border-t border-white/10 pt-4">
                  {plan.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-xs text-[#E6EAF5]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan.code)}
                className={cn(
                  "mlbb-btn-chamfer font-display mt-6 w-full cursor-pointer py-3 text-xs font-extrabold transition",
                  isSelected
                    ? "bg-[#F5B83D] text-[#0A0E1A]"
                    : "border border-[#F5B83D]/50 bg-[#0A0E1A] text-[#F5B83D] hover:bg-[#F5B83D]/15",
                )}
              >
                {isSelected ? "✓ Paket Dipilih" : `Pilih ${plan.name}`}
              </button>
            </Surface>
          );
        })}
      </div>

      {/* Panel Checkout Midtrans Snap (QRIS / E-Wallet / Virtual Account) */}
      <Surface className="space-y-4 border-[#22D3EE]/40 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
            <h2 className="font-display text-xl text-[#E6EAF5]">
              Checkout Pembayaran — {chosenPlanInfo.name} (
              {formatRupiah(chosenPlanInfo.priceIdr)})
            </h2>
          </div>
          {gatewayMode === "MIDTRANS_LIVE" ? (
            <Badge tone="emerald">Midtrans Resmi · Otomatis</Badge>
          ) : gatewayMode === "MIDTRANS_SANDBOX" ? (
            <Badge tone="blue">Midtrans Sandbox</Badge>
          ) : gatewayMode === "LOCAL_SANDBOX" ? (
            <Badge tone="amber">Mode Simulasi Lokal</Badge>
          ) : (
            <Badge tone="amber">Menunggu Key Midtrans</Badge>
          )}
        </div>

        <p className="text-xs leading-relaxed text-[#9AA6C4]">
          {gatewayMode === "MIDTRANS_LIVE" || gatewayMode === "MIDTRANS_SANDBOX"
            ? "Pembayaran diproses aman lewat Midtrans (QRIS, GoPay, DANA, OVO, ShopeePay, Virtual Account Bank). Setelah pembayaran lunas, akses Pro aktif otomatis dalam hitungan detik."
            : gatewayMode === "LOCAL_SANDBOX"
              ? "Berjalan dalam Mode Simulasi Lokal untuk pengujian alur aktivasi Pro sebelum MIDTRANS_SERVER_KEY diisi."
              : "Integrasi Midtrans sudah terpasang dan siap aktif otomatis begitu MIDTRANS_SERVER_KEY ditambahkan pada Environment Variables server."}
        </p>

        <div className="flex flex-wrap gap-2">
          {PAYMENT_METHODS.map((pm) => (
            <button
              key={pm.id}
              type="button"
              onClick={() => setPaymentMethod(pm.id)}
              className={cn(
                "cursor-pointer border px-3 py-2 text-xs font-medium transition",
                paymentMethod === pm.id
                  ? "border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]"
                  : "border-white/12 bg-[#0A0E1A] text-[#9AA6C4] hover:border-white/30",
              )}
            >
              {pm.label}
            </button>
          ))}
        </div>

        {statusMsg && (
          <div
            className={cn(
              "border px-3.5 py-2.5 text-xs",
              statusMsg.type === "success"
                ? "border-[#4ADE80]/50 bg-[#4ADE80]/12 text-[#86EFAC]"
                : "border-[#E11D48]/50 bg-[#E11D48]/12 text-[#FDA4AF]",
            )}
          >
            {statusMsg.text}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2 text-xs text-[#9AA6C4]">
            <ShieldCheck className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
            <span>
              {viewer.authenticated && viewer.user
                ? `Masuk sebagai ${viewer.user.email}`
                : "Kamu akan diarahkan untuk Masuk / Daftar terlebih dahulu."}
            </span>
          </div>

          <button
            type="button"
            disabled={isPaying}
            onClick={handleSandboxCheckout}
            className="mlbb-btn-chamfer font-display inline-flex cursor-pointer items-center gap-2 bg-[#F5B83D] px-6 py-3 text-sm font-extrabold text-[#0A0E1A] shadow-[0_0_20px_rgba(245,184,61,0.35)] transition hover:bg-[#fbca5c] disabled:opacity-50"
          >
            {isPaying ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {viewer.authenticated
                ? gatewayMode === "LOCAL_SANDBOX"
                  ? `Simulasikan Bayar ${formatRupiah(chosenPlanInfo.priceIdr)} (${paymentMethod})`
                  : `Bayar ${formatRupiah(chosenPlanInfo.priceIdr)} via Midtrans`
                : "Masuk / Daftar untuk Checkout"}
            </span>
          </button>
        </div>
      </Surface>
    </div>
  );
}
