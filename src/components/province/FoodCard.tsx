import type { FoodItem } from "@/types/province";
import { BilingualBlock } from "@/components/bilingual/BilingualBlock";
import { ImageWithCredit } from "@/components/media/ImageWithCredit";

export function FoodCard({ item }: { item: FoodItem }) {
  return (
    <article className="overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-sm">
      <ImageWithCredit
        image={item.image}
        aspect="aspect-[4/3]"
        rounded="rounded-none"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="space-y-3 p-5">
        <BilingualBlock
          as="h3"
          zh={item.nameZh}
          ru={item.nameRu}
          layout="inline"
          className="text-lg font-semibold"
        />
        {item.tags && item.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1">
            {item.tags.map((t) => (
              <li
                key={t}
                className="rounded-full bg-china-red/10 px-2 py-0.5 text-xs text-china-red"
              >
                {t}
              </li>
            ))}
          </ul>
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
