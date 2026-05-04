import type { NatureItem } from "@/types/province";
import { BilingualBlock } from "@/components/bilingual/BilingualBlock";
import { ImageWithCredit } from "@/components/media/ImageWithCredit";

const TYPE_LABEL: Record<NatureItem["type"], { zh: string; ru: string; emoji: string }> = {
  mountain: { zh: "山岳", ru: "Горы", emoji: "⛰️" },
  river: { zh: "河流", ru: "Реки", emoji: "🌊" },
  lake: { zh: "湖泊", ru: "Озёра", emoji: "🏞️" },
  reserve: { zh: "保护区", ru: "Заповедник", emoji: "🌲" },
  climate: { zh: "气候景观", ru: "Климатический ландшафт", emoji: "🌤️" },
  other: { zh: "其他", ru: "Другое", emoji: "🌿" },
};

export function NatureCard({ item }: { item: NatureItem }) {
  const t = TYPE_LABEL[item.type];
  return (
    <article className="overflow-hidden rounded-xl border border-jade/20 bg-paper shadow-sm">
      <ImageWithCredit
        image={item.image}
        aspect="aspect-[3/2]"
        rounded="rounded-none"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-jade/10 px-2 py-0.5 text-xs text-jade">
          <span aria-hidden className="mr-1">{t.emoji}</span>
          <span className="font-serif-zh">{t.zh}</span>
          <span
            lang="ru"
            className="ml-1 font-serif-ru italic opacity-90"
          >
            {t.ru}
          </span>
        </span>
        <BilingualBlock
          as="h3"
          zh={item.nameZh}
          ru={item.nameRu}
          layout="inline"
          className="text-lg font-semibold"
        />
        <BilingualBlock
          zh={item.descZh}
          ru={item.descRu}
          className="text-sm leading-relaxed text-ink/80"
        />
      </div>
    </article>
  );
}
