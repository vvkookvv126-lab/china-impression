import { Suspense } from "react";
import { SearchView } from "@/components/search/SearchView";

export const metadata = {
  title: "搜索 / Поиск",
};

function SearchFallback() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 text-center text-ink/60">
      <p className="font-serif-zh">加载搜索…</p>
      <p
        lang="ru"
        className="font-serif-ru italic"
      >
        Загрузка поиска…
      </p>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchView />
    </Suspense>
  );
}
