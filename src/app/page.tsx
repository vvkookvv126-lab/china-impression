import dynamic from "next/dynamic";
import { ProvinceListMobile } from "@/components/map/ProvinceListMobile";
import { RecommendationCards } from "@/components/home/RecommendationCards";

const ProvinceMap = dynamic(
  () => import("@/components/map/ProvinceMap").then((m) => m.ProvinceMap),
  { ssr: false },
);

export default function HomePage() {
  return (
    <>
      {/* Hero / intro */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 md:pt-12">
        <div className="max-w-prose-wide">
          <h1 className="leading-tight">
            <span className="block font-serif-zh text-3xl font-bold text-china-red md:text-4xl">
              中国印象
            </span>
            <span
              lang="ru"
              className="block font-serif-ru italic text-xl text-ink/80 md:text-2xl"
            >
              Образ Китая
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink/80 md:text-lg">
            一张可交互的中俄双语中国地图，带你走进各省的历史、现代发展、地方美食、交通与城市、特色景点和名山大川。
          </p>
          <p
            lang="ru"
            className="mt-2 font-serif-ru italic text-base leading-relaxed text-ink/70 md:text-lg"
          >
            Интерактивная двуязычная (китайско-русская) карта Китая: история, современное развитие, региональная кухня, транспорт, города, достопримечательности и природные ландшафты каждой провинции.
          </p>
        </div>
      </section>

      {/* Map / mobile list */}
      <section
        id="map"
        aria-label="China provinces map"
        className="mx-auto max-w-6xl px-4 pb-4"
      >
        <div className="rounded-xl border border-ink/10 bg-paper p-2 shadow-sm md:p-4">
          <div className="hidden md:block">
            <ProvinceMap />
          </div>
          <div className="md:hidden">
            <ProvinceListMobile />
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-prose-wide text-center text-sm text-ink/70 md:text-base">
          <span className="font-serif-zh">
            请点击地图上的省份，探索中国各地的历史、风景、美食与现代发展。
          </span>
          <br />
          <span lang="ru" className="font-serif-ru italic text-ink/60">
            Нажмите на провинцию, чтобы познакомиться с историей, природой, кухней и современным развитием разных регионов Китая.
          </span>
        </p>
      </section>

      <RecommendationCards />

      {/* Notes / data sourcing reminder */}
      <section className="mx-auto mt-14 max-w-prose-wide px-4 pb-12 text-sm text-ink/60">
        <p className="font-serif-zh">
          目前已收录三省完整资料：北京、四川、云南。其余省份正在分批补充。
        </p>
        <p
          lang="ru"
          className="mt-1 font-serif-ru italic"
        >
          На данный момент полностью оформлены три провинции: Пекин, Сычуань, Юньнань. Остальные провинции добавляются поэтапно.
        </p>
      </section>
    </>
  );
}
