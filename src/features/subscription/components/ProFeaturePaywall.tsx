"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  EyeOff,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import {
  PRO_MODULE_SHOWCASES,
  SUBSCRIPTION_PLANS,
  formatRupiah,
} from "../data/plans";
import { notifyAuthChanged } from "./HeaderAuthControls";
import type { AuthViewer, ProModuleKey } from "../types/subscription.types";

interface ProFeaturePaywallProps {
  moduleKey: ProModuleKey;
  viewer: AuthViewer;
}

export function ProFeaturePaywall({
  moduleKey,
  viewer,
}: ProFeaturePaywallProps) {
  const router = useRouter();
  const [exitingPreview, setExitingPreview] = useState(false);
  const showcase = PRO_MODULE_SHOWCASES[moduleKey];
  const lowestPrice = SUBSCRIPTION_PLANS[0]?.priceIdr ?? 10000;

  const handleExitPreviewMode = async () => {
    setExitingPreview(true);
    try {
      await fetch("/api/subscription/preview-mode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: false }),
      });
      notifyAuthChanged();
      router.refresh();
    } finally {
      setExitingPreview(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Banner khusus bila Owner sedang menyalakan Mode Pratinjau User Gratis */}
      {viewer.previewFreeMode && viewer.user && (
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[#F5B83D] bg-[#F5B83D]/12 px-4 py-3 text-xs">
          <div className="flex items-center gap-2 text-[#F5B83D]">
            <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <b>Mode Pratinjau User Gratis Aktif</b> — Ini adalah tampilan
              paywall yang dilihat pengunjung belum berlangganan.
            </span>
          </div>
          <button
            type="button"
            disabled={exitingPreview}
            onClick={handleExitPreviewMode}
            className="font-display cursor-pointer bg-[#F5B83D] px-3 py-1.5 text-xs font-extrabold text-[#0A0E1A] transition hover:bg-[#fbca5c] disabled:opacity-50"
          >
            {exitingPreview
              ? "Mengembalikan..."
              : "Kembali ke Akses Penuh Owner"}
          </button>
        </div>
      )}

      {/* Kartu Paywall Utama */}
      <Surface
        elevated
        className="relative overflow-hidden border-[#F5B83D]/55 bg-gradient-to-br from-[#121C38] via-[#0E1529] to-[#090D18] p-6 sm:p-8"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#F5B83D]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#22D3EE]/10 blur-3xl" />

        <div className="relative z-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display inline-flex items-center gap-1.5 bg-[#F5B83D] px-3 py-1 text-xs font-extrabold text-[#0A0E1A]">
                <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                MLBB MASTER PRO
              </span>
              <Badge tone="blue">{showcase.badge}</Badge>
            </div>

            <div>
              <h2 className="font-display text-2xl text-[#E6EAF5] sm:text-3xl">
                {showcase.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {showcase.subtitle}
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <p className="font-display text-xs tracking-wider text-[#F5B83D] uppercase">
                Yang Langsung Terbuka Begitu Aktif Pro:
              </p>
              <ul className="space-y-2">
                {showcase.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#E6EAF5]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/pricing?from=${encodeURIComponent(showcase.href)}`}
                className="mlbb-btn-chamfer font-display inline-flex items-center gap-2 bg-[#F5B83D] px-5 py-3 text-sm font-extrabold text-[#0A0E1A] shadow-[0_0_20px_rgba(245,184,61,0.4)] transition hover:bg-[#fbca5c]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Aktifkan Pro Mulai {formatRupiah(lowestPrice)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {!viewer.authenticated && (
                <Link
                  href={`/login?next=${encodeURIComponent(showcase.href)}`}
                  className="font-display inline-flex items-center gap-2 border border-[#22D3EE]/50 bg-[#0A0E1A] px-4 py-3 text-xs font-bold text-[#22D3EE] transition hover:border-[#F5B83D] hover:text-[#F5B83D]"
                >
                  Sudah Berlangganan / Owner? Masuk
                </Link>
              )}
            </div>
          </div>

          {/* Kartu Ringkas 4 Modul Pro */}
          <div className="space-y-3 border border-white/12 bg-[#0A0E1A]/90 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5B83D]">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>1 Langganan Membuka Semua 4 Modul Pro</span>
            </div>

            <div className="space-y-2">
              {(
                Object.values(PRO_MODULE_SHOWCASES) as Array<
                  (typeof PRO_MODULE_SHOWCASES)[ProModuleKey]
                >
              ).map((mod) => {
                const isCurrent = mod.key === moduleKey;
                return (
                  <div
                    key={mod.key}
                    className={`border px-3 py-2 text-xs ${
                      isCurrent
                        ? "border-[#F5B83D]/70 bg-[#F5B83D]/10 text-[#E6EAF5]"
                        : "border-white/10 bg-[#101830]/70 text-[#9AA6C4]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm text-[#E6EAF5]">
                        {mod.title.split("(")[0]?.trim()}
                      </span>
                      <span className="font-display text-[10px] text-[#F5B83D]">
                        {isCurrent ? "SEDANG DIBUKA" : "TERMASUK"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-start gap-2 border-t border-white/10 pt-3 text-[11px] text-[#9AA6C4]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                aria-hidden="true"
              />
              <span>
                Menu <b>Tier List</b>, <b>Hero &amp; Kombo</b>, <b>Item</b>,{" "}
                <b>Build</b>, dan <b>Patch</b> tetap 100% gratis untuk semua
                pengunjung.
              </span>
            </div>
          </div>
        </div>
      </Surface>
    </div>
  );
}
