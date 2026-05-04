import Link from "next/link";
import { allProvinces } from "@/data/allProvinces";
import { cn } from "@/lib/cn";

export function ProvinceListMobile() {
  return (
    <div className="md:hidden">
      <p className="mb-3 text-sm text-ink/70">
        <span className="font-serif-zh">移动端不支持地图，</span>
        <br />
        <span lang="ru" className="font-serif-ru italic">
          На мобильных устройствах карта не отображается, выберите провинцию из списка:
        </span>
      </p>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {allProvinces.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/province/${p.slug}`}
              className={cn(
                "group block rounded border px-3 py-2 transition",
                p.hasContent
                  ? "border-china-red/40 bg-paper hover:border-china-red hover:bg-china-red/5"
                  : "border-ink/15 bg-ink/[0.03] text-ink/60 hover:border-ink/30",
              )}
            >
              <span className="block font-serif-zh text-sm">
                {p.nameZh}
              </span>
              <span
                lang="ru"
                className="block font-serif-ru italic text-[11px] text-ink/60"
              >
                {p.nameRu}
              </span>
              {!p.hasContent && (
                <span className="mt-1 block text-[10px] text-ink/40">
                  内容编写中 · в разработке
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
