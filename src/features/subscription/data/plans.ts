import type {
  ProModuleKey,
  ProModuleShowcase,
  SubscriptionPlanCode,
  SubscriptionPlanInfo,
} from "../types/subscription.types";

export const PRO_ROUTE_HREFS = new Set<string>([
  "/draft",
  "/matchups",
  "/counters",
  "/academy",
]);

export const SUBSCRIPTION_PLANS: readonly SubscriptionPlanInfo[] = [
  {
    code: "PRO_MONTHLY",
    name: "Pro Pass — 30 Hari",
    tagline: "Cocok untuk push rank bulanan & latihan scrim squad.",
    priceIdr: 10000,
    durationDays: 30,
    highlights: [
      "Akses penuh Live Draft Simulator (MPL & Ranked 10-Ban) + AI Drafter + Saran 6 Item Counter",
      "Akses penuh Matchup 1v1 & Audit Komposisi Draft 5v5",
      "Akses penuh Counter Analyzer 1–5 Musuh (Hero + Item)",
      "Akses penuh Akademi Ranked & Peta Asli Land of Dawn (Rotasi 5 Role)",
    ],
  },
  {
    code: "PRO_SEASON",
    name: "Pro Season Pass — 90 Hari",
    tagline: "Hemat 17% untuk 1 musim penuh Mobile Legends (~3 bulan).",
    priceIdr: 25000,
    durationDays: 90,
    badge: "Paling Populer",
    highlights: [
      "Semua manfaat Pro Pass selama 90 hari penuh (1 Season Ranked)",
      "Termasuk seluruh pembaruan meta mingguan Moonton GMS & patch baru",
      "Sekali bayar via QRIS / E-Wallet tanpa auto-debit",
      "Dukungan tautan bagikan Draft, Matchup, dan Counter tanpa batas",
    ],
  },
] as const;

export const PRO_MODULE_SHOWCASES: Record<ProModuleKey, ProModuleShowcase> = {
  draft: {
    key: "draft",
    href: "/draft",
    title: "Live Draft Simulator (Ban/Pick MPL & Ranked)",
    subtitle:
      "Simulasi Ban/Pick 20 langkah format Turnamen MPL 2-fase & Ranked 10-Ban dengan Asisten Real-Time, Lawan AI Drafter, dan rekomendasi 6 item counter otomatis untuk ke-10 hero.",
    badge: "Fitur Pro · Draft",
    highlights: [
      "Format resmi Turnamen MPL (2 fase Ban/Pick) & Ranked Mythic 10-Ban",
      "Asisten Ban/Pick real-time berbasis data resmi Moonton GMS Glory+",
      "Mode Lawan AI Drafter (Blue/Red) + Timer opsional auto-lock",
      "Saran 6-Slot Item Counter Adaptif otomatis untuk 10 hero pasca-draft",
    ],
  },
  matchups: {
    key: "matchups",
    href: "/matchups",
    title: "Intelijen Matchup 1v1 & Draft Tim 5v5",
    subtitle:
      "Bandingkan interaksi skill head-to-head antar hero atau audit kelengkapan 6 pilar komposisi tim 5v5 per lane secara mendalam.",
    badge: "Fitur Pro · Matchup",
    highlights: [
      "Perbandingan mekanik skill, kombo, dan rekomendasi item duel 1v1",
      "Audit kelengkapan 5 lane, keseimbangan Physical/Magic Damage, CC & Frontline",
      "Deteksi celah komposisi tim & ancaman dominan tim musuh",
      "URL bagikan langsung untuk diskusi squad di WhatsApp/Discord",
    ],
  },
  counters: {
    key: "counters",
    href: "/counters",
    title: "Multi-Enemy Counter Analyzer (1–5 Musuh)",
    subtitle:
      "Masukkan 1 hingga 5 hero musuh sekaligus untuk menemukan hero counter multi-target dan kombinasi item penangkal terbaik.",
    badge: "Fitur Pro · Counter",
    highlights: [
      "Analisis gabungan hingga 5 hero musuh dalam satu tampilan",
      "Peringkat hero counter terbaik lengkap dengan penanda Satu Lane",
      "Rekomendasi item counter anti-CC, anti-burst, dan anti-sustain",
      "Terintegrasi langsung dari halaman Detail Hero & Hasil Draft",
    ],
  },
  academy: {
    key: "academy",
    href: "/academy",
    title: "Akademi Ranked & Peta Taktis Land of Dawn",
    subtitle:
      "Kurikulum naik rank realistis (Solo, Duo, Trio, 5-Man) lengkap dengan Peta Asli Land of Dawn interaktif dan animasi alur rotasi 5 role.",
    badge: "Fitur Pro · Akademi",
    highlights: [
      "Peta Asli Land of Dawn (Sanctum Island) dengan jalur rotasi 5 Role beranimasi",
      "Playbook Early, Mid, hingga Late Game + mode Sinergi 5-Man",
      "Adaptasi strategi turnamen global yang aman untuk Solo hingga 5-Man",
      "Matriks 7 Dimensi Ranked & panduan pencegahan kesalahan umum",
    ],
  },
};

export function formatPlanLabel(planCode: string): string {
  if (planCode === "PRO_MONTHLY") return "Pro Pass (30 Hari)";
  if (planCode === "PRO_SEASON") return "Pro Season Pass (90 Hari)";
  if (planCode === "VIP_LIFETIME") return "VIP Lifetime (Akses Owner)";
  return planCode;
}

export function getPlanByCode(
  planCode: string,
): SubscriptionPlanInfo | null {
  return SUBSCRIPTION_PLANS.find((p) => p.code === planCode) ?? null;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function computeExpiryDate(
  planCode: SubscriptionPlanCode,
  fromDate: Date = new Date(),
): Date | null {
  if (planCode === "VIP_LIFETIME") return null;
  const plan = getPlanByCode(planCode);
  const days = plan?.durationDays ?? 30;
  return new Date(fromDate.getTime() + days * 24 * 60 * 60 * 1000);
}
