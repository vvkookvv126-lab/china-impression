import Link from "next/link";

const NAV_ITEMS: { href: string; zh: string; ru: string }[] = [
  { href: "/", zh: "首页", ru: "Главная" },
  { href: "/#map", zh: "省份地图", ru: "Карта провинций" },
  { href: "/search", zh: "搜索", ru: "Поиск" },
  { href: "/sources", zh: "资料来源", ru: "Источники" },
  { href: "/about", zh: "关于项目", ru: "О проекте" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:py-4">
        <Link
          href="/"
          className="flex flex-col leading-tight md:flex-row md:items-baseline md:gap-3"
        >
          <span className="font-serif-zh text-xl font-semibold text-china-red md:text-2xl">
            中国印象
          </span>
          <span
            lang="ru"
            className="font-serif-ru italic text-sm text-ink/70 md:text-base"
          >
            Образ Китая
          </span>
        </Link>
        <nav aria-label="Site navigation">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm md:gap-x-5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex flex-col items-start rounded px-1 py-0.5 transition hover:text-china-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-china-red"
                >
                  <span className="font-serif-zh">{item.zh}</span>
                  <span
                    lang="ru"
                    className="font-serif-ru italic text-xs text-ink/60 group-hover:text-china-red"
                  >
                    {item.ru}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
