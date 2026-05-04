import { listProvincesWithContent } from "@/lib/getProvince";
import { SourceList } from "@/components/province/SourceList";
import Link from "next/link";

export const metadata = {
  title: "资料来源 / Источники",
};

export default function SourcesPage() {
  const provinces = listProvincesWithContent();
  const totalSources = provinces.reduce((acc, p) => acc + p.sources.length, 0);
  const needsVerification = provinces.flatMap((p) =>
    p.sources.filter((s) => s.status === "needs-verification"),
  ).length;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="leading-tight">
        <span className="block font-serif-zh text-3xl font-bold text-china-red md:text-4xl">
          资料来源
        </span>
        <span
          lang="ru"
          className="block font-serif-ru italic text-xl text-ink/80 md:text-2xl"
        >
          Источники
        </span>
      </h1>
      <p className="mt-4 max-w-prose-wide text-ink/80">
        本页汇总目前已上线省份的全部参考资料，按省份分组排列。
      </p>
      <p
        lang="ru"
        className="mt-1 max-w-prose-wide font-serif-ru italic text-ink/70"
      >
        На странице собраны все источники, использованные в опубликованных провинциях, сгруппированные по провинциям.
      </p>
      <p className="mt-4 text-sm text-ink/60">
        共 {totalSources} 条 · 待核实 {needsVerification} 条 / Всего: {totalSources}, требуют проверки: {needsVerification}
      </p>

      {provinces.map((p) => (
        <section key={p.slug} className="mt-10">
          <h2 className="leading-tight">
            <Link
              href={`/province/${p.slug}`}
              className="font-serif-zh text-2xl font-semibold text-china-red hover:underline"
            >
              {p.nameZh}
            </Link>
            <span className="mx-2 text-ink/40">·</span>
            <span
              lang="ru"
              className="font-serif-ru italic text-base text-ink/70"
            >
              {p.nameRu}
            </span>
          </h2>
          <SourceList sources={p.sources} />
        </section>
      ))}
    </section>
  );
}
