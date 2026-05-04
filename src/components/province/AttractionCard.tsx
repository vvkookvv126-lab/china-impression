import type { Attraction } from "@/types/province";
import { BilingualBlock } from "@/components/bilingual/BilingualBlock";
import { ImageWithCredit } from "@/components/media/ImageWithCredit";

const CATEGORY_ZH: Record<Attraction["category"], string> = {
  historical: "历史",
  cultural: "文化",
  religious: "宗教",
  modern: "现代",
  scenic: "风景",
};

const CATEGORY_RU: Record<Attraction["category"], string> = {
  historical: "Исторический",
  cultural: "Культурный",
  religious: "Религиозный",
  modern: "Современный",
  scenic: "Природный",
};

export function AttractionCard({ item }: { item: Attraction }) {
  return (
    <article className="overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-sm">
      <ImageWithCredit
        image={item.image}
        aspect="aspect-[3/2]"
        rounded="rounded-none"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="space-y-3 p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-ink/5 px-2 py-0.5 text-xs">
            <span className="font-serif-zh">{CATEGORY_ZH[item.category]}</span>
            <span
              lang="ru"
              className="ml-1 font-serif-ru italic opacity-80"
            >
              {CATEGORY_RU[item.category]}
            </span>
          </span>
          {item.unesco && (
            <span className="rounded-full bg-gold/15 px-2 py-0.5 text-xs text-gold">
              UNESCO
            </span>
          )}
        </div>
        <BilingualBlock
          as="h3"
          zh={item.nameZh}
          ru={item.nameRu}
          layout="inline"
          className="text-lg font-semibold"
        />
        {item.locationZh && (
          <p className="text-xs text-ink/60">
            <span className="font-serif-zh">📍 {item.locationZh}</span>
            {item.locationRu && (
              <>
                <span className="mx-1">·</span>
                <span lang="ru" className="font-serif-ru italic">
                  {item.locationRu}
                </span>
              </>
            )}
          </p>
        )}
        <BilingualBlock
          zh={item.descZh}
          ru={item.descRu}
          className="text-sm leading-relaxed text-ink/80"
        />
      </div>
    </article>
  );
}
