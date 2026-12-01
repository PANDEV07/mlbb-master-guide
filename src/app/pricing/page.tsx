import { buildPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { getCurrentViewer } from "@/features/subscription/server/auth-session.service";
import { getMidtransConfig } from "@/features/subscription/server/midtrans";
import { PricingCheckoutClient } from "@/features/subscription/components/PricingCheckoutClient";

export const metadata = buildPageMetadata(
  "Paket MLBB Master Pro",
  "Aktifkan MLBB Master Pro untuk membuka akses penuh Live Draft Simulator, Matchup 1v1 & 5v5, Multi-Enemy Counter, serta Akademi Ranked & Peta Rotasi Land of Dawn.",
  { canonicalPath: "/pricing" },
);

export const dynamic = "force-dynamic";

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const [viewer, params] = await Promise.all([
    getCurrentViewer(),
    searchParams,
  ]);

  const midtrans = getMidtransConfig();
  const gatewayMode = midtrans
    ? midtrans.isProduction
      ? "MIDTRANS_LIVE"
      : "MIDTRANS_SANDBOX"
    : process.env.SUBSCRIPTION_SANDBOX_ENABLED === "true" &&
        process.env.NODE_ENV !== "production"
      ? "LOCAL_SANDBOX"
      : "UNCONFIGURED";

  const statusLabel =
    gatewayMode === "MIDTRANS_LIVE"
      ? "Midtrans QRIS & E-Wallet"
      : gatewayMode === "MIDTRANS_SANDBOX"
        ? "Midtrans Sandbox"
        : gatewayMode === "LOCAL_SANDBOX"
          ? "Simulasi Lokal"
          : "Midtrans Siap Dihubungkan";

  return (
    <div className="space-y-6">
      <PageHeader
        title="MLBB Master Pro — Paket Langganan"
        description="Satu langganan membuka seluruh 4 alat strategi tingkat lanjut: Live Draft Simulator, Matchup 1v1 & 5v5, Multi-Enemy Counter, dan Akademi Ranked + Peta Land of Dawn."
        breadcrumbs={[{ label: "Paket Pro" }]}
        phaseBadge="4 Modul Pro"
        statusLabel={statusLabel}
      />
      <PricingCheckoutClient
        viewer={viewer}
        redirectAfter={params.from ?? "/draft"}
        gatewayMode={gatewayMode}
      />
    </div>
  );
}
