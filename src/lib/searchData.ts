import beijing from "@/data/provinces/beijing.json";
import sichuan from "@/data/provinces/sichuan.json";
import yunnan from "@/data/provinces/yunnan.json";
import type { Province } from "@/types/province";

const provinces = [beijing, sichuan, yunnan] as unknown as Province[];

export type SearchKind =
  | "province"
  | "history"
  | "modern"
  | "food"
  | "city"
  | "attraction"
  | "nature";

export interface SearchEntry {
  kind: SearchKind;
  titleZh: string;
  titleRu: string;
  descZh?: string;
  descRu?: string;
  provinceSlug: string;
  provinceNameZh: string;
  provinceNameRu: string;
  sectionAnchor: string;
}

function buildIndex(): SearchEntry[] {
  const out: SearchEntry[] = [];
  for (const p of provinces) {
    out.push({
      kind: "province",
      titleZh: p.nameZh,
      titleRu: p.nameRu,
      descZh: p.summary.zh,
      descRu: p.summary.ru,
      provinceSlug: p.slug,
      provinceNameZh: p.nameZh,
      provinceNameRu: p.nameRu,
      sectionAnchor: "basic",
    });
    for (const t of p.history.timeline) {
      out.push({
        kind: "history",
        titleZh: t.titleZh,
        titleRu: t.titleRu,
        descZh: t.descZh,
        descRu: t.descRu,
        provinceSlug: p.slug,
        provinceNameZh: p.nameZh,
        provinceNameRu: p.nameRu,
        sectionAnchor: "history",
      });
    }
    for (const m of p.modernDevelopment.items) {
      out.push({
        kind: "modern",
        titleZh: m.titleZh,
        titleRu: m.titleRu,
        descZh: m.descZh,
        descRu: m.descRu,
        provinceSlug: p.slug,
        provinceNameZh: p.nameZh,
        provinceNameRu: p.nameRu,
        sectionAnchor: "modern",
      });
    }
    for (const f of p.food) {
      out.push({
        kind: "food",
        titleZh: f.nameZh,
        titleRu: f.nameRu,
        descZh: f.descZh,
        descRu: f.descRu,
        provinceSlug: p.slug,
        provinceNameZh: p.nameZh,
        provinceNameRu: p.nameRu,
        sectionAnchor: "food",
      });
    }
    for (const c of p.cities) {
      out.push({
        kind: "city",
        titleZh: c.nameZh,
        titleRu: c.nameRu,
        descZh: c.descZh,
        descRu: c.descRu,
        provinceSlug: p.slug,
        provinceNameZh: p.nameZh,
        provinceNameRu: p.nameRu,
        sectionAnchor: "cities",
      });
    }
    for (const a of p.attractions) {
      out.push({
        kind: "attraction",
        titleZh: a.nameZh,
        titleRu: a.nameRu,
        descZh: a.descZh,
        descRu: a.descRu,
        provinceSlug: p.slug,
        provinceNameZh: p.nameZh,
        provinceNameRu: p.nameRu,
        sectionAnchor: "attractions",
      });
    }
    for (const n of p.nature) {
      out.push({
        kind: "nature",
        titleZh: n.nameZh,
        titleRu: n.nameRu,
        descZh: n.descZh,
        descRu: n.descRu,
        provinceSlug: p.slug,
        provinceNameZh: p.nameZh,
        provinceNameRu: p.nameRu,
        sectionAnchor: "nature",
      });
    }
  }
  return out;
}

export const searchIndex: SearchEntry[] = buildIndex();

export const SEARCH_KINDS: { value: SearchKind; zh: string; ru: string }[] = [
  { value: "province", zh: "省份", ru: "Провинции" },
  { value: "history", zh: "历史", ru: "История" },
  { value: "modern", zh: "现代", ru: "Современность" },
  { value: "food", zh: "美食", ru: "Кухня" },
  { value: "city", zh: "城市", ru: "Города" },
  { value: "attraction", zh: "景点", ru: "Достопримечательности" },
  { value: "nature", zh: "自然", ru: "Природа" },
];

const FILTER_TO_KIND: Record<string, SearchKind> = {
  history: "history",
  modern: "modern",
  food: "food",
  nature: "nature",
};

export function urlFilterToKind(filter?: string | null): SearchKind | undefined {
  if (!filter) return undefined;
  return FILTER_TO_KIND[filter];
}

export function search(q: string, kind?: SearchKind): SearchEntry[] {
  const needle = q.trim().toLowerCase();
  return searchIndex.filter((e) => {
    if (kind && e.kind !== kind) return false;
    if (!needle) return Boolean(kind) || true;
    return [e.titleZh, e.titleRu, e.descZh, e.descRu, e.provinceNameZh, e.provinceNameRu]
      .filter(Boolean)
      .some((s) => (s as string).toLowerCase().includes(needle));
  });
}
