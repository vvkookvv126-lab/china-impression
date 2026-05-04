import Link from "next/link";

const RECOS: {
  filter: string;
  zh: string;
  ru: string;
  blurbZh: string;
  blurbRu: string;
  emoji: string;
}[] = [
  {
    filter: "history",
    zh: "历史古都",
    ru: "Исторические столицы",
    blurbZh: "三千年都城气象，从燕都到故宫。",
    blurbRu: "Три тысячи лет столичной истории — от Янь до Запретного города.",
    emoji: "🏛️",
  },
  {
    filter: "nature",
    zh: "名山大川",
    ru: "Великие горы и реки",
    blurbZh: "峨眉、玉龙、九寨、长江——华夏山水画卷。",
    blurbRu: "Эмэйшань, Юйлун, Цзючжайгоу, Янцзы — пейзажи Поднебесной.",
    emoji: "⛰️",
  },
  {
    filter: "food",
    zh: "地方美食",
    ru: "Региональная кухня",
    blurbZh: "烤鸭麻辣，米线粤菜，四方风味同台。",
    blurbRu: "Утка по-пекински, сычуаньская острота, юньнаньская лапша, кантонские деликатесы.",
    emoji: "🥢",
  },
  {
    filter: "modern",
    zh: "现代中国",
    ru: "Современный Китай",
    blurbZh: "高铁、AI、航天，传统与未来交织。",
    blurbRu: "Скоростные железные дороги, ИИ, космос — традиция и будущее переплетаются.",
    emoji: "🚄",
  },
];

export function RecommendationCards() {
  return (
    <section
      aria-labelledby="reco-heading"
      className="mx-auto mt-12 max-w-6xl px-4"
    >
      <div className="mb-5 flex items-end justify-between">
        <h2 id="reco-heading" className="leading-tight">
          <span className="block font-serif-zh text-2xl font-semibold text-china-red">
            主题推荐
          </span>
          <span
            lang="ru"
            className="block font-serif-ru italic text-base text-ink/70"
          >
            Тематические подборки
          </span>
        </h2>
      </div>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {RECOS.map((card) => (
          <li key={card.filter}>
            <Link
              href={`/search?filter=${card.filter}`}
              className="group flex h-full flex-col rounded-xl border border-ink/10 bg-paper p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-china-red/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-china-red"
            >
              <span aria-hidden className="text-3xl">
                {card.emoji}
              </span>
              <p className="mt-3 font-serif-zh text-lg font-semibold text-ink group-hover:text-china-red">
                {card.zh}
              </p>
              <p
                lang="ru"
                className="font-serif-ru italic text-sm text-ink/70"
              >
                {card.ru}
              </p>
              <p className="mt-3 text-sm text-ink/70">{card.blurbZh}</p>
              <p
                lang="ru"
                className="mt-1 text-sm italic text-ink/60 font-serif-ru"
              >
                {card.blurbRu}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
