# 中国印象 / Образ Китая

中俄双语中国省份文化地图 / Двуязычная (китайско-русская) культурная карта провинций Китая

## 技术栈 / Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** with custom palette (china-red, paper, ink, gold, jade)
- **Apache ECharts** (map of China provinces, GeoJSON from DataV)
- **Framer Motion** (transitions; available as dep)
- **Real Wikimedia Commons images** with full credit metadata

## 启动项目 / Run

```bash
# 安装依赖
npm install

# 开发服务器（带遥测禁用，避免 EFS 加密目录问题）
NEXT_TELEMETRY_DISABLED=1 npm run dev

# 生产构建 + 启动
NEXT_TELEMETRY_DISABLED=1 npm run build
NEXT_TELEMETRY_DISABLED=1 npm run start
```

> ⚠️ 在 Windows + EFS 加密 AppData 的环境下，必须设置 `NEXT_TELEMETRY_DISABLED=1`，否则 Next.js 会尝试写入加密配置文件并报 EXDEV。

## 已上线省份 / Provinces with full content

- **北京 / Пекин** — `/province/beijing`
- **四川 / Сычуань** — `/province/sichuan`
- **云南 / Юньнань** — `/province/yunnan`

其余 31 个省级行政区点击后显示「内容编写中 / Контент в разработке」占位页。

## 数据结构 / Data shape

每个省份位于 [src/data/provinces/<slug>.json](src/data/provinces)，结构对齐 [src/types/province.ts](src/types/province.ts) 中的 `Province` interface。

每个 `ImageCredit` 必含 `url, altZh, altRu, imageSourceName, imageSourceUrl, author, license`。
若图片来源未完全核实，添加 `status: "needs-verification"`，UI 自动加红色标签。

## 图片处理 / Image handling

所有图片走 `https://commons.wikimedia.org/wiki/Special:FilePath/<filename>?width=N` 重定向 URL，由 Next/Image 优化器代理转 AVIF/WebP。这样：

1. URL 永久稳定，无需知道 thumb hash 子目录；
2. 流量经 Next 服务器，不会过度命中 Wikimedia；
3. 自动应用 referrer policy。

`next.config.mjs` 中已 whitelist `upload.wikimedia.org` 与 `commons.wikimedia.org`。

## 路由 / Routes

| 路径 | 说明 |
|---|---|
| `/` | 首页：交互地图（桌面）/ 省份列表（移动）+ 推荐卡 |
| `/province/[slug]` | 省份详情页（8 栏目 + 来源） |
| `/search?q=...&filter=...` | 全站双语搜索 |
| `/sources` | 所有省份的资料来源汇总 |
| `/about` | 项目简介 / Принципы источников |

## 待办 / TODO

- 校实并替换所有 `status: "needs-verification"` 标记的图片（约 20 张）。
- 补充其余 31 个省份内容。
- 接入实时交通 API（高德/百度），目前预留 `traffic.futureApiReady` 字段。
- 城市详情子路由 `/province/[slug]/[city]`。
