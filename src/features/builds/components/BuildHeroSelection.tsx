"use client";

import type { HeroRecord } from "@/features/heroes";
import { HeroDirectoryClient } from "@/features/heroes/components/HeroDirectoryClient";

interface Props {
  heroes: HeroRecord[];
}

export function BuildHeroSelection({ heroes }: Props) {
  return (
    <HeroDirectoryClient
      heroes={heroes}
      hrefPrefix="/builds"
      actionLabel="Build →"
      ariaLabelPrefix="Buka panduan build"
    />
  );
}
