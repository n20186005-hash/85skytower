import type { Locale } from '../i18n';
import notes from './visit-notes.json';
import additions from './more-attractions.json';
export { additions };
export const noteBySlug = new Map(Object.entries(notes));
const tr = (zh:string, en:string, ja:string) => ({zh,en,ja});
export const groups = [
  {stops:['music-center','great-harbor-bridge','hamasen-railway','port-history','kw2'],
    title:tr('港灣半日｜從音浪塔走到倉庫','Half a day along the working waterfront','港の半日散歩｜音浪塔から倉庫へ'),
    text:tr('搭輕軌從 C8 到 C11，午后先看高流與大港橋，趕在閉館前進鐵道館，傍晚沿蓬萊路走到棧貳庫吃晚餐。','Ride the light rail from C8 to C11. See the music center and bridge early enough to catch the railway museum before closing. Walk down Penglai Road to KW2 for dinner.','C8からC11へ。高流と大港橋を早めに見て鉄道館の閉館前に入ります。夕方は蓬萊路から棧貳庫へ歩いて夕食を。')},
  {stops:['shoushan-zoo','british-consulate','sizihwan','cihou-fort'],
    title:tr('西岸一日｜山海與渡輪','A day on the western shore','西海岸の一日'),
    text:tr('上午選動物園或渡輪前往旗津，午后回鼓山看領事館，最後到西子灣等夕陽。兩條上午路線擇一，才能留足上下坡時間。','Choose the zoo or a morning ferry to Cijin. Spend the afternoon at the consulate and sunset at Sizihwan. Picking just one morning outing leaves time for the climbs.','午前は動物園か旗津への渡船のどちらかを選び、坂道に時間を取ります。午後は領事館、夕方は西子湾へ。')},
  {stops:['science-museum','liuhe-night-market'],
    title:tr('雨天｜科學與小吃','A rainy day and a night market','雨の日の科学館と夜市'),
    text:tr('科工館留半天，搭臺鐵回高雄車站，再轉紅線到美麗島。雨勢緩和後才出站逛六合。','Spend half a day at the science museum, ride TRA to Kaohsiung and transfer to the Red Line for Formosa Boulevard. Wait for a break in the rain before Liuhe.','科工館で半日過ごし、台湾鉄道で高雄駅へ。赤線で美麗島へ移り、雨が弱まったら六合へ。')},
  {stops:['hakka-museum','heart-of-love-river','aozihdi-forest-park','ruifeng-night-market'],
    title:tr('北高雄｜從河畔到夜市','North along the river to Ruifeng','川辺から瑞豊夜市へ'),
    text:tr('先看客家文物，沿同盟路往愛河之心。走累就用輕軌縮短路程，傍晚再沿南屏路逛到夜市。','Start at the Hakka museum and follow Tongmeng Road toward the lakes. Use light rail to rest your legs before following Nanping Road to the market.','客家文物館から同盟路沿いに愛河之心へ。疲れたらライトレールを使い、夕方に南屏路から夜市へ。')},
  {stops:['zuoying-old-city','dragon-tiger-pagodas','lotus-pond','national-stadium'],
    title:tr('左營｜城門與湖岸','Zuoying’s gates and lakeshore','左營の城門と湖畔'),
    text:tr('從臺鐵左營舊城站往北門與雙塔，選一段湖岸散步。世運主場館較遠，有演出再另搭紅線到 R17。','Walk from TRA Zuoying to the North Gate, twin towers and lake. The stadium is farther away. Use R17 on the Red Line for an event.','台湾鉄道左營駅から北門、双塔、湖畔へ。離れた競技場で公演がある日は赤線R17を利用します。')},
  {stops:['weiwuying-park','fengyi-academy','shuangci-temple','fengshan-longshan','dadong-arts'],
    title:tr('橘線一日｜鳳山古蹟與劇場','Orange Line heritage and performing arts','オレンジ線で巡る史跡と劇場'),
    text:tr('早上走衛武營，搭到 O12 吃午餐、看書院和雙慈殿，沿老城往東到龍山寺，從大東站回程。','Start in the park, take the MRT to O12 for lunch, the academy and Shuangci Temple. Walk east to Longshan and return via Dadong.','朝は公園へ。O12で昼食を取り、書院と双慈殿を訪れます。東の龍山寺へ歩き、大東駅から戻ります。')},
  {stops:['qiaotou-sugar','chengcing-lake','hongmaogang','buddha-museum','qishan-old-street','meinong-hakka'],
    title:tr('近郊選一站｜第三天去哪裡','Day three out of town · choose one','三日目の郊外は一か所を選択'),
    text:tr('想少轉車選紅線直達的橋頭。搭客運就先查回程末班，旗山和美濃可排同一天，紅毛港與澄清湖則分開安排。','For few transfers ride the Red Line to Qiaotou. Check last buses first. Qishan and Meinong can share a day, while Hongmaogang and Chengcing Lake suit separate outings.','乗り換えを減らすなら赤線の橋頭へ。バスの最終便を先に確認し、旗山と美濃は同日、紅毛港と澄清湖は別日にします。')},
];
export const costs: Record<string,Record<Locale,string>> = {
  walk:tr('公共步道免費，白天先走，遇封閉路段依指標改道。','Public paths are free. Walk in daylight and follow posted detours.','一般遊歩道は無料です。日中に歩き、閉鎖区間は案内に従います。'),
  outside:tr('街道外觀免費，入內參觀另洽館方。','Free to view from the street. Ask the venue about interior access.','路上からの外観見学は無料です。内部見学は施設へお問い合わせください。'),
  shop:tr('街區散步免票，餐飲和店舖各有營業時間。','No admission for browsing. Food and shop hours vary.','散策無料。飲食店や店舗ごとに営業時間が異なります。'),
  show:tr('外圍散步免費，演出按場次購票，活動日留意管制範圍。','Free exterior walk. Performances require event tickets. Check event-day restrictions.','外周散策無料。公演は別途チケットが必要です。開催日は規制に注意します。'),
  temple:tr('一般參拜免票，白天到訪，法會時依廟方動線。','Regular worship is free. Visit by day and follow the temple route during ceremonies.','通常参拝は無料。日中に訪れ、祭事中は案内に従います。'),
  market:tr('傍晚至夜間較熱鬧，免入場費，各攤分開結帳。','Busiest from dusk into the evening. Entry is free. Pay each vendor separately.','夕方から夜がにぎわいます。入場無料で屋台ごとに支払います。'),
  museum:tr('建議上午或午後早段入館。出發前查看休館日、最後入場和適用票種，體驗活動另計時間。','Visit in the morning or early afternoon. Check closing days, last entry and admission categories. Allow extra time for activities.','午前または午後早めがおすすめです。休館日、最終入場、券種を確認し、体験時間は別に取ります。'),
  lake:tr('白天入園，購票前確認當日適用的市民或一般票資格。','Visit by day and check resident eligibility or standard admission before buying.','日中に入園し、市民優待と一般券の条件を確認します。'),
  factory:tr('戶外散步免費，室內展館與五分車各有開放日，搭車另購票。','Grounds are free. Galleries and the narrow-gauge train have separate schedules. Rides are ticketed.','屋外散策無料。展示館と五分車は日程が異なり、乗車券は別売です。'),
  buddha:tr('一般參觀免費，先看休館日與各展館開放時段。','General admission is free. Check closure days and individual gallery hours.','一般見学無料。休館日と各展示室の時間を確認します。'),
};

export function fromTower(station:string, slug:string, locale:Locale) {
  const start = {
    ferry: tr('從三多商圈搭紅線至美麗島，轉橘線到哈瑪星，步行至鼓山輪渡站搭船到旗津。','From Sanduo Shopping District change at Formosa Boulevard for the Orange Line to Hamasen, then walk to Gushan Ferry Pier for Cijin.','三多商圏から美麗島でオレンジ線に乗り換え、哈瑪星から鼓山渡船場まで歩いて旗津へ渡ります。'),
    TRA: tr('從三多商圈搭紅線至高雄車站，轉臺鐵區間車。','Take the Red Line from Sanduo Shopping District to Kaohsiung Main Station and change to a TRA local train.','三多商圏から赤線で高雄駅へ行き、台湾鉄道の区間車に乗り換えます。'),
    C: tr('沿新光路往港邊走，到高雄展覽館 C8 搭輕軌，經光榮碼頭方向前往','Follow Xinguang Road to Kaohsiung Exhibition Center C8 and ride the light rail via Glory Pier to','新光路を港へ歩き、高雄展覧館C8から光栄碼頭方面のライトレールで'),
    R: tr('從三多商圈 R8 搭紅線往岡山方向，到','From Sanduo Shopping District R8 take the northbound Red Line to','三多商圏R8から赤線の北行きで'),
    O: tr('從三多商圈 R8 到美麗島轉橘線，目的站為','From Sanduo Shopping District R8 change at Formosa Boulevard to the Orange Line for','三多商圏R8から美麗島でオレンジ線に乗り換えて'),
  };
  if(station==='ferry'||station==='TRA') return start[station][locale];
  const code = station==='bus' ? (slug==='hongmaogang'?'R3':slug==='chengcing-lake'?'R11':'R16') : station;
  const lead = code==='R3' ? tr('從三多商圈搭紅線南下到','From Sanduo Shopping District take the Red Line south to','三多商圏から赤線の南行きで')
    : code.startsWith('C') ? start.C : code.startsWith('O') ? start.O : start.R;
  const change = station==='bus' ? tr('，再轉乘地面交通。',' and continue by road.','で降りてバスやタクシーに乗り継ぎます。') : tr(' 站。','.','駅へ。');
  return lead[locale]+' '+code+change[locale];
}
