import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { harborAlternate, harborPath, stops } from './src/data/harbor';
import { locales } from './src/i18n';
import { attractionAlternates } from './src/data/attractions';
import { TOPIC_PATHS } from './src/data/topics';

// 網域唯一設定處：確定正式網域後，只需在此填入完整 https URL（例如 https://your-domain.tw）。
// 留空時仍可正常建置；canonical / OG URL 會優雅省略，sitemap 亦不啟用。
const SITE_URL = 'https://85skytower.org';

// 36 篇主題頁只有繁體中文版（/slug/），不存在 /en/slug/ 或 /ja/slug/。
// sitemap 的 i18n 會自動為每頁補 en / ja 交替連結，這裡在 serialize 階段把主題頁
// 的交替連結收斂成 zh-Hant + x-default，避免指向不存在的英 / 日版產生死鏈。
const TOPIC_PATH_SET = new Set(TOPIC_PATHS);

export default defineConfig({
  site: SITE_URL || undefined,
  integrations: SITE_URL
    ? [
        sitemap({
          filter: (page) => !/\/404(?:\/|$)/.test(new URL(page).pathname),
          i18n: {
            defaultLocale: 'zh',
            locales: {
              zh: 'zh-Hant',
              en: 'en',
              ja: 'ja',
            },
          },
          serialize: (item) => {
            const path = new URL(item.url).pathname;
            const harborStop = stops.find((stop) => stop.legacy && locales.some((locale) => harborPath(locale, stop) === path));
            if (harborStop || locales.some((locale) => harborPath(locale) === path)) {
              return { ...item, links: harborAlternate(SITE_URL, harborStop).map(({ hreflang, href }) => ({ lang: hreflang, url: href })) };
            }
            const attraction = path.match(/^\/(?:(?:en|ja)\/)?attractions\/(?:(?<slug>[^/]+)\/)?$/);
            if (attraction) {
              return {
                ...item,
                links: attractionAlternates(SITE_URL, attraction.groups?.slug)
                  .map(({ hreflang, href }) => ({ lang: hreflang, url: href })),
              };
            }
            if (TOPIC_PATH_SET.has(path)) {
              return {
                ...item,
                links: [
                  { lang: 'zh-Hant', url: item.url },
                  { lang: 'x-default', url: item.url },
                ],
              };
            }
            return item;
          },
        }),
      ]
    : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
