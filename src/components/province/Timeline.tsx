import type { TimelineEntry } from "@/types/province";
import { BilingualBlock } from "@/components/bilingual/BilingualBlock";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative mt-6 space-y-6 border-l-2 border-china-red/20 pl-6">
      {entries.map((entry, idx) => (
        <li key={idx} className="relative">
          <span
            aria-hidden
            className="absolute -left-[33px] top-1 inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-china-red bg-paper"
          >
            <span className="block h-2 w-2 rounded-full bg-china-red" />
          </span>
          <p className="font-serif-zh text-sm font-semibold text-china-red">
            {entry.yearLabelZh ?? entry.year}
            {entry.yearLabelRu ? (
              <span
                lang="ru"
                className="ml-2 font-serif-ru italic text-ink/70"
              >
                {entry.yearLabelRu}
              </span>
            ) : null}
          </p>
          <BilingualBlock
            as="h3"
            zh={entry.titleZh}
            ru={entry.titleRu}
            layout="inline"
            className="mt-1 text-lg font-semibold"
          />
          <BilingualBlock
            zh={entry.descZh}
            ru={entry.descRu}
            className="mt-2 text-sm leading-relaxed text-ink/80"
          />
        </li>
      ))}
    </ol>
  );
}
