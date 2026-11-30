"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { ITEM_CATEGORIES } from "../schemas/item.schema";

export interface ItemCatalogCardItem {
  entityId: string;
  name: string;
  slug: string;
  category: string;
  tier: string;
  iconUrl: string | null;
  price: number | null;
  attributes: Array<{
    type: string;
    value: number | null;
    unit: string | null;
  }>;
  totalAttributes: number;
  passiveCount: number;
  activeCount: number;
  verificationStatus: string;
}

interface ItemCatalogProps {
  items: ItemCatalogCardItem[];
  patchVersion: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  Attack: "Attack",
  Magic: "Magic",
  Defense: "Defense",
  Movement: "Movement",
  Jungling: "Jungling",
  Roaming: "Roaming",
};

const ATTRIBUTE_LABELS: Record<string, string> = {
  PHYSICAL_ATTACK: "Physical Attack",
  MAGIC_POWER: "Magic Power",
  HP: "HP",
  MANA: "Mana",
  PHYSICAL_DEFENSE: "Physical Defense",
  MAGIC_DEFENSE: "Magic Defense",
  HP_REGEN: "HP Regen",
  MANA_REGEN: "Mana Regen",
  ATTACK_SPEED: "Attack Speed",
  CRITICAL_CHANCE: "Critical Chance",
  MOVEMENT_SPEED: "Movement Speed",
  COOLDOWN_REDUCTION: "Cooldown Reduction",
  LIFESTEAL: "Lifesteal",
  SPELL_VAMP: "Spell Vamp",
  PENETRATION: "Penetration",
  OTHER: "Lainnya",
};

export function ItemCatalog({
  items,
  patchVersion,
}: ItemCatalogProps) {
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [category, setCategory] = useState("ALL");

  const filteredItems = useMemo(() => {
    const normalizedSearch = deferredSearch.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSearch =
        !normalizedSearch ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.slug.includes(normalizedSearch);

      const matchesCategory =
        category === "ALL" || item.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [items, deferredSearch, category]);

  return (
    <div className="space-y-5">
      <Surface className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama item..."
            aria-label="Cari item"
            className="min-h-11 flex-1 border border-[#22D3EE]/35 bg-[#0A0E1A] px-4 text-sm text-[#E6EAF5] outline-none placeholder:text-[#9AA6C4]/70 focus:border-[#F5B83D]"
          />
          <div className="flex items-center gap-2 text-xs text-[#9AA6C4]">
            <Badge tone="blue">{patchVersion || "Patch tidak tersedia"}</Badge>
            <Badge tone="emerald">Original Server</Badge>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategory("ALL")}
            aria-pressed={category === "ALL"}
            className={`cursor-pointer px-3.5 py-1.5 text-xs ${
              category === "ALL" ? "mlbb-pill-active" : "mlbb-pill"
            }`}
          >
            Semua
          </button>

          {ITEM_CATEGORIES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setCategory(value)}
              aria-pressed={category === value}
              className={`cursor-pointer px-3.5 py-1.5 text-xs ${
                category === value ? "mlbb-pill-active" : "mlbb-pill"
              }`}
            >
              {CATEGORY_LABELS[value] ?? value}
            </button>
          ))}
        </div>

        <div className="text-xs text-[#9AA6C4]" aria-live="polite">
          Menampilkan{" "}
          <strong className="font-display text-sm text-[#F5B83D]">
            {filteredItems.length}
          </strong>{" "}
          dari {items.length} item jadi
        </div>
      </Surface>

      {filteredItems.length === 0 ? (
        <Surface className="p-10 text-center">
          <p className="font-display text-lg text-[#E6EAF5]">
            Item tidak ditemukan
          </p>
          <p className="mt-2 text-xs text-[#9AA6C4]">
            Coba kata kunci atau kategori lain.
          </p>
        </Surface>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <Link
              key={item.entityId}
              href={`/items/${item.slug}`}
              style={{
                contentVisibility: "auto",
                containIntrinsicSize: "0 180px",
              }}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            >
              <Surface className="h-full p-4 transition-all group-hover:-translate-y-0.5 group-hover:border-[#F5B83D]/70 group-hover:bg-[#15203E]">
                <div className="flex gap-3">
                  <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden border border-[#22D3EE]/30 bg-[#0A0E1A]">
                    {item.iconUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.iconUrl}
                        alt=""
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-contain"
                      />
                    ) : (
                      <span className="text-xs text-slate-600">ITEM</span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-lg text-[#E6EAF5] group-hover:text-[#F5B83D]">
                      {item.name}
                    </h2>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      <Badge tone="neutral">{item.category}</Badge>
                      {item.tier && <Badge tone="blue">{item.tier}</Badge>}
                    </div>
                    <div className="mt-2 text-sm font-medium text-[#F5B83D]">
                      {item.price !== null
                        ? `${item.price.toLocaleString("id-ID")} Gold`
                        : "Harga belum tersedia"}
                    </div>
                  </div>
                </div>

                {item.attributes.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.attributes.map((attribute, index) => (
                      <span
                        key={`${attribute.type}-${index}`}
                        className="bg-[#1B2637] px-2 py-1 text-[11px] text-slate-300"
                      >
                        {ATTRIBUTE_LABELS[attribute.type] ?? attribute.type}
                        {attribute.value !== null
                          ? ` +${attribute.value}${attribute.unit ?? ""}`
                          : ""}
                      </span>
                    ))}
                    {item.totalAttributes > item.attributes.length && (
                      <span className="px-1 py-1 text-[11px] text-[#9AA6C4]">
                        +{item.totalAttributes - item.attributes.length} lainnya
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-xs text-[#9AA6C4]">
                    {item.passiveCount} efek pasif · {item.activeCount} efek aktif
                  </span>
                  <span className="font-display text-xs text-[#22D3EE] group-hover:text-[#F5B83D]">
                    Detail →
                  </span>
                </div>
              </Surface>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
