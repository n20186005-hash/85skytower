import { facts } from './site';
import { mapSearch } from './attractions';
import { attractionReviews, reviewMap } from './attraction-reviews';

export const topicPhotos: Record<string, { source: string; width: number; height: number }> = {"kaohsiung-library": {"source": "https://www.shawnliustudio.com/kaohsiung-public-library", "width": 944, "height": 720}, "kaohsiung-exhibition-center": {"source": "https://www.klook.com/ja/destination/p50057339-kaohsiung-exhibition-center/", "width": 960, "height": 504}, "singuang-pier": {"source": "https://udn.com/news/story/6966/9139839", "width": 799, "height": 533}, "love-river-bay": {"source": "https://www.pinview.com.tw/News/1438.html", "width": 960, "height": 720}, "pier-2-art-center": {"source": "https://khh.travel/zh-tw/attractions/detail/6", "width": 960, "height": 720}};

export const topicVisits: Record<string, {
  place: string;
  address: string;
  transit: string;
  organization?: { name: string; url: string };
  hours?: string;
}> = {
  'nearby/kaohsiung-library': {
    place: '高雄市立圖書館總館',
    address: '高雄市前鎮區新光路61號',
    transit: '從三多商圈站往新光路及港灣方向步行，或從輕軌 C8 高雄展覽館站往新光路走。',
    organization: { name: '高雄市立圖書館', url: 'https://www.ksml.edu.tw/' },
    hours: '館方公告總館一般開館時段為 10:00–22:00。假日與臨時異動請查館方公告。',
  },
  'nearby/kaohsiung-exhibition-center': {
    place: '高雄展覽館',
    address: '高雄市前鎮區成功二路39號',
    transit: '搭輕軌至 C8 高雄展覽館站。入場前按展覽公告找指定展廳與入口。',
    organization: { name: '高雄展覽館股份有限公司', url: 'https://www.kecc.com.tw/' },
    hours: '展覽入場時間及費用依各主辦方公告。',
  },
  'nearby/singuang-pier': {
    place: '新光碼頭',
    address: '高雄市苓雅區成功二路與新光路一帶',
    transit: '從輕軌 C8 高雄展覽館站步行往新光路港邊，循公共步道前往碼頭。',
  },
  'nearby/love-river-bay': {
    place: '愛河灣',
    address: '高雄市愛河出海口，光榮碼頭與真愛碼頭之間',
    transit: '可從輕軌 C10 光榮碼頭站或 C11 真愛碼頭站開始散步。',
  },
  'nearby/pier-2-art-center': {
    place: '駁二藝術特區',
    address: '高雄市鹽埕區大勇路1號',
    transit: '從捷運 O2 鹽埕埔站步行往大勇路，或搭輕軌至 C12 駁二大義站、C13 駁二蓬萊站。',
    organization: { name: '高雄市政府文化局', url: 'https://pier2.khcc.gov.tw/' },
    hours: '官網列週一至週四 10:00–18:00、週五至週日及國定假日 10:00–20:00。個別展覽請查展場公告。',
  },
};
const otherDestinations: Record<string, string> = {
  'nearby-attractions': '高雄市立圖書館總館',
  'nearby/night-views': '新光碼頭',
  'photography-spots': '新光碼頭',
  food: '三多商圈 餐廳',
  'food/breakfast': '三多商圈 早餐',
  cafes: '三多商圈 咖啡廳',
  'food/dinner': '三多商圈 晚餐',
  'shopping/sanduo': '三多商圈',
  'family-dining': '三多商圈 親子餐廳',
  'mrt-sanduo': '捷運三多商圈站',
  lrt: '輕軌高雄展覽館站',
  'from-kaohsiung-station': '高雄車站',
  'from-zuoying-hsr': '高鐵左營站',
  'from-kaohsiung-airport': '高雄國際機場捷運站',
  parking: '高雄85大樓 停車場',
};
export function topicMap(slug: string) {
  const review = attractionReviews[slug.split('/').at(-1) ?? ''];
  if (review) return reviewMap(review.cid);
  const place = topicVisits[slug]?.place ?? otherDestinations[slug];
  return place ? mapSearch(`${place} 高雄市`) : facts.mapUrl;
}
