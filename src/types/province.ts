// Core data types for the China-Impression bilingual province dataset.
// Every interface here maps directly onto fields in /src/data/provinces/*.json.

export type SourceStatus = "verified" | "needs-verification";

export interface Bilingual {
  zh: string;
  ru: string;
}

export interface ImageCredit {
  url: string; // upload.wikimedia.org thumb URL or Special:FilePath URL
  altZh: string;
  altRu: string;
  imageSourceName: string; // e.g. "Wikimedia Commons"
  imageSourceUrl: string; // file page URL on commons.wikimedia.org
  author: string;
  license: string; // e.g. "CC BY-SA 4.0", "Public Domain"
  originalPageUrl?: string;
  status?: SourceStatus;
}

export type HeroImage = ImageCredit;

export interface SourceEntry {
  id: string; // referenced by sourceIds[]
  titleZh: string;
  titleRu: string;
  url: string;
  publisher?: string;
  accessedDate?: string; // ISO YYYY-MM-DD
  status: SourceStatus;
}

export interface TimelineEntry {
  year: string; // free-form to allow "前221" / "公元前11世纪"
  yearLabelZh?: string;
  yearLabelRu?: string;
  titleZh: string;
  titleRu: string;
  descZh: string;
  descRu: string;
  sourceIds: string[];
}

export type ModernCategory = "tech" | "economy" | "infrastructure" | "culture";

export interface ModernDevItem {
  titleZh: string;
  titleRu: string;
  descZh: string;
  descRu: string;
  category: ModernCategory;
  sourceIds: string[];
}

export interface FoodItem {
  nameZh: string;
  nameRu: string;
  descZh: string;
  descRu: string;
  image: ImageCredit;
  tags?: string[];
  sourceIds: string[];
}

export interface TransportNode {
  nameZh: string;
  nameRu: string;
  codeIATA?: string;
  codeICAO?: string;
  noteZh?: string;
  noteRu?: string;
}

export interface UrbanTransitMode {
  nameZh: string;
  nameRu: string;
  descZh: string;
  descRu: string;
}

export interface TravelTip {
  tipZh: string;
  tipRu: string;
}

export interface Transport {
  introZh: string;
  introRu: string;
  airports: TransportNode[];
  railwayStations: TransportNode[];
  urbanTransport: UrbanTransitMode[];
  travelTips: TravelTip[];
  futureApiReady?: boolean;
  possibleApis?: string[];
}

export interface City {
  nameZh: string;
  nameRu: string;
  pinyin?: string;
  population?: number;
  descZh: string;
  descRu: string;
  isCapital?: boolean;
  sourceIds: string[];
}

export type AttractionCategory =
  | "historical"
  | "cultural"
  | "religious"
  | "modern"
  | "scenic";

export interface Attraction {
  nameZh: string;
  nameRu: string;
  descZh: string;
  descRu: string;
  image: ImageCredit;
  category: AttractionCategory;
  unesco?: boolean;
  locationZh?: string;
  locationRu?: string;
  sourceIds: string[];
}

export type NatureType =
  | "mountain"
  | "river"
  | "lake"
  | "reserve"
  | "climate"
  | "other";

export interface NatureItem {
  nameZh: string;
  nameRu: string;
  descZh: string;
  descRu: string;
  image: ImageCredit;
  type: NatureType;
  sourceIds: string[];
}

export interface BasicInfo {
  administrativeLevelZh: string;
  administrativeLevelRu: string;
  area: { km2: number; noteZh?: string; noteRu?: string };
  population: { count: number; year: number; sourceIds: string[] };
  capitalZh?: string;
  capitalRu?: string;
  gdp?: { valueRMB: number; year: number; sourceIds: string[] };
  sourceIds: string[];
}

export interface Province {
  slug: string;
  nameZh: string;
  nameRu: string;
  regionZh: string;
  regionRu: string;
  heroImage: HeroImage;
  summary: Bilingual;
  basicInfo: BasicInfo;
  history: {
    introZh: string;
    introRu: string;
    timeline: TimelineEntry[];
  };
  modernDevelopment: {
    introZh: string;
    introRu: string;
    items: ModernDevItem[];
  };
  food: FoodItem[];
  transport: Transport;
  cities: City[];
  attractions: Attraction[];
  nature: NatureItem[];
  sources: SourceEntry[];
}
