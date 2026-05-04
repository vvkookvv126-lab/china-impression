"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  search,
  SEARCH_KINDS,
  urlFilterToKind,
  type SearchKind,
  type SearchEntry,
} from "@/lib/searchData";
import { cn } from "@/lib/cn";

export function SearchView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialQ = searchParams.get("q") ?? "";
  const initialKind = urlFilterToKind(searchParams.get("filter"));

  const [q, setQ] = useState(initialQ);
  const [kind, setKind] = useState<SearchKind | undefined>(initialKind);

  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (kind) params.set("filter", kind);
    const qs = params.toString();
    router.replace(`${pathname}${qs ? "?" + qs : ""}`, { scroll: false });
  }, [q, kind, pathname, router]);

  const results: SearchEntry[] = useMemo(
    () => (q.trim() === "" && !kind ? [] : search(q, kind)),
    [q, kind],
  );

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="leading-tight">
        <span className="block font-serif-zh text-3xl font-bold text-china-red md:text-4xl">
          搜索
        </span>
        <span
          lang="ru"
          className="block font-serif-ru italic text-xl text-ink/80 md:text-2xl"
        >
          Поиск
        </span>
      </h1>

      <div className="mt-6 rounded-xl border border-ink/10 bg-paper p-4 shadow-sm">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索省份、城市、美食或景点 / Поиск провинций, городов, блюд или достопримечательностей"
          className="w-full rounded-md border border-ink/15 bg-paper px-4 py-2 text-base font-serif-zh focus:border-china-red focus:outline-none focus:ring-2 focus:ring-china-red/30"
          aria-label="Search query"
        />
        <ul className="mt-3 flex flex-wrap gap-1.5">
          <FilterChip
            active={kind === undefined}
            onClick={() => setKind(undefined)}
            zh="全部"
            ru="Все"
          />
          {SEARCH_KINDS.map((k) => (
            <FilterChip
              key={k.value}
              active={kind === k.value}
              onClick={() => setKind(k.value)}
              zh={k.zh}
              ru={k.ru}
            />
          ))}
        </ul>
      </div>

      <div className="mt-6">
        {q.trim() === "" && !kind ? (
          <p className="text-center text-ink/60">
            <span className="font-serif-zh">请输入关键词或选择筛选项</span>
            <br />
            <span lang="ru" className="font-serif-ru italic">
              Введите запрос или выберите фильтр
            </span>
          </p>
        ) : results.length === 0 ? (
          <p className="text-center text-ink/60">
            <span className="font-serif-zh">未找到匹配结果</span>
            <br />
            <span lang="ru" className="font-serif-ru italic">
              Совпадений не найдено
            </span>
          </p>
        ) : (
          <>
            <p className="text-sm text-ink/60">
              共 {results.length} 条结果 · Найдено {results.length}
            </p>
            <ul className="mt-3 grid gap-3">
              {results.map((r, i) => (
                <li key={i}>
                  <ResultCard entry={r} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  zh,
  ru,
}: {
  active: boolean;
  onClick: () => void;
  zh: string;
  ru: string;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "rounded-full border px-3 py-1 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-china-red",
          active
            ? "border-china-red bg-china-red text-paper"
            : "border-ink/15 bg-transparent text-ink/80 hover:border-china-red/40 hover:bg-china-red/5",
        )}
      >
        <span className="font-serif-zh">{zh}</span>
        <span
          lang="ru"
          className="ml-1.5 font-serif-ru italic text-xs opacity-80"
        >
          {ru}
        </span>
      </button>
    </li>
  );
}

const KIND_LABEL: Record<SearchKind, { zh: string; ru: string }> = {
  province: { zh: "省份", ru: "Провинция" },
  history: { zh: "历史", ru: "История" },
  modern: { zh: "现代", ru: "Современность" },
  food: { zh: "美食", ru: "Кухня" },
  city: { zh: "城市", ru: "Город" },
  attraction: { zh: "景点", ru: "Достопримечательность" },
  nature: { zh: "自然", ru: "Природа" },
};

function ResultCard({ entry }: { entry: SearchEntry }) {
  const k = KIND_LABEL[entry.kind];
  return (
    <Link
      href={`/province/${entry.provinceSlug}#${entry.sectionAnchor}`}
      className="group block rounded-lg border border-ink/10 bg-paper p-4 shadow-sm transition hover:border-china-red/40 hover:shadow"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-china-red/10 px-2 py-0.5 text-china-red">
          <span className="font-serif-zh">{k.zh}</span>
          <span className="mx-1 opacity-60">·</span>
          <span lang="ru" className="font-serif-ru italic">
            {k.ru}
          </span>
        </span>
        <span className="text-ink/60">
          <span className="font-serif-zh">{entry.provinceNameZh}</span>
          <span className="mx-1 opacity-60">·</span>
          <span lang="ru" className="font-serif-ru italic">
            {entry.provinceNameRu}
          </span>
        </span>
      </div>
      <h2 className="mt-2 leading-tight">
        <span className="font-serif-zh text-lg font-semibold group-hover:text-china-red">
          {entry.titleZh}
        </span>
        <span className="mx-2 text-ink/40">·</span>
        <span
          lang="ru"
          className="font-serif-ru italic text-base text-ink/80"
        >
          {entry.titleRu}
        </span>
      </h2>
      {(entry.descZh || entry.descRu) && (
        <p className="mt-2 text-sm leading-relaxed text-ink/70 line-clamp-3">
          <span className="font-serif-zh">{entry.descZh}</span>
          {entry.descRu && (
            <>
              <span className="mx-1 text-ink/40">/</span>
              <span lang="ru" className="font-serif-ru italic">
                {entry.descRu}
              </span>
            </>
          )}
        </p>
      )}
    </Link>
  );
}
