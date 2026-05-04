import Link from "next/link";

export default function ProvinceNotFound() {
  return (
    <section className="mx-auto max-w-prose-wide px-4 py-16 text-center">
      <p className="font-serif-zh text-china-red">未找到该省份</p>
      <p
        lang="ru"
        className="font-serif-ru italic text-china-red/80"
      >
        Провинция не найдена
      </p>
      <p className="mt-4 text-ink/70">
        请检查链接或返回首页选择其他省份。
      </p>
      <p
        lang="ru"
        className="mt-1 font-serif-ru italic text-ink/70"
      >
        Проверьте ссылку или вернитесь на главную, чтобы выбрать другую провинцию.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full border border-china-red px-4 py-2 text-sm text-china-red hover:bg-china-red hover:text-paper"
      >
        返回首页 / На главную
      </Link>
    </section>
  );
}
