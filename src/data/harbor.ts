import { locales, hreflangCode, type Locale } from '../i18n';

export const stops = [
  { slug: 'singuang-pier', station: 'C8', time: '20–30', legacy: true },
  { slug: 'glory-pier', station: 'C10', time: '20–30', legacy: false },
  { slug: 'love-pier', station: 'C11', time: '15–20', legacy: false },
  { slug: 'pier-2-art-center', station: 'C12', time: '60–90', legacy: true },
] as const;
export type HarborStop = typeof stops[number];

export function harborPath(locale: Locale, stop?: HarborStop) {
  const prefix = locale === 'zh' ? '' : '/' + locale;
  if (!stop) return prefix + '/itineraries/harbor-half-day/';
  return prefix + '/' + (stop.legacy ? 'nearby' : 'attractions') + '/' + stop.slug + '/';
}

export function harborAlternate(site: string, stop?: HarborStop) {
  const href = (locale: Locale) => new URL(harborPath(locale, stop), site).href;
  return [
    ...locales.map((locale) => ({ hreflang: hreflangCode[locale], href: href(locale) })),
    { hreflang: 'x-default', href: href('zh') },
  ];
}

export const harbor = {
  "zh": {
    "title": "高雄港灣半日遊｜輕軌 C8 到 C12、新光碼頭到駁二",
    "intro": "從輕軌 C8 高雄展覽館站附近的新光碼頭出發，沿港灣走到駁二大義區，全程預留約 3–4 小時。若打算看室內展覽，從最後入場時間倒推出發時間。",
    "back": "查看高雄港灣半日路線",
    "sections": [
      "各站建議停留時間",
      "步行與輕軌取捨",
      "只有兩小時怎麼排"
    ],
    "unit": "分鐘",
    "names": [
      "新光碼頭",
      "光榮碼頭",
      "真愛碼頭",
      "駁二藝術特區"
    ],
    "details": [
      "從 C8 沿公共通道往新光路港邊，在親水步道回望85大樓與展覽館。",
      "從 C10 步行至水岸，隔著港灣看高雄流行音樂中心，可在此休息再跨愛河口。",
      "從 C11 到愛河口靠駁二一側的步道，看帆形構造與港景，再往大義倉庫群。",
      "從 C12 旁的大義倉庫群開始，先選一場展覽或一組倉庫。時間充足再往大勇或蓬萊，室內展覽請查票價及最後入場時間。"
    ],
    "legs": [
      "新光碼頭 → 光榮碼頭：步行約 25–35 分鐘，沿公共水岸看港旅運中心。天熱、下雨或想多留時間看展，可從 C8 往 C9 方向搭到 C10。",
      "光榮碼頭 → 真愛碼頭：步行約 10–15 分鐘，走河口步道與開放的步行橋。遇活動改道或想少走路，可搭 C10 → C11。",
      "真愛碼頭 → 駁二：沿水岸走到大義倉庫群約 10–15 分鐘，或搭 C11 → C12。逛到蓬萊區則可從 C13 回程。"
    ],
    "note": "步行時間為規劃估算，請另留等車、過街及改道時間。",
    "short": "保留新光碼頭及駁二。新光碼頭停 15–20 分鐘，再搭 C8 → C12，留約 60 分鐘逛大義倉庫群。",
    "sources": [
      "高雄輕軌車站資訊",
      "駁二展覽與開放資訊",
      "照片來源"
    ]
  },
  "en": {
    "title": "Kaohsiung Harbor Half-Day Itinerary: Light Rail C8 to C12",
    "intro": "Start at Singuang Pier near C8 Kaohsiung Exhibition Center and follow the waterfront to Pier-2’s Dayi warehouses. Allow 3–4 hours. If you plan to see an indoor exhibition, work backward from last admission.",
    "back": "See the Kaohsiung harbor half-day route",
    "sections": [
      "Time at each stop",
      "When to walk or take the light rail",
      "If you only have two hours"
    ],
    "unit": "min",
    "names": [
      "Singuang Pier",
      "Glory Pier",
      "Love Pier",
      "Pier-2 Art Center"
    ],
    "details": [
      "From C8, follow the public paths to the harbor end of Singuang Road. Look back at 85 Sky Tower and the Exhibition Center from the waterfront.",
      "Walk from C10 to the waterfront for views of Kaohsiung Music Center. Pause here before crossing the mouth of the Love River.",
      "From C11, head for the harbor path on the Pier-2 side of the river mouth. Look for the sail-shaped structures, then continue to Dayi.",
      "Start at the Dayi warehouses beside C12. Choose one exhibition or cluster first, then continue to Dayong or Penglai if time allows. Check each exhibition’s admission and last entry."
    ],
    "legs": [
      "Singuang Pier → Glory Pier: allow 25–35 minutes to walk past the cruise terminal. In heat or rain, or to save time for galleries, ride from C8 toward C9 and get off at C10.",
      "Glory Pier → Love Pier: allow 10–15 minutes for the riverside path and open pedestrian crossing. During event restrictions, or to walk less, ride from C10 to C11.",
      "Love Pier → Pier-2: allow 10–15 minutes along the waterfront to Dayi, or ride from C11 to C12. If you finish at Penglai, leave from C13."
    ],
    "note": "Walking times are estimates. Allow extra time for trains, crossings and detours.",
    "short": "Keep Singuang Pier and Pier-2. Spend 15–20 minutes at Singuang, ride directly from C8 to C12, and allow about an hour for the Dayi warehouses.",
    "sources": [
      "Kaohsiung Light Rail station guide",
      "Pier-2 exhibitions and opening information",
      "Photo source"
    ]
  },
  "ja": {
    "title": "高雄港の半日コース｜ライトレールC8からC12・新光碼頭から駁二へ",
    "intro": "C8高雄展覧館駅近くの新光碼頭から、港沿いに駁二の大義倉庫群へ。約3〜4時間が目安です。屋内展示を見る場合は、最終入場時刻から逆算して出発します。",
    "back": "高雄港の半日コースを見る",
    "sections": [
      "各スポットの滞在時間",
      "徒歩とライトレールの使い分け",
      "2時間しかない場合"
    ],
    "unit": "分",
    "names": [
      "新光碼頭",
      "光栄碼頭",
      "真愛碼頭",
      "駁二芸術特区"
    ],
    "details": [
      "C8から新光路の港側へ。水辺の遊歩道から高雄85大樓と展覧館を眺めます。",
      "C10から水辺に出て、高雄流行音楽センターを眺めます。愛河河口を渡る前の休憩にも向いています。",
      "C11から愛河河口の駁二側へ。帆の形をした構造物を見て、大義倉庫群へ進みます。",
      "C12近くの大義倉庫群から見学します。まず展示か倉庫群を一つ選び、時間があれば大勇・蓬萊へ。料金と最終入場は各展示の案内をご覧ください。"
    ],
    "legs": [
      "新光碼頭から光栄碼頭：徒歩約25〜35分。クルーズターミナルを眺めながら歩けます。暑い日や雨の日、展示に時間を取りたい場合は、C8からC9方面に乗ってC10で降ります。",
      "光栄碼頭から真愛碼頭：徒歩約10〜15分。河口の遊歩道と通行可能な橋を使います。イベントで通行が制限される場合や歩く距離を減らす場合は、C10からC11へ。",
      "真愛碼頭から駁二：水辺を歩いて大義倉庫群まで約10〜15分。またはC11からC12まで乗車します。蓬萊まで回った場合はC13から帰れます。"
    ],
    "note": "徒歩時間は目安です。列車待ちや横断、迂回に余裕を持ってください。",
    "short": "新光碼頭と駁二に絞ります。新光碼頭で15〜20分過ごし、C8からC12へ。大義倉庫群に約60分を取ります。",
    "sources": [
      "高雄ライトレールの駅情報",
      "駁二の展示・開館案内",
      "写真提供元"
    ]
  }
};
