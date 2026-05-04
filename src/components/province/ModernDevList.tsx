import type { ModernDevItem } from "@/types/province";
import { BilingualBlock } from "@/components/bilingual/BilingualBlock";

const CATEGORY_LABEL: Record<
  ModernDevItem["category"],
  { zh: string; ru: string; color: string }
> = {
  tech: { zh: "科技", ru: "Технологии", color: "bg-china-red/10 text-china-red" },
  economy: { zh: "经济", ru: "Экономика", color: "bg-gold/10 text-gold" },
  infrastructure: {
    zh: "基础设施",
    ru: "Инфраструктура",
    color: "bg-jade/10 text-jade",
  },
  culture: { zh: "文化", ru: "Культура", color: "bg-ink/10 text-ink" },
};

export function ModernDevList({ items }: { items: ModernDevItem[] }) {
  return (
    <ul className="mt-6 grid gap-4 md:grid-cols-2">
      {items.map((item, idx) => {
        const cat = CATEGORY_LABEL[item.category];
        return (
          <li
            key={idx}
            className="rounded-lg border border-ink/10 bg-paper p-5 shadow-sm"
          >
            <span
              className={`inline-block rounded-full px-2 py-0.5 text-xs ${cat.color}`}
            >
              <span className="font-serif-zh">{cat.zh}</span>
              <span
                lang="ru"
                className="ml-1 font-serif-ru italic opacity-90"
              >
                {cat.ru}
              </span>
            </span>
            <BilingualBlock
              as="h3"
              zh={item.titleZh}
              ru={item.titleRu}
              layout="inline"
              className="mt-2 text-lg font-semibold"
            />
            <BilingualBlock
              zh={item.descZh}
              ru={item.descRu}
              className="mt-2 text-sm leading-relaxed text-ink/80"
            />
          </li>
        );
      })}
    </ul>
  );
}
