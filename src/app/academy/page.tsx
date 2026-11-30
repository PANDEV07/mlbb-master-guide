import { buildPageMetadata } from "@/lib/metadata";
import { getCurrentLivePatch } from "@/services/repositories/governanceRepository";
import { AcademyWorkspaceClient } from "@/features/academy/components/AcademyWorkspaceClient";
import { PageHeader } from "@/components/shared/PageHeader";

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

export const revalidate = 3600;

export default async function AcademyPage() {
  const livePatch = await getCurrentLivePatch("ORIGINAL_SERVER").catch(
    () => null,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Akademi Ranked (Solo · Duo · Trio · 5-Man)"
        description="Tips, trik, dan adaptasi strategi turnamen global MLBB yang disesuaikan secara realistis dengan tingkat koordinasi party."
        breadcrumbs={[{ label: "Akademi" }]}
        phaseBadge={
          livePatch ? `Patch ${livePatch.versionCode}` : "Original Server"
        }
        statusLabel="4 Jalur Ranked"
      />

      <AcademyWorkspaceClient
        livePatchVersion={livePatch?.versionCode ?? null}
        liveSeasonLabel={livePatch?.seasonLabel ?? null}
      />
    </div>
  );
}
