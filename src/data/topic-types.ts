// 36 篇繁體中文主題頁共用的型別與常數。
// 這些頁面只有繁體中文版；英文、日文翻譯不計入本次拓頁數量。
// 實體事實一律引用 src/data/site.ts，易變資訊統一標示「向官方／現場確認」。

import { facts } from './site';
import type { Locale } from '../i18n';

export type TopicGroup = 'info' | 'transport' | 'nearby' | 'food' | 'itinerary' | 'stay';

export const GROUP_ORDER: TopicGroup[] = ['info', 'transport', 'nearby', 'food', 'itinerary', 'stay'];

export const GROUP_LABELS: Record<TopicGroup, string> = {
  info: '景點資料',
  transport: '交通與出行',
  nearby: '周邊景點與體驗',
  food: '周邊吃喝購物',
  itinerary: '行程規劃',
  stay: '住宿與旅遊決策',
};

export interface TopicSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicSource {
  name: string;
  url: string;
}

// related 可填另一篇主題的 slug，或既有頁面的路徑與標題。
export type RelatedRef = string | { href: string; label: string };

export interface Topic {
  slug: string;
  group: TopicGroup;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  quickFacts: { label: string; value: string }[];
  sections: TopicSection[];
  faq: TopicFaq[];
  related: RelatedRef[];
  sources: TopicSource[];
}

export const SOURCES = {
  tourism: {
    name: '交通部觀光署｜高雄85大樓',
    url: facts.govtTourismUrl,
  },
  tourismEn: {
    name: '交通部觀光署（英文）｜Kaohsiung 85 Building',
    url: 'https://eng.taiwan.net.tw/m1.aspx?id=5355&sNo=0002121',
  },
  khhTravel: {
    name: '高雄旅遊網',
    url: 'https://khh.travel/',
  },
  mrt: {
    name: '高雄捷運｜R8 三多商圈站',
    url: 'https://www.krtc.com.tw/Guide/station_info?n=R8',
  },
  lrt: {
    name: '高雄輕軌｜C8 高雄展覽館站',
    url: 'https://www.krtc.com.tw/KLRT/station_info?n=C8',
  },
  ctbuh: {
    name: 'CTBUH / Skyscraper Center｜85 Sky Tower',
    url: 'https://www.skyscrapercenter.com/building/tuntex-sky-tower/338',
  },
  maps: {
    name: 'Google 地圖｜高雄85大樓',
    url: facts.mapUrl,
  },
  directions: {
    name: 'Google 地圖｜路線規劃（目的地：高雄85大樓）',
    url: 'https://www.google.com/maps/dir/?api=1&destination=22.611047,120.30037&hl=zh-TW',
  },
  lodging: {
    name: '高雄市政府觀光局｜旅宿與名冊查詢入口',
    url: 'https://admin.khh.travel/',
  },
} as const;

// 現況：以 2026-10-30 手動核對的觀光署公告為準，整理日期另標，不混為「即時」。
export const STATUS_NOTE =
  '參觀現況：交通部觀光署目前公告，高雄85大樓 37 至 85 樓因整修暫不開放。可規劃周邊街景與港灣散步；觀景台重新開放日期，請以主管單位後續公告為準。';

export const VERIFIED_NOTE =
  '現況核對：2026 年 10 月 30 日（交通部觀光署景點頁） · 本頁整理：2026 年 11 月 9 日';

// 首頁「現況先知道」區塊共用的醒目提示（三語）。
export const STATUS_NOTICE: Record<Locale, string> = {
  zh: STATUS_NOTE,
  en: 'Current status: the Tourism Administration lists floors 37–85 of the 85 Sky Tower as temporarily closed for renovation. Surrounding streets and the harbor walk can still be planned; check official announcements for any reopening date.',
  ja: '現在の状況：交通部観光署は高雄85大樓の37–85階を改修のため一時非公開としています。周辺の街並みと港湾散歩は計画できます。展望台の再開日は主管機関の今後の発表をご確認ください。',
};

export const TOPIC_UI = {
  homeLabel: '高雄85大樓旅遊指南',
  guideHub: '主題指南',
  breadcrumbHome: '首頁',
  quickFactsTitle: '先看重點',
  faqTitle: '常見問題',
  relatedTitle: '相關主題',
  sourcesTitle: '資料來源與查核範圍',
  statusTitle: '參觀現況',
  backHome: '返回高雄85大樓旅遊指南首頁',
  mapCta: 'Google 地圖導航 ↗',
  existingFloors: { href: '/floors/', label: '樓層導覽' },
  existingTransport: { href: '/transport/', label: '交通與停車' },
} as const;
