// Maps the Chinese province name (as appearing in DataV / standard GeoJSON
// `properties.name`) to the canonical slug used in URLs and JSON file names.
// Slug uses pinyin without diacritics; multi-word names use no separator
// (e.g. "neimenggu") to keep filenames flat. Update everywhere if you change.

export const provinceSlugMap: Record<string, string> = {
  // 直辖市
  北京市: "beijing",
  天津市: "tianjin",
  上海市: "shanghai",
  重庆市: "chongqing",
  // 省
  河北省: "hebei",
  山西省: "shanxi",
  辽宁省: "liaoning",
  吉林省: "jilin",
  黑龙江省: "heilongjiang",
  江苏省: "jiangsu",
  浙江省: "zhejiang",
  安徽省: "anhui",
  福建省: "fujian",
  江西省: "jiangxi",
  山东省: "shandong",
  河南省: "henan",
  湖北省: "hubei",
  湖南省: "hunan",
  广东省: "guangdong",
  海南省: "hainan",
  四川省: "sichuan",
  贵州省: "guizhou",
  云南省: "yunnan",
  陕西省: "shaanxi",
  甘肃省: "gansu",
  青海省: "qinghai",
  台湾省: "taiwan",
  // 自治区
  内蒙古自治区: "neimenggu",
  广西壮族自治区: "guangxi",
  西藏自治区: "xizang",
  宁夏回族自治区: "ningxia",
  新疆维吾尔自治区: "xinjiang",
  // 特别行政区
  香港特别行政区: "xianggang",
  澳门特别行政区: "aomen",
};

export const slugToProvinceZh: Record<string, string> = Object.fromEntries(
  Object.entries(provinceSlugMap).map(([zh, slug]) => [slug, zh]),
);
