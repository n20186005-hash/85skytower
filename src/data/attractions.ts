import records from './attraction-records.json';
import { hreflangCode, locales, type Locale } from '../i18n';

import more from './more-attractions.json';
export const attractions = [...records, ...more];
export type Attraction = (typeof attractions)[number];

export const attractionPath = (locale: Locale, slug?: string) =>
  `${locale === 'zh' ? '' : '/' + locale}/attractions/${slug ? slug + '/' : ''}`;

export function attractionAlternates(site: string, slug?: string) {
  const href = (locale: Locale) => new URL(attractionPath(locale, slug), site).href;
  return [
    ...locales.map((locale) => ({ hreflang: hreflangCode[locale], href: href(locale) })),
    { hreflang: 'x-default', href: href('zh') },
  ];
}

export const mapSearch = (name: string) =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name);

export function nearbyAttractions(place: Attraction) {
  const distance = (other: Attraction) => {
    const crossesHarbor = (other.district === '旗津區') !== (place.district === '旗津區');
    return Math.hypot(other.lat - place.lat, (other.lon - place.lon) * 0.925) + (crossesHarbor ? 1 : 0);
  };
  return attractions.filter((other) => other.slug !== place.slug)
    .sort((a, b) => distance(a) - distance(b)).slice(0, 3);
}

const culturalInstitution = {
  name: { zh: '高雄市專業文化機構', en: 'Kaohsiung Cultural Institutions', ja: '高雄市専門文化機構' },
  url: 'https://outlaw.kcg.gov.tw/LawContent.aspx?id=GL001195',
};
export const attractionManagers: Record<string, typeof culturalInstitution> = {
  'hamasen-railway': { name:{zh:'高雄市立歷史博物館',en:'Kaohsiung Museum of History',ja:'高雄市立歴史博物館'}, url:'https://khm.org.tw/' },
  'music-center': { name:{zh:'高雄流行音樂中心',en:'Kaohsiung Music Center',ja:'高雄流行音楽センター'}, url:'https://kpmc.com.tw/' },
  'national-stadium': { name:{zh:'高雄市政府運動發展局國家體育場管理處',en:'National Stadium Management Office, Kaohsiung Sports Development Bureau',ja:'高雄市政府運動発展局国家体育場管理処'}, url:'https://www.kcg.gov.tw/' },
  'chengcing-lake': { name:{zh:'台灣自來水公司第七區管理處',en:'Taiwan Water Corporation, Seventh Branch',ja:'台湾自来水公司第七区管理処'}, url:'https://www.water.gov.tw/' },
  'meinong-hakka': {name:{zh:'高雄市政府客家事務委員會',en:'Kaohsiung Hakka Affairs Commission',ja:'高雄市政府客家事務委員会'},url:'https://chakcg.kcg.gov.tw/'},
  'qiaotou-sugar': {name:{zh:'台灣糖業公司',en:'Taiwan Sugar Corporation',ja:'台湾糖業公司'},url:'https://www.taisugar.com.tw/'},
  'museum-of-history': culturalInstitution,
  'film-archive': culturalInstitution,
  'fine-arts-museum': culturalInstitution,
  'kaohsiung-lighthouse': {
    name: { zh: '交通部航港局', en: 'Maritime and Port Bureau', ja: '交通部航港局' },
    url: 'https://www.motcmpb.gov.tw/',
  },
  weiwuying: {
    name: { zh: '國家表演藝術中心', en: 'National Performing Arts Center', ja: '国家表演芸術センター' },
    url: 'https://www.npac-weiwuying.org/',
  },
  'dome-of-light': {
    name: { zh: '高雄捷運公司', en: 'Kaohsiung Rapid Transit Corporation', ja: '高雄捷運公司' },
    url: 'https://www.krtc.com.tw/Guide/station_info?n=O5',
  },
};

export const attractionVisitInfo: Record<string, {
  url: string;
  summary: Record<Locale, string>;
}> = {
  'great-harbor-bridge': {
    url:'https://khh.travel/zh-tw/attractions/detail/1147/',
    summary:{
      zh:'免費步行，騎自行車須下車牽行。旋轉秀每日 15:00，週五至週日加開 19:00。想看開合可提前約 10 分鐘到岸邊，另留等候恢復通行的時間。',
      en:'Free to cross on foot. Walk your bicycle across. The bridge rotates daily at 15:00 and again at 19:00 Friday to Sunday. Arrive on shore about ten minutes early and allow extra time for the deck to reopen.',
      ja:'徒歩無料。自転車は押して渡ります。旋回は毎日15時、金〜日曜は19時にもあります。約10分前に岸へ着き、通行再開までの時間も見込みます。'
    }
  },
  kw2:{
    url:'https://www.kw2.com.tw/',
    summary:{
      zh:'商場入內免票。週日至週四 10:00–21:00，週五、週六、國定假日及假日前夕 10:00–22:00。晚餐另看各店最後點餐時間。',
      en:'Free entry. Open Sunday to Thursday 10:00–21:00, Friday, Saturday, public holidays and holiday eves 10:00–22:00. Restaurant kitchens may take last orders earlier.',
      ja:'入場無料。日〜木曜は10:00〜21:00、金・土曜と祝日・祝前日は10:00〜22:00です。飲食店はラストオーダーも確認します。'
    }
  },
  'shoushan-zoo':{
    url:'https://zoo.kcg.gov.tw/zh-tw/tour-information/',
    summary:{
      zh:'週二至週日 09:00–17:00，16:30 截止入園。週一及農曆除夕休園，週一逢國定假日開園。全票新臺幣 40 元。',
      en:'Tuesday to Sunday 09:00–17:00, last entry 16:30. Closed on Mondays except public holidays, and on Lunar New Year’s Eve. Standard admission NT$40.',
      ja:'火〜日曜09:00〜17:00、最終入園16:30。月曜は祝日を除き休園、旧暦の大晦日も休園です。一般券は40台湾ドルです。'
    }
  },
  'cijin-shell-museum': {
    url: 'https://khh.travel/zh-tw/attractions/detail/230/',
    summary: {
      zh: '旗津貝殼館位在旗津三路887號2樓，免費入場。開館時段及臨時休館請看高雄旅遊網。',
      en: 'Admission is free. The museum is on the second floor at No. 887, Cijin 3rd Road. Check Kaohsiung Travel for hours and closures.',
      ja: '入館無料です。旗津三路887号の2階にあります。開館時間や臨時休館は高雄旅遊網をご覧ください。',
    },
  },
  'fine-arts-museum': {
    url: 'https://www.kmfa.gov.tw/Visit/VisitorInfo',
    summary: {
      zh: '週二至週日 09:30–17:30，週一及除夕休館。展覽入口靠美術東二路，票價請查館方參觀資訊。',
      en: 'Open Tuesday through Sunday, 09:30–17:30, and closed Monday and Lunar New Year’s Eve. The exhibition entrance is near Meishu E. 2nd Road. Check the museum for admission prices.',
      ja: '火曜〜日曜 09:30〜17:30。月曜と旧暦の大晦日は休館です。展示入口は美術東二路側にあります。料金は館の案内をご覧ください。',
    },
  },
  'museum-of-history': {
    url: 'https://www.khm.org.tw/',
    summary: {
      zh: '到中正四路272號參觀舊市政府館舍。出發前可在館方官網查看當期展覽、入場辦法和異動公告。',
      en: 'The former city hall is at No. 272, Zhongzheng 4th Road. Check the museum website for current exhibitions, admission and changes to hours.',
      ja: '旧市庁舎の館は中正四路272号です。開催中の展示、入館方法、開館時間の変更は公式サイトをご覧ください。',
    },
  },
  'kaohsiung-lighthouse': {
    url: 'https://www.motcmpb.gov.tw/',
    summary: {
      zh: '航港局開放燈塔園區參觀。需要無障礙入口及車位協助時，可提前三天致電 07-5715021 預約。',
      en: 'The Maritime and Port Bureau opens the lighthouse grounds to visitors. For help with accessible parking and entry, call 07-5715021 three days ahead.',
      ja: '交通部航港局が灯台敷地を公開しています。バリアフリーの入口や駐車の案内が必要な場合は、3日前までに07-5715021へお電話ください。',
    },
  },
  'film-archive': {
    url: 'https://kfa.kcg.gov.tw/tw/guide',
    summary: {
      zh: '先查高雄市電影館的當月放映節目。各場的開演時間與票券規定請看節目頁。',
      en: 'Check the Kaohsiung Film Archive’s monthly program. The listing for each screening gives the start time and ticket details.',
      ja: '高雄市映画館の月間上映プログラムをご覧ください。上映時刻とチケットの詳細は各作品の案内に掲載されます。',
    },
  },
  weiwuying: {
    url: 'https://www.npac-weiwuying.org/',
    summary: {
      zh: '在榕樹廣場看建築外觀。演出時段、觀眾入場時間與票價請查衛武營節目頁。',
      en: 'See the building from Banyan Plaza. Check the Weiwuying program for performance times, doors and ticket prices.',
      ja: 'ガジュマル広場から建物の外観を眺められます。公演時刻、開場時間、料金は衛武営の公演案内をご覧ください。',
    },
  },
};
