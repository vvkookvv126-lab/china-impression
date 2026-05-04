import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProvince } from "@/lib/getProvince";
import { provinceSlugMap, slugToProvinceZh } from "@/data/provinceSlugMap";
import { provinceRuMap } from "@/data/provinceRuMap";
import { ProvinceHero } from "@/components/province/ProvinceHero";
import { SectionNav } from "@/components/province/SectionNav";
import { Timeline } from "@/components/province/Timeline";
import { ModernDevList } from "@/components/province/ModernDevList";
import { FoodCard } from "@/components/province/FoodCard";
import { TransportSection } from "@/components/province/TransportSection";
import { CityGrid } from "@/components/province/CityGrid";
import { AttractionCard } from "@/components/province/AttractionCard";
import { NatureCard } from "@/components/province/NatureCard";
import { SourceList } from "@/components/province/SourceList";
import { BilingualBlock } from "@/components/bilingual/BilingualBlock";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return Object.values(provinceSlugMap).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const p = getProvince(params.slug);
  if (p) {
    return {
      title: `${p.nameZh} / ${p.nameRu}`,
      description: p.summary.zh + " / " + p.summary.ru,
    };
  }
  const zh = slugToProvinceZh[params.slug];
  const ru = provinceRuMap[params.slug];
  return zh
    ? {
        title: `${zh} / ${ru ?? ""}`,
        description: "内容编写中 / Контент в разработке",
      }
    : { title: "未知省份 / Неизвестная провинция" };
}

function StubPage({ slug }: { slug: string }) {
  const zh = slugToProvinceZh[slug];
  const ru = provinceRuMap[slug];
  return (
    <section className="mx-auto max-w-prose-wide px-4 py-16 text-center">
      <p className="font-serif-zh text-sm uppercase tracking-widest text-china-red">
        内容编写中
      </p>
      <p
        lang="ru"
        className="font-serif-ru italic text-sm text-ink/70"
      >
        Контент в разработке
      </p>
      <h1 className="mt-3 leading-tight">
        <span className="block font-serif-zh text-3xl font-bold">{zh ?? slug}</span>
        {ru && (
          <span
            lang="ru"
            className="block font-serif-ru italic text-xl text-ink/80"
          >
            {ru}
          </span>
        )}
      </h1>
      <p className="mt-6 text-ink/70">
        <span className="font-serif-zh">
          该省份的资料正在整理中，敬请期待。目前已上线北京、四川、云南三省的完整内容。
        </span>
        <br />
        <span lang="ru" className="font-serif-ru italic">
          Материалы по этой провинции готовятся. Уже доступны полные страницы Пекина, Сычуани и Юньнани.
        </span>
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/province/beijing"
          className="rounded-full border border-china-red px-4 py-2 text-sm text-china-red hover:bg-china-red hover:text-paper"
        >
          北京 · Пекин
        </Link>
        <Link
          href="/province/sichuan"
          className="rounded-full border border-china-red px-4 py-2 text-sm text-china-red hover:bg-china-red hover:text-paper"
        >
          四川 · Сычуань
        </Link>
        <Link
          href="/province/yunnan"
          className="rounded-full border border-china-red px-4 py-2 text-sm text-china-red hover:bg-china-red hover:text-paper"
        >
          云南 · Юньнань
        </Link>
      </div>
      <Link
        href="/"
        className="mt-8 inline-block text-sm text-ink/60 underline hover:text-china-red"
      >
        返回首页 / На главную
      </Link>
    </section>
  );
}

export default function ProvincePage({ params }: PageProps) {
  if (!Object.values(provinceSlugMap).includes(params.slug)) {
    notFound();
  }

  const province = getProvince(params.slug);
  if (!province) {
    return <StubPage slug={params.slug} />;
  }

  const formattedPopulation = new Intl.NumberFormat("zh-CN").format(
    province.basicInfo.population.count,
  );
  const formattedPopulationRu = new Intl.NumberFormat("ru-RU").format(
    province.basicInfo.population.count,
  );

  return (
    <>
      <ProvinceHero province={province} />
      <SectionNav />

      <article className="mx-auto max-w-6xl px-4 py-10 space-y-16">
        {/* 基本概况 */}
        <section id="basic" className="scroll-mt-32">
          <SectionTitle zh="基本概况" ru="Общие сведения" />
          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field
              labelZh="行政级别"
              labelRu="Административный уровень"
              valueZh={province.basicInfo.administrativeLevelZh}
              valueRu={province.basicInfo.administrativeLevelRu}
            />
            <Field
              labelZh="所属地区"
              labelRu="Регион"
              valueZh={province.regionZh}
              valueRu={province.regionRu}
            />
            <Field
              labelZh="面积"
              labelRu="Площадь"
              valueZh={
                province.basicInfo.area.noteZh ??
                `${province.basicInfo.area.km2.toLocaleString("zh-CN")} 平方公里`
              }
              valueRu={
                province.basicInfo.area.noteRu ??
                `${province.basicInfo.area.km2.toLocaleString("ru-RU")} км²`
              }
            />
            <Field
              labelZh={`人口（${province.basicInfo.population.year}）`}
              labelRu={`Население (${province.basicInfo.population.year})`}
              valueZh={`约 ${formattedPopulation} 人`}
              valueRu={`около ${formattedPopulationRu} чел.`}
            />
            {province.basicInfo.capitalZh && (
              <Field
                labelZh="行政中心"
                labelRu="Административный центр"
                valueZh={province.basicInfo.capitalZh}
                valueRu={province.basicInfo.capitalRu ?? ""}
              />
            )}
          </dl>
        </section>

        {/* 历史 */}
        <section id="history" className="scroll-mt-32">
          <SectionTitle zh="历史变化" ru="Историческое развитие" />
          <BilingualBlock
            zh={province.history.introZh}
            ru={province.history.introRu}
            className="mt-4 max-w-prose-wide leading-relaxed"
          />
          <Timeline entries={province.history.timeline} />
        </section>

        {/* 现代科技与经济 */}
        <section id="modern" className="scroll-mt-32">
          <SectionTitle zh="现代科技与经济" ru="Современные технологии и экономика" />
          <BilingualBlock
            zh={province.modernDevelopment.introZh}
            ru={province.modernDevelopment.introRu}
            className="mt-4 max-w-prose-wide leading-relaxed"
          />
          <ModernDevList items={province.modernDevelopment.items} />
        </section>

        {/* 美食 */}
        <section id="food" className="scroll-mt-32">
          <SectionTitle zh="当地美食" ru="Местная кухня" />
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {province.food.map((f, i) => (
              <li key={i}>
                <FoodCard item={f} />
              </li>
            ))}
          </ul>
        </section>

        {/* 交通 */}
        <section id="transport" className="scroll-mt-32">
          <SectionTitle zh="交通路况" ru="Транспорт и передвижение" />
          <TransportSection transport={province.transport} />
        </section>

        {/* 城市 */}
        <section id="cities" className="scroll-mt-32">
          <SectionTitle zh="城市分布" ru="Города и районы" />
          <CityGrid cities={province.cities} />
        </section>

        {/* 景点 */}
        <section id="attractions" className="scroll-mt-32">
          <SectionTitle zh="特色景点" ru="Достопримечательности" />
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {province.attractions.map((a, i) => (
              <li key={i}>
                <AttractionCard item={a} />
              </li>
            ))}
          </ul>
        </section>

        {/* 自然 */}
        <section id="nature" className="scroll-mt-32">
          <SectionTitle zh="名山大川与自然风光" ru="Горы, реки и природные ландшафты" />
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {province.nature.map((n, i) => (
              <li key={i}>
                <NatureCard item={n} />
              </li>
            ))}
          </ul>
        </section>

        {/* 来源 */}
        <section id="sources" className="scroll-mt-32">
          <SectionTitle zh="资料来源" ru="Источники" />
          <SourceList sources={province.sources} />
        </section>
      </article>
    </>
  );
}

function SectionTitle({ zh, ru }: { zh: string; ru: string }) {
  return (
    <h2 className="leading-tight">
      <span className="block font-serif-zh text-2xl font-semibold text-china-red md:text-3xl">
        {zh}
      </span>
      <span
        lang="ru"
        className="block font-serif-ru italic text-base text-ink/70 md:text-lg"
      >
        {ru}
      </span>
    </h2>
  );
}

function Field({
  labelZh,
  labelRu,
  valueZh,
  valueRu,
}: {
  labelZh: string;
  labelRu: string;
  valueZh: string;
  valueRu: string;
}) {
  return (
    <div className="rounded-md border border-ink/10 bg-paper p-3">
      <dt className="text-xs uppercase tracking-wide text-ink/60">
        <span className="font-serif-zh">{labelZh}</span>
        <span className="mx-1">·</span>
        <span lang="ru" className="font-serif-ru italic">
          {labelRu}
        </span>
      </dt>
      <dd className="mt-1">
        <span className="block font-serif-zh">{valueZh}</span>
        {valueRu && (
          <span
            lang="ru"
            className="block font-serif-ru italic text-ink/80"
          >
            {valueRu}
          </span>
        )}
      </dd>
    </div>
  );
}
