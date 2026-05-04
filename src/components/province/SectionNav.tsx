"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const SECTIONS = [
  { id: "basic", zh: "概况", ru: "Обзор" },
  { id: "history", zh: "历史", ru: "История" },
  { id: "modern", zh: "现代", ru: "Современность" },
  { id: "food", zh: "美食", ru: "Кухня" },
  { id: "transport", zh: "交通", ru: "Транспорт" },
  { id: "cities", zh: "城市", ru: "Города" },
  { id: "attractions", zh: "景点", ru: "Достопримечательности" },
  { id: "nature", zh: "自然", ru: "Природа" },
  { id: "sources", zh: "资料来源", ru: "Источники" },
];

export function SectionNav() {
  const [active, setActive] = useState("basic");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      aria-label="Province sections"
      className="sticky top-[3.85rem] z-20 -mx-4 border-b border-ink/10 bg-paper/90 px-4 py-2 backdrop-blur md:top-[4.5rem]"
    >
      <ul className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto pb-1">
        {SECTIONS.map((s) => (
          <li key={s.id} className="shrink-0">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById(s.id)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-china-red",
                active === s.id
                  ? "border-china-red bg-china-red text-paper"
                  : "border-ink/15 bg-transparent text-ink/80 hover:border-china-red/40 hover:bg-china-red/5",
              )}
            >
              <span className="font-serif-zh">{s.zh}</span>
              <span
                lang="ru"
                className="ml-1.5 font-serif-ru italic text-xs opacity-80"
              >
                {s.ru}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
