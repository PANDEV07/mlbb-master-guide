import { buildPageMetadata } from "@/lib/metadata";
import { getCurrentLivePatch } from "@/services/repositories/governanceRepository";
import { AcademyWorkspaceClient } from "@/features/academy/components/AcademyWorkspaceClient";
import { PageHeader } from "@/components/shared/PageHeader";
import { getCurrentViewer } from "@/features/subscription/server/auth-session.service";
import { ProFeaturePaywall } from "@/features/subscription/components/ProFeaturePaywall";

export const metadata = buildPageMetadata(
  "Akademi Ranked & Peta Rotasi Land of Dawn",
  "Kurikulum peningkatan ranked Mobile Legends: Bang Bang (Solo, Duo, Trio, 5-Man) lengkap dengan Peta Taktis Interaktif Land of Dawn dan alur rotasi 5 role (Jungler, Roamer, Mid, EXP, Gold) dari Early hingga Late Game.",
  {
    canonicalPath: "/academy",
    keywords: [
      "Rotasi Mobile Legends",
      "Peta Land of Dawn MLBB",
      "Alur Rotasi Jungler Roamer Mid EXP Gold",
      "Akademi Ranked MLBB",
      "Panduan Solo Rank Mobile Legends",
    ],
  },
);

export const dynamic = "force-dynamic";

export default async function AcademyPage() {
  const viewer = await getCurrentViewer();

  if (!viewer.hasProAccess) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Akademi Ranked & Peta Land of Dawn"
          description="Kurikulum Solo, Duo, Trio, dan 5-Man lengkap dengan Peta Asli Land of Dawn dan alur rotasi interaktif 5 role."
          breadcrumbs={[{ label: "Akademi" }]}
          phaseBadge="Fitur Pro"
        />
        <ProFeaturePaywall moduleKey="academy" viewer={viewer} />
      </div>
    );
  }

  const livePatch = await getCurrentLivePatch("ORIGINAL_SERVER").catch(
    () => null,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Akademi Ranked (Solo · Duo · Trio · 5-Man)"
        description="Tips, trik, peta rotasi Land of Dawn, dan adaptasi strategi turnamen global MLBB yang disesuaikan secara realistis dengan tingkat koordinasi party."
        breadcrumbs={[{ label: "Akademi" }]}
        phaseBadge={
          livePatch ? `Patch ${livePatch.versionCode}` : "Original Server"
        }
        statusLabel={
          viewer.accessSource === "OWNER" ? "Akses Owner" : "PRO Aktif"
        }
      />

      <AcademyWorkspaceClient
        livePatchVersion={livePatch?.versionCode ?? null}
        liveSeasonLabel={livePatch?.seasonLabel ?? null}
      />
    </div>
  );
}
