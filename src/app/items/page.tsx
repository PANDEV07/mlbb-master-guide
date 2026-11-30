import { buildPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { Surface } from "@/components/ui/Surface";
import {
  ItemCatalog,
  type ItemCatalogCardItem,
} from "@/features/items/components/ItemCatalog";
import { getItemCatalog } from "@/features/items/server/item.repository";

export const metadata = buildPageMetadata(
  "Database Item",
  "Katalog item Mobile Legends: Bang Bang dengan atribut, harga, efek, dan data patch Original Server.",
  { canonicalPath: "/items" },
);

export const revalidate = 3600;

export default async function ItemsPage() {
  try {
    const { items, patchVersion } = await getItemCatalog();

    // Ringkas payload RSC di server: kirim hanya item jadi & field yang benar-benar tampil di kartu
    const finishedItems: ItemCatalogCardItem[] = items
      .filter(
        (item) =>
          item.recipe.recipeType === "COMPOSITE_ITEM" ||
          item.recipe.recipeType === "SPECIAL_ITEM" ||
          item.category === "Jungling" ||
          item.category === "Roaming",
      )
      .map((item) => ({
        entityId: item.entityId,
        name: item.name,
        slug: item.slug,
        category: item.category,
        tier: item.tier,
        iconUrl: item.iconUrl,
        price: item.price,
        attributes: item.attributes.slice(0, 3),
        totalAttributes: item.attributes.length,
        passiveCount: item.passiveEffects.length,
        activeCount: item.activeEffects.length,
        verificationStatus: item.verificationStatus,
      }));

    return (
      <div className="space-y-6">
        <PageHeader
          title="Database Item"
          description="Jelajahi katalog peralatan, atribut, harga, passive, dan active effect berdasarkan data Original Server."
          breadcrumbs={[{ label: "Database Item" }]}
          statusLabel={`${finishedItems.length} Item Jadi`}
          phaseBadge={`Patch ${patchVersion || "N/A"}`}
        />

        {finishedItems.length > 0 ? (
          <ItemCatalog items={finishedItems} patchVersion={patchVersion} />
        ) : (
          <Surface className="p-10 text-center">
            <h2 className="font-semibold text-slate-100">
              Data item belum tersedia
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Belum ada profil item untuk patch Original Server yang aktif.
            </p>
          </Surface>
        )}
      </div>
    );
  } catch {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Database Item"
          description="Katalog item Mobile Legends: Bang Bang."
          breadcrumbs={[{ label: "Database Item" }]}
        />
        <Surface className="p-8">
          <h2 className="font-semibold text-amber-300">
            Data item gagal dimuat
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Periksa koneksi database dan konfigurasi server. Silakan coba kembali.
          </p>
        </Surface>
      </div>
    );
  }
}
