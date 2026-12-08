import type { Locale } from '../i18n';

type Guide = { intro: string; steps: string[]; source: string };
const cijinSource = 'https://khh.travel/zh-tw/travel/tour/40/';
const parkSource = 'https://www.krtc.com.tw/Guide/station_info?n=R9';

export const arrivalHeading: Record<Locale, string> = {
  zh: '從哪裡下車、怎麼走', en: 'Where to arrive and how to walk', ja: '到着口と散策ルート',
};
export const arrivalSource: Record<Locale, string> = {
  zh: '官方交通與景點資訊', en: 'Official visitor and transit information', ja: '公式の観光・交通案内',
};

export const arrivalGuides: Record<string, Record<Locale, Guide>> = {
  'cijin-old-street': {
    zh: { intro: '從鼓山搭往旗津的渡輪，在旗津輪渡站下船。廟前路就在出口前方，逛老街建議留 30–45 分鐘，用餐另計。', steps: ['從渡輪站沿廟前路走，先到旗津天后宮廟埕。','沿原街道繼續逛往海邊，回程可順路吃小吃。','想上高雄燈塔，可回到靠廟端，循旗後山與燈塔指標轉往旗下巷。'], source: cijinSource },
    en: { intro: 'Take the ferry from Gushan to Cijin Ferry Terminal. Miaoqian Road begins outside the terminal. Allow 30–45 minutes to explore Old Street, plus time for a meal.', steps: ['Walk along Miaoqian Road to the forecourt of Cijin Tianhou Temple.','Continue along Old Street toward the beach and pick up a snack on the way back.','For Kaohsiung Lighthouse, return toward the temple end of the street and follow the signs for Qihou Hill and the lighthouse.'], source: cijinSource },
    ja: { intro: '鼓山から旗津行きのフェリーに乗り、旗津フェリー乗り場で下船します。出口の正面が廟前路です。老街の散策は30〜45分を目安に、食事の時間は別に取ります。', steps: ['廟前路を進み、旗津天后宮の前庭へ。','老街を海側へ歩き、帰り道に軽食を楽しめます。','高雄灯台へ行く場合は廟の近くまで戻り、旗後山と灯台の案内に従います。'], source: cijinSource },
  },
  'cijin-tianhou-temple': {
    zh: { intro: '從鼓山搭船到旗津輪渡站，出站沿廟前路步行至 93 號。旗津天后宮建議停留 15–25 分鐘。', steps: ['先從廟埕看屋頂與廟門，再由正面入口進入。','香客較多時在廟埕停留，讓出參拜動線。','出廟後可沿廟前路往海邊逛老街，或循旗後山指標接高雄燈塔。'], source: cijinSource },
    en: { intro: 'Take the ferry from Gushan to Cijin, then follow Miaoqian Road from the terminal to No. 93. Allow 15–25 minutes at Tianhou Temple.', steps: ['Start in the forecourt to see the roof and gate, then use the main entrance.','When worshippers are gathering, pause in the forecourt and keep access clear.','Continue down Old Street toward the beach, or follow the Qihou Hill signs toward Kaohsiung Lighthouse.'], source: cijinSource },
    ja: { intro: '鼓山からフェリーで旗津へ渡り、乗り場から廟前路93号まで歩きます。天后宮の滞在は15〜25分が目安です。', steps: ['前庭から屋根と門を眺め、正面から入ります。','参拝者が多い時は通路を空け、前庭で見学します。','見学後は老街を海側へ歩くか、旗後山の案内をたどって高雄灯台へ。'], source: cijinSource },
  },
  'kaohsiung-lighthouse': {
    zh: { intro: '從鼓山搭船到旗津輪渡站。沿廟前路走到旗津天后宮一帶，再循旗後山與高雄燈塔標示往旗下巷 34 號。山頂建議停留 25–40 分鐘，上下坡時間另計。', steps: ['從輪渡站先經老街與天后宮，再接上山步道。','單程上坡可先抓約 20–30 分鐘；遇雨或地面濕滑，把坡道時間拉長。','在燈塔園區看港口與天際線後，沿原路下山回輪渡站。時間不夠時，保留老街與天后宮。'], source: cijinSource },
    en: { intro: 'Take the Gushan ferry to Cijin Terminal. Walk along Miaoqian Road toward Tianhou Temple, then follow signs for Qihou Hill and Kaohsiung Lighthouse at No. 34, Qixia Lane. Allow 25–40 minutes at the top, plus the climb and descent.', steps: ['Pass Old Street and Tianhou Temple before joining the uphill path.','Budget roughly 20–30 minutes for the climb, with more time if the path is wet.','After seeing the harbor and skyline from the lighthouse grounds, retrace your steps to the ferry. On a short visit, keep Old Street and Tianhou Temple.'], source: cijinSource },
    ja: { intro: '鼓山からフェリーで旗津へ。廟前路を天后宮方面に歩き、旗後山と高雄灯台の標識をたどって旗下巷34号へ向かいます。山頂の滞在は25〜40分を目安に、上り下りの時間は別に取ります。', steps: ['老街と天后宮を経由して、旗後山の上り道に入ります。','上りは約20〜30分を目安に、路面が濡れている日は余裕を持ちます。','灯台から港と街並みを眺めたら、来た道を戻ってフェリー乗り場へ。時間が短い場合は老街と天后宮に絞れます。'], source: cijinSource },
  },
  'central-park': {
    zh: { intro: '搭紅線到 R9 中央公園站，從 1 號出口進公園；該出口設有電梯。散步建議留 30–45 分鐘。', steps: ['從 1 號出口先沿樹蔭往園內水岸走。','沿湖景步道走到草地一帶，再回望南側高樓。','想接城市光廊，可走回五福路側；要逛新堀江，跟著 R9 的 2 號出口方向走。'], source: parkSource },
    en: { intro: 'Take the Red Line to R9 Central Park and use Exit 1, which has a lift. Allow 30–45 minutes for a park walk.', steps: ['From Exit 1, follow the shaded path toward the water.','Continue along the lakeside path to the lawns and look south toward the skyline.','Return toward Wufu Road for Urban Spotlight, or follow the direction of R9 Exit 2 for Shinkuchan.'], source: 'https://www.krtc.com.tw/eng/Guide/station_info?n=R9' },
    ja: { intro: 'レッドラインのR9中央公園駅で下車し、エレベーターのある1番出口から公園へ。散策は30〜45分が目安です。', steps: ['1番出口から木陰の道を水辺へ進みます。','池沿いの道を芝生広場まで歩き、南側の街並みを眺めます。','城市光廊へは五福路側へ戻り、新堀江へ向かう場合はR9の2番出口方面を目指します。'], source: 'https://www.krtc.com.tw/jp/Guide/station_info?n=R9' },
  },
};

export const harborEntry: Record<Locale, string> = {
  zh: '高雄港灣半日遊｜輕軌 C8 到 C12',
  en: 'Kaohsiung harbor half-day itinerary · Light rail C8 to C12',
  ja: '高雄港の半日コース｜ライトレールC8からC12へ',
};
