import { buildPageMetadata } from "@/lib/metadata";
import { getHeroDirectory } from "@/features/heroes";
import { PageHeader } from "@/components/shared/PageHeader";
import { CounterAnalyzerClient } from "@/features/counters/components/CounterAnalyzerClient";
import { getCurrentViewer } from "@/features/subscription/server/auth-session.service";
import { ProFeaturePaywall } from "@/features/subscription/components/ProFeaturePaywall";

export const metadata = buildPageMetadata(
  "Counter Pick Hero & Item",
  "Temukan rekomendasi hero counter dan item counter untuk 1 hingga 5 hero lawan Mobile Legends berbasis bukti mekanik.",
  { canonicalPath: "/counters" },
);

export const dynamic = "force-dynamic";

export default async function CountersPage() {
  const viewer = await getCurrentViewer();

  if (!viewer.hasProAccess) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Counter Pick Hero & Item"
          description="Pilih 1 hingga 5 hero lawan untuk memetakan ancaman utama, melihat rekomendasi hero counter per lane, serta prioritas item penangkal."
          breadcrumbs={[{ label: "Counter" }]}
          phaseBadge="Fitur Pro"
        />
        <ProFeaturePaywall moduleKey="counters" viewer={viewer} />
      </div>
    );
  }

  const directory = await getHeroDirectory();
  const leanHeroes = directory.heroes.map((h) => ({
    ...h,
    profile: null,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Counter Pick Hero & Item"
        description="Pilih 1 hingga 5 hero lawan untuk memetakan ancaman utama, melihat rekomendasi hero counter per lane, serta prioritas item penangkal."
        breadcrumbs={[{ label: "Counter" }]}
        phaseBadge={
          directory.patch?.versionCode
            ? `Patch ${directory.patch.versionCode}`
            : "Original Server"
        }
        statusLabel={
          viewer.accessSource === "OWNER" ? "Akses Owner" : "PRO Aktif"
        }
      />

      <CounterAnalyzerClient
        heroes={leanHeroes}
        patchVersion={directory.patch?.versionCode ?? ""}
      />
    </div>
  );
}
