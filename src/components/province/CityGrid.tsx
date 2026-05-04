"use client";

import { useState } from "react";
import type { City } from "@/types/province";
import { BilingualBlock } from "@/components/bilingual/BilingualBlock";
import { cn } from "@/lib/cn";

export function CityGrid({ cities }: { cities: City[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {cities.map((c, i) => {
        const isOpen = openIdx === i;
        return (
          <li
            key={i}
            className={cn(
              "rounded-lg border bg-paper transition",
              c.isCapital
                ? "border-china-red/40"
                : "border-ink/10 hover:border-china-red/30",
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className="w-full px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-china-red"
              aria-expanded={isOpen}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span>
                  <span className="font-serif-zh text-base font-semibold">
                    {c.nameZh}
                  </span>
                  {c.isCapital && (
                    <span className="ml-2 rounded-full bg-china-red px-2 py-0.5 text-[10px] uppercase tracking-wide text-paper">
                      省会 · столица
                    </span>
                  )}
                </span>
                <span aria-hidden className="text-china-red">
                  {isOpen ? "−" : "+"}
                </span>
              </div>
              <span
                lang="ru"
                className="block font-serif-ru italic text-sm text-ink/70"
              >
                {c.nameRu}
              </span>
              {c.pinyin && (
                <span className="block font-mono text-[11px] text-ink/50">
                  {c.pinyin}
                </span>
              )}
            </button>
            {isOpen && (
              <div className="border-t border-ink/10 px-4 py-3">
                <BilingualBlock
                  zh={c.descZh}
                  ru={c.descRu}
                  className="text-sm leading-relaxed text-ink/80"
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
