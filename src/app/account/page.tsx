import { buildPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { getCurrentViewer } from "@/features/subscription/server/auth-session.service";
import { AccountDashboardClient } from "@/features/subscription/components/AccountDashboardClient";

export const metadata = buildPageMetadata(
  "Akun & Langganan",
  "Kelola profil, status langganan MLBB Master Pro, riwayat transaksi, dan kontrol Owner.",
);

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const viewer = await getCurrentViewer();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Akun & Status Langganan"
        description="Pantau status akses Pro, masa berlaku paket, dan panel kendali Owner."
        breadcrumbs={[{ label: "Akun" }]}
      />
      <AccountDashboardClient viewer={viewer} />
    </div>
  );
}
