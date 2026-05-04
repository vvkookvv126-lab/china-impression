import Image from "next/image";
import type { Province } from "@/types/province";

export function ProvinceHero({ province }: { province: Province }) {
  const hero = province.heroImage;
  return (
    <section
      aria-labelledby="province-title"
      className="relative isolate overflow-hidden border-b border-ink/10"
    >
      <div className="relative h-[42vh] min-h-[260px] w-full md:h-[58vh]">
        <Image
          src={hero.url}
          alt={`${hero.altZh} / ${hero.altRu}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/20 to-paper" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-6 -mt-24 relative md:-mt-32 md:py-10">
        <div className="rounded-xl border border-ink/10 bg-paper/95 p-6 shadow-md backdrop-blur md:p-10">
          <p className="font-serif-zh text-sm uppercase tracking-widest text-china-red md:text-base">
            {province.regionZh}
            <span className="mx-2 text-ink/40">·</span>
            <span lang="ru" className="font-serif-ru italic">
              {province.regionRu}
            </span>
          </p>
          <h1
            id="province-title"
            className="mt-2 leading-tight"
          >
            <span className="block font-serif-zh text-3xl font-bold md:text-5xl">
              {province.nameZh}
            </span>
            <span
              lang="ru"
              className="block font-serif-ru italic text-xl text-ink/80 md:text-3xl"
            >
              {province.nameRu}
            </span>
          </h1>
          <p className="mt-4 max-w-prose-wide font-serif-zh text-base leading-relaxed md:text-lg">
            {province.summary.zh}
          </p>
          <p
            lang="ru"
            className="mt-2 max-w-prose-wide font-serif-ru italic text-base leading-relaxed text-ink/80 md:text-lg"
          >
            {province.summary.ru}
          </p>
          <p className="mt-3 text-xs text-ink/60">
            <a
              href={hero.imageSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-china-red decoration-1 underline-offset-2 hover:decoration-2"
            >
              {hero.imageSourceName}
            </a>
            <span className="mx-1">·</span>
            {hero.author}
            <span className="mx-1">·</span>
            {hero.license}
          </p>
        </div>
      </div>
    </section>
  );
}
