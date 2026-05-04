import type { Metadata } from "next";
import { Noto_Serif_SC, Noto_Serif, Noto_Sans_SC } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif-sc",
  display: "swap",
});

const notoSerif = Noto_Serif({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "中国印象 / Образ Китая",
    template: "%s · 中国印象 / Образ Китая",
  },
  description:
    "中俄双语中国省份文化地图，展示各省历史、现代发展、美食、交通、城市、景点与自然。Двуязычная (китайско-русская) культурная карта провинций Китая: история, современность, кухня, транспорт, города, достопримечательности и природа.",
  keywords: [
    "中国",
    "省份",
    "文化",
    "旅游",
    "中俄双语",
    "Китай",
    "провинции",
    "культура",
    "туризм",
  ],
  openGraph: {
    title: "中国印象 / Образ Китая",
    description:
      "中俄双语中国省份文化地图。Двуязычная культурная карта провинций Китая.",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-Hans"
      className={`${notoSerifSC.variable} ${notoSerif.variable} ${notoSansSC.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
