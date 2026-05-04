import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-ink/10 bg-paper">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm md:grid-cols-3">
        <div>
          <p className="font-serif-zh text-base font-semibold text-china-red">
            中国印象
          </p>
          <p
            lang="ru"
            className="font-serif-ru italic text-ink/70"
          >
            Образ Китая
          </p>
          <p className="mt-2 text-ink/70">
            中俄双语中国省份文化地图，面向汉语学习者与文化交流场合。
          </p>
          <p
            lang="ru"
            className="mt-1 text-ink/70 italic font-serif-ru"
          >
            Двуязычная (китайско-русская) культурная карта провинций Китая для
            изучающих китайский язык и культурного обмена.
          </p>
        </div>
        <div>
          <p className="font-serif-zh font-semibold">导航 · Навигация</p>
          <ul className="mt-2 space-y-1 text-ink/70">
            <li>
              <Link href="/" className="hover:text-china-red">
                首页 / Главная
              </Link>
            </li>
            <li>
              <Link href="/search" className="hover:text-china-red">
                搜索 / Поиск
              </Link>
            </li>
            <li>
              <Link href="/sources" className="hover:text-china-red">
                资料来源 / Источники
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-china-red">
                关于项目 / О проекте
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-serif-zh font-semibold">致谢 · Благодарности</p>
          <p className="mt-2 text-ink/70">
            图片与文字来源以 Wikimedia Commons、Wikipedia、UNESCO、各级政府文旅官方网站等公开材料为主，每条均标注作者与许可证。
          </p>
          <p
            lang="ru"
            className="mt-2 text-ink/70 italic font-serif-ru"
          >
            Источники изображений и текстов — главным образом Wikimedia
            Commons, Wikipedia, UNESCO, официальные сайты органов культуры и
            туризма; каждое изображение сопровождается указанием автора и
            лицензии.
          </p>
        </div>
      </div>
      <div className="border-t border-ink/10 px-4 py-3 text-center text-xs text-ink/60">
        © {new Date().getFullYear()} 中国印象 · Образ Китая ·
        <span className="mx-1">非商业教学项目 / Некоммерческий учебный проект</span>
      </div>
    </footer>
  );
}
