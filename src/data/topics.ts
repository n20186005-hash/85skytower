// 36 篇繁體中文長尾主題頁的註冊表與共用助手。
// 新增主題：在 topics.info.ts / topics.nearby.ts / topics.plans.ts 任一陣列加一筆 Topic，
// catch-all 路由、首頁主題集群與 sitemap 會自動收錄，不需要改路由檔。

import type { RelatedRef, Topic, TopicGroup } from './topic-types';
import { INFO_TOPICS } from './topics.info';
import { NEARBY_TOPICS } from './topics.nearby';
import { PLAN_TOPICS } from './topics.plans';

export * from './topic-types';

export const TOPICS: Topic[] = [...INFO_TOPICS, ...NEARBY_TOPICS, ...PLAN_TOPICS];

export function topicPath(topic: Topic | string): string {
  const slug = typeof topic === 'string' ? topic : topic.slug;
  return `/${slug}/`;
}

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((topic) => topic.slug === slug);
}

export const TOPIC_PATHS: string[] = TOPICS.map((topic) => topicPath(topic));

export function topicsByGroup(group: TopicGroup): Topic[] {
  return TOPICS.filter((topic) => topic.group === group);
}

// 內鏈卡片的短標題：取 TDK 主標題的前半段，與既有子頁做法一致。
export function shortTitle(topic: Topic): string {
  return topic.title.split(/[｜|]/)[0];
}

export function resolveRelated(ref: RelatedRef): { href: string; label: string } | null {
  if (typeof ref !== 'string') return { href: ref.href, label: ref.label };
  const linked = getTopic(ref);
  return linked ? { href: topicPath(linked), label: shortTitle(linked) } : null;
}

// 麵包屑中繼層沒有獨立頁面，統一指向首頁的主題指南錨點。
export const GUIDE_ANCHOR = '/#guides';
