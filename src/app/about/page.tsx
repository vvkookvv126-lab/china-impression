import Link from "next/link";

export const metadata = {
  title: "关于项目 / О проекте",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-prose-wide px-4 py-12">
      <h1 className="leading-tight">
        <span className="block font-serif-zh text-3xl font-bold text-china-red md:text-4xl">
          关于本网站
        </span>
        <span
          lang="ru"
          className="block font-serif-ru italic text-xl text-ink/80 md:text-2xl"
        >
          О проекте
        </span>
      </h1>

      <div className="mt-6 space-y-6 text-ink/85">
        <div>
          <p className="font-serif-zh leading-relaxed">
            《中国印象：中俄双语省份文化地图》是一个面向俄罗斯学生、汉语学习者及中俄文化交流场合的非商业性教学项目。我们以中俄双语并列方式介绍中国各省的历史变化、现代发展、地方美食、交通、城市分布、特色景点和自然风光。
          </p>
          <p
            lang="ru"
            className="mt-3 font-serif-ru italic leading-relaxed"
          >
            «Образ Китая: двуязычная культурная карта провинций» — некоммерческий учебный проект для российских студентов, изучающих китайский язык, и площадок российско-китайского культурного обмена. Все материалы представлены параллельно на китайском и русском языках: история, современное развитие, региональная кухня, транспорт, города, достопримечательности и природа каждой провинции.
          </p>
        </div>

        <div>
          <h2 className="leading-tight">
            <span className="block font-serif-zh text-xl font-semibold text-china-red">
              资料来源原则
            </span>
            <span
              lang="ru"
              className="block font-serif-ru italic text-base text-ink/70"
            >
              Принципы источников
            </span>
          </h2>
          <ul className="mt-3 list-inside list-disc space-y-2">
            <li>
              <span className="font-serif-zh">
                所有图片均来自 Wikimedia Commons、UNESCO、博物馆与景区官方网站等可追溯渠道，每张配作者与许可证。
              </span>
              <br />
              <span lang="ru" className="font-serif-ru italic text-ink/75">
                Все изображения взяты из проверяемых источников (Wikimedia Commons, ЮНЕСКО, официальные сайты музеев и достопримечательностей) и сопровождаются указанием автора и лицензии.
              </span>
            </li>
            <li>
              <span className="font-serif-zh">
                文字内容以政府官网、统计公报、维基百科与权威媒体为主要参考；个别条目暂未完全核实，会标注「资料来源待核实」。
              </span>
              <br />
              <span lang="ru" className="font-serif-ru italic text-ink/75">
                Тексты опираются на официальные сайты органов власти, статистические бюллетени, Википедию и проверенные СМИ. Записи, требующие дополнительной проверки, помечены как «Источник требует проверки».
              </span>
            </li>
            <li>
              <span className="font-serif-zh">
                不使用 AI 生成的图片作为景点、美食与城市的真实图像；翻译文本经人工审校，不做机器直译。
              </span>
              <br />
              <span lang="ru" className="font-serif-ru italic text-ink/75">
                Сгенерированные ИИ изображения не используются в качестве настоящих фотографий объектов. Переводы проходят редактирование, машинный перевод напрямую не публикуется.
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="leading-tight">
            <span className="block font-serif-zh text-xl font-semibold text-china-red">
              当前进度
            </span>
            <span
              lang="ru"
              className="block font-serif-ru italic text-base text-ink/70"
            >
              Текущий прогресс
            </span>
          </h2>
          <p className="mt-3 font-serif-zh leading-relaxed">
            目前已上线<strong>北京、四川、云南</strong>三省的完整双语内容（含 8 个栏目、5 道美食、6 个景点、4 处自然风光与 10 余条来源）。其余 31 个省级行政区将分批补充。
          </p>
          <p
            lang="ru"
            className="mt-2 font-serif-ru italic leading-relaxed"
          >
            Сейчас полностью оформлены <strong>Пекин, Сычуань, Юньнань</strong>: восемь разделов, пять блюд, шесть достопримечательностей, четыре природных ландшафта и более десяти источников по каждой провинции. Остальные 31 провинциальное образование добавляются поэтапно.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/province/beijing"
              className="rounded-full border border-china-red px-3 py-1 text-sm text-china-red hover:bg-china-red hover:text-paper"
            >
              北京 · Пекин
            </Link>
            <Link
              href="/province/sichuan"
              className="rounded-full border border-china-red px-3 py-1 text-sm text-china-red hover:bg-china-red hover:text-paper"
            >
              四川 · Сычуань
            </Link>
            <Link
              href="/province/yunnan"
              className="rounded-full border border-china-red px-3 py-1 text-sm text-china-red hover:bg-china-red hover:text-paper"
            >
              云南 · Юньнань
            </Link>
          </div>
        </div>

        <div className="rounded-md border border-ink/10 bg-paper/60 p-4 text-sm">
          <p className="font-serif-zh">
            如需指出错误、补充资料或申请图片版权处理，请联系项目维护者。
          </p>
          <p
            lang="ru"
            className="mt-1 font-serif-ru italic text-ink/75"
          >
            Если вы хотите указать на ошибку, добавить материал или решить вопрос авторских прав, пожалуйста, свяжитесь с разработчиками проекта.
          </p>
        </div>
      </div>
    </section>
  );
}
