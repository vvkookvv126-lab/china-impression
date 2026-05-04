import type { Province } from "@/types/province";
import { provincesWithContent } from "@/data/allProvinces";

import beijing from "@/data/provinces/beijing.json";
import sichuan from "@/data/provinces/sichuan.json";
import yunnan from "@/data/provinces/yunnan.json";

const provinceJSON: Record<string, unknown> = {
  beijing,
  sichuan,
  yunnan,
};

export function getProvince(slug: string): Province | null {
  if (!provincesWithContent.has(slug)) return null;
  const data = provinceJSON[slug];
  if (!data) return null;
  return data as Province;
}

export function listProvincesWithContent(): Province[] {
  return Array.from(provincesWithContent)
    .map((slug) => getProvince(slug))
    .filter((p): p is Province => p != null);
}
