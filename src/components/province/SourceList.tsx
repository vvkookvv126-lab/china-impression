import type { SourceEntry } from "@/types/province";

export function SourceList({
  sources,
  showProvinceLabel,
}: {
  sources: SourceEntry[];
  showProvinceLabel?: boolean;
}) {
  if (sources.length === 0) {
    return (
      <p className="text-sm text-ink/60">
        <span className="font-serif-zh">暂无引用资料</span>
        <span className="mx-1">·</span>
        <span lang="ru" className="font-serif-ru italic">
          Источники не указаны
        </span>
      </p>
    );
  }
  return (
    <ol className="mt-4 space-y-2 text-sm">
      {sources.map((s, i) => (
        <li
          key={s.id}
          className="rounded-md border border-ink/10 bg-paper p-3 leading-snug"
        >
          <span className="mr-2 font-mono text-xs text-ink/40">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="font-serif-zh font-medium">{s.titleZh}</span>
          <span className="mx-1 text-ink/40">·</span>
          <span lang="ru" className="font-serif-ru italic text-ink/80">
            {s.titleRu}
          </span>
          {s.publisher && (
            <span className="ml-2 text-xs text-ink/60">{s.publisher}</span>
          )}
          {s.accessedDate && (
            <span className="ml-2 text-xs text-ink/40">
              访问 / посещ. {s.accessedDate}
            </span>
          )}
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-block text-xs text-china-red underline decoration-china-red/40 underline-offset-2 hover:decoration-china-red"
          >
            链接 / ссылка
          </a>
          {s.status === "needs-verification" && (
            <span className="ml-2 inline-block rounded-full bg-china-red/10 px-2 py-0.5 text-[10px] text-china-red">
              资料来源待核实 · Источник требует проверки
            </span>
          )}
          {showProvinceLabel && (
            <span className="ml-2 inline-block rounded-full bg-ink/5 px-2 py-0.5 text-[10px] text-ink/60">
              {s.id}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
