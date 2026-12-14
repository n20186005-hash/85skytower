import type { Locale } from '../i18n';
import type { Attraction } from './attractions';
import { noteBySlug } from './outings';

export type Question = {q:string; a:string};
export function checkFaq(items: Question[]) {
  if (items.length !== 12 || new Set(items.map(i=>i.q)).size !== 12 ||
      new Set(items.map(i=>i.a)).size !== 12 || items.some(i=>!i.q.trim() || !i.a.trim())) {
    throw new Error('Expected 12 distinct questions and answers');
  }
  return items;
}

const tr = (zh:string, en:string, ja:string) => ({zh,en,ja});
const profiles = [
  {
    slugs:'cijin-old-street shinkuchan nanhua-market liuhe-night-market ruifeng-night-market qishan-old-street',
    family:tr('先在街口選一個有店名的集合點。讓孩子挑一樣想吃或想看的東西，沿同一側走，回程再逛另一側。','Pick a named shop at the entrance as a meeting point. Let children choose one snack or sight, then explore one side at a time.','入口の店名を集合の目印にします。子どもと食べたい物や見たい物を一つ決め、片側ずつ歩きます。'),
    weather:tr('雨天先找有座位的店，再逛附近幾攤。騎樓和攤棚之間會有空隙，別把整條街當成有遮雨的走廊。','On rainy days find a seat indoors first and explore the stalls around it. Gaps between awnings leave parts of the street exposed.','雨の日は先に座れる店を探し、その周辺の屋台を巡ります。軒やテントが途切れる場所もあります。'),
    plan:tr('先繞一圈看價目與份量，再回頭排隊。多人分食先問有沒有內用座位，另準備零錢。','Compare prices and portions before joining a queue. Check seating if sharing dishes and carry small change.','一周して値段と量を見比べてから列に並びます。分けて食べるなら席を確認し、小銭も用意します。')
  },
  {
    slugs:'rosary-cathedral sanfong-temple cijin-tianhou-temple dragon-tiger-pagodas fengshan-longshan shuangci-temple buddha-museum',
    family:tr('從入口外找一個重複出現的圖案，請孩子在建築上再找一次。進入禮拜或參拜空間後放低音量。','Pick a repeating motif outside and have children find it again on the building. Keep voices low in worship areas.','入口で模様を一つ選び、同じ形を建物から探します。参拝や礼拝の場所では声を落とします。'),
    weather:tr('雨天先看屋簷、門廊等近處細節，外圍全景等雨停再拍。濕滑石階可改走平坦的前庭。','In rain, study the eaves and entrances up close and save wide views for later. Stay in the level forecourt if steps are slippery.','雨の日は軒や入口の細部を見て、全景は雨上がりに撮ります。石段が滑る時は手前の平らな場所から眺めます。'),
    plan:tr('先確認有沒有儀式。遇到隊伍或禮拜時，先看外觀，把中間通道和前排位置留給信眾。','Check for ceremonies first. During a service or procession, start outside and leave the central aisle and front rows for worshippers.','行事の有無を確認します。礼拝や行列の間は外観を先に見て、中央の通路と前列は参拝者に譲ります。')
  },
  {
    slugs:'music-center music-hall cultural-center film-archive weiwuying national-stadium dadong-arts',
    family:tr('購票前確認該場次的入場年齡、兒童票和中途離場規定。只想看建築，可把行程縮成入口外的一小段。','Check age limits, child tickets and re-entry rules for your event. For architecture alone, a short walk outside the entrance works well.','公演ごとの年齢制限、子ども料金、再入場の条件を調べます。建築だけなら入口周辺を短く歩けます。'),
    weather:tr('下雨時先到票面指定入口附近等候，戶外拍照留到雨停。室內等待空間要看該場次開放時間。','In rain, head toward the entrance on your ticket and save outdoor photos for later. Indoor waiting areas may open only when doors open.','雨なら券面の入口付近へ先に向かい、屋外撮影は後にします。屋内で待てる時間は開場時刻によります。'),
    plan:tr('把票面場館、廳別和座位區截圖存好，先找對入口再去用餐。散場集合點選在驗票口外。','Save a screenshot of the venue, hall and seating section. Locate the entrance before dinner and meet outside ticket control afterward.','会場名、ホール、座席区分を保存し、食事前に入口を確認します。終演後は改札の外で待ち合わせます。')
  },
  {
    slugs:'cihou-fort kaohsiung-lighthouse shoushan-love-lookout british-consulate shoushan-zoo',
    family:tr('先把最長的上坡分成兩段，中間安排喝水。孩子走累時從原路折返，別為了多看一處再加一段坡。','Split the longest climb into two parts with a water break. Turn back the way you came if children tire before the next climb.','長い上りは二つに分け、途中で水分休憩を取ります。子どもが疲れたら次の坂へ進まず来た道を戻ります。'),
    weather:tr('炎熱時把上坡排在上午。雨後階梯潮濕，縮短高低差大的路段，雷雨時改期走戶外段。','Climb in the morning in hot weather. Shorten steep sections when steps are wet and postpone the outdoor walk during thunderstorms.','暑い日は午前に登ります。雨上がりは急な階段を減らし、雷雨なら屋外の散策を延期します。'),
    plan:tr('先看步道入口與回程接駁點的位置。地圖上距離短的兩點也可能隔著長階梯，回程要留體力。','Locate both the trail entrance and return transport. Two nearby pins can be separated by long flights of stairs, so save energy for the return.','道の入口と帰りの乗り場を確認します。地図上で近くても長い階段があるため、帰りの体力を残します。')
  },
  {
    slugs:'glory-pier love-pier banana-pier great-harbor-bridge sizihwan cijin-windmill-park cijin-star-tunnel lotus-pond chengcing-lake heart-of-love-river zhongdu-wetlands',
    family:tr('選一小段能回到原入口的岸邊步道，讓孩子找倒影或觀察水面變化。推車先看坡道位置。','Choose a short out-and-back waterfront walk. Look for reflections or ripples with children and locate ramps first if using a stroller.','水辺を短く往復して、子どもと映り込みや波紋を探します。ベビーカーなら先にスロープを確認します。'),
    weather:tr('風大或雨勢轉強就縮短臨水路段，從陸側折返。日照強時選早晨或傍晚，水面反光也比較柔和。','Cut the waterfront section short in wind or heavy rain and return inland. Early morning and evening usually bring softer reflections.','強風や大雨なら水辺を短く切り上げて陸側へ。朝夕は水面の反射も穏やかです。'),
    plan:tr('先標好回程出口，再決定沿岸走多遠。隔水看得到的地標，有時仍要繞到橋頭或渡輪站才能抵達。','Mark the return exit before choosing how far to walk. Reaching a visible landmark across the water may involve a detour to a bridge or ferry.','帰りの出口を決めてから歩く距離を選びます。対岸の目印まで橋や渡船場を回ることがあります。')
  },
  {
    slugs:'mld-tai-aluminum dream-mall kw2',
    family:tr('先找洗手間與電梯，再選一間有座位的餐廳作為中途休息點。孩子想參加的活動先看身高或年齡條件。','Find restrooms and lifts first, then choose a seated dining spot for a break. Check height and age limits for activities.','先にトイレとエレベーターを探し、途中で座れる店を決めます。体験の身長や年齢条件も確認します。'),
    weather:tr('雨天先逛室內，等雨停再走外圍。離開前記住靠近回程車站的出入口，能少走一段露天路。','Browse indoors while it rains. Note the exit closest to your return stop to shorten the exposed walk.','雨の間は館内を巡り、上がってから外へ。帰りの駅に近い出口を覚えておくと屋外の移動を減らせます。'),
    plan:tr('用餐尖峰先取候位號碼，再到附近逛店。把店名、樓層和入口一起傳給同行者。','Join the restaurant waitlist before browsing nearby shops at busy times. Share the shop name, floor and entrance with your group.','混む時間は先に飲食店で順番を取り、近くの店を見ます。同行者には店名、階、入口を伝えます。')
  },
  {
    slugs:'labor-park urban-spotlight central-park 228-peace-park cianjhen-star waterworks-park weiwuying-mural-village aozihdi-forest-park weiwuying-park zuoying-old-city hamasen-trading-building port-history',
    family:tr('先選一個從街邊就能辨認的地標，讓孩子沿途找顏色、形狀或樹影的變化，走到目標再決定是否延長。','Choose one landmark visible from the street. Look for changes in color, shapes or shadows with children before deciding whether to walk farther.','通りから見える目印を一つ決め、色や形、影の変化を子どもと探します。到着してから先へ進むか決めます。'),
    weather:tr('大太陽時從有遮蔭的一側開始，雨天改成入口附近往返。路面潮濕時避免為了拍全景退到車道。','Start on the shaded side in strong sun. In rain stay close to the entrance and keep clear of traffic when framing wide photos.','日差しが強ければ日陰側から歩き、雨の日は入口付近で折り返します。全景を撮る時も車道に出ないようにします。'),
    plan:tr('去程先記下回程路口的路名，折返時用同一處行人穿越道。多人會合要約好馬路哪一側。','Note the street names at the crossing you plan to use on the way back. Agree on the same side of the road if meeting others.','帰りに使う横断歩道の通り名を覚えます。待ち合わせは道路のどちら側かまで決めます。')
  },
];
const exhibits = {
  family:tr('讓孩子各選一件展品或一個建築細節，離開前說說它的用途。一次看一個主題，途中留時間坐下休息。','Have each child choose an object or architectural detail and guess its purpose. Explore one theme at a time and take a seated break.','展示品や建物の細部を一つ選び、何に使うか子どもと考えます。一つのテーマに絞り、途中で座って休みます。'),
  weather:tr('先確認室內展區有開放，再把戶外觀察留到雨停。到入口先看寄傘與大件行李的規定。','Confirm the indoor galleries are open before saving outdoor views for after the rain. Check umbrella and large bag rules at the entrance.','屋内展示の公開を確認し、外観は雨上がりに見ます。入口で傘や大きな荷物の扱いを確認します。'),
  plan:tr('倒推最後入場時間，先看最想看的展區。若有定時導覽或體驗，抵達後先問報名地點。','Work back from last admission and visit your priority exhibit first. Ask where to sign up for timed tours or activities on arrival.','最終入場から逆算して一番見たい展示へ。時間制の案内や体験があれば到着時に受付場所を確認します。')
};
export function spotFaq(place:Attraction, locale:Locale, district:string, base:Question[]) {
  const note = noteBySlug.get(place.slug)!;
  const profile = profiles.find(p=>p.slugs.split(' ').includes(place.slug)) ?? exhibits;
  const name=place.name[locale], m=note.minutes;
  const qa=(q:ReturnType<typeof tr>,a:ReturnType<typeof tr>)=>({q:q[locale],a:a[locale]});
  return checkFaq([...base,
    qa(tr(`逛${name}要留多久？`,`How much time should I allow for ${name}?`,`${name}の所要時間は？`),
       tr(`建議現場留約 ${m} 分鐘，另計交通、排隊與用餐時間。`,`Allow about ${m} minutes on site, plus travel, queues and meals.`,`現地で約${m}分が目安です。移動や待ち時間、食事は別に見込みます。`)),
    qa(tr('導航要輸入哪個地點？','Which destination should I enter in Maps?','地図では何を検索しますか？'),
       tr(`搜尋「高雄市${district}${name}」，核對${place.address}。頁首地圖可直接開啟景點位置。`,`Search for “${name}, ${district}, Kaohsiung”. The map at the top opens the destination directly.`,`「高雄市 ${district} ${name}」で検索します。ページ上部の地図から直接開けます。`)),
    qa(tr('到現場後，參觀順序怎麼排？','What route should I follow on arrival?','到着後はどの順番で回りますか？'),
       tr(place.experience.zh+'。',place.experience.en+'.',place.experience.ja+'。')),
    qa(tr('想逛得更深入，有什麼訣竅？','How can I get more out of this visit?','じっくり楽しむコツは？'), note.tip),
    qa(tr('帶孩子同行怎麼安排？','How can I plan a visit with children?','子ども連れで楽しむには？'),profile.family),
    qa(tr('碰到下雨怎麼調整行程？','How should I adapt the visit if it rains?','雨の日はどう回りますか？'),profile.weather),
    qa(tr('出發前還要注意什麼？','What else should I plan ahead for?','事前に確認することは？'),profile.plan)
  ]);
}
