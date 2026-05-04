import { provinceSlugMap } from "./provinceSlugMap";
import { provinceRuMap } from "./provinceRuMap";

// Single source of truth for which provinces have authored content.
// Used by the mobile fallback list, the search index, and the
// /province/[slug]/page.tsx stub-page logic.

export const provincesWithContent = new Set<string>([
  "beijing",
  "sichuan",
  "yunnan",
]);

export interface ProvinceListItem {
  slug: string;
  nameZh: string;
  nameRu: string;
  hasContent: boolean;
}

export const allProvinces: ProvinceListItem[] = Object.entries(provinceSlugMap)
  .map(([nameZh, slug]) => ({
    slug,
    nameZh,
    nameRu: provinceRuMap[slug] ?? slug,
    hasContent: provincesWithContent.has(slug),
  }))
  .sort((a, b) =>
    a.hasContent === b.hasContent
      ? a.nameZh.localeCompare(b.nameZh, "zh-Hans-CN")
      : a.hasContent
        ? -1
        : 1,
  );
