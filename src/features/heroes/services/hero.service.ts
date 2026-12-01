import { cache } from "react";
import { unstable_cache } from "next/cache";
import {
  getCurrentOriginalServerHeroes,
  getOriginalServerHeroBySlug,
  type HeroRepositoryResult,
} from "../repositories/hero.repository";

const MEMORY_TTL_MS = 60 * 60 * 1000; // 1 jam
let directoryMemCache: { data: HeroRepositoryResult; expiresAt: number } | null =
  null;

const getCachedOriginalServerHeroes = unstable_cache(
  async () => getCurrentOriginalServerHeroes(),
  ["hero-directory-original-v1"],
  { revalidate: 3600 },
);

export const getHeroDirectory = cache(async (): Promise<HeroRepositoryResult> => {
  const now = Date.now();
  if (directoryMemCache && directoryMemCache.expiresAt > now) {
    return directoryMemCache.data;
  }

  const data = await getCachedOriginalServerHeroes();
  directoryMemCache = { data, expiresAt: now + MEMORY_TTL_MS };
  return data;
});

export const getHeroDetail = cache(async (slug: string) => {
  return getOriginalServerHeroBySlug(slug);
});
