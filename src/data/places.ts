import type { Localised } from '../i18n';
import type { SourceId } from './sources';

export type ArtKey =
  | 'goldenBridge'
  | 'marbleMountains'
  | 'beach'
  | 'dragonBridge'
  | 'ladyBuddha'
  | 'hoiAn'
  | 'haiVan'
  | 'museum'
  | 'market';

export interface Place {
  id: string;
  name: Localised;
  area: Localised;
  summary: Localised;
  tip: Localised;
  /** Adult foreigner entry in VND. `null` means genuinely free to enter. */
  entryVnd: number | null;
  entryNote?: Localised;
  hours: Localised;
  bestTime: Localised;
  timeNeeded: Localised;
  gettingThere: Localised;
  /** [lat, lng] — used for the Maps deep link. */
  coords: [number, number];
  art: ArtKey;
  sources: SourceId[];
  featured?: boolean;
}

export const PLACES: Place[] = [
  {
    id: 'golden-bridge',
    featured: true,
    art: 'goldenBridge',
    coords: [15.9958, 107.9884],
    entryVnd: 1_000_000,
    sources: ['banaTickets', 'banaSun'],
    name: {
      en: 'Golden Bridge & Ba Na Hills',
      zh: '金桥与巴拿山',
      ko: '골든브릿지 & 바나힐',
      ru: 'Золотой мост и Бана Хиллс',
    },
    area: {
      en: '35 km west of Da Nang',
      zh: '岘港以西 35 公里',
      ko: '다낭에서 서쪽으로 35km',
      ru: '35 км к западу от Дананга',
    },
    summary: {
      en: 'The two giant stone hands holding a golden walkway above the clouds — the image that put Da Nang on every feed. Up top there is also a French-style village, gardens and a theme park, all reached by one of the world\'s longest cable cars.',
      zh: '两只巨大的石手托起云端的金色步道——正是这张照片让岘港红遍全网。山顶还有法式村庄、花园与主题乐园，全部通过世界最长缆车之一抵达。',
      ko: '구름 위 황금빛 다리를 떠받친 거대한 두 개의 석조 손. 다낭을 전 세계 피드에 올려놓은 그 장면입니다. 정상에는 프랑스풍 마을과 정원, 테마파크가 있고 세계 최장급 케이블카로 올라갑니다.',
      ru: 'Две гигантские каменные руки держат золотой мост над облаками — тот самый кадр, который прославил Дананг. Наверху ещё французская деревня, сады и парк развлечений, а подъём — по одной из самых длинных канатных дорог мира.',
    },
    tip: {
      en: 'Go on the first cable car of the day. By 11:00 the bridge is shoulder-to-shoulder and the cloud that makes the photo has usually burned off. Bring a layer — it is genuinely 10°C cooler than the coast.',
      zh: '坐当天第一班缆车上山。到 11 点桥上就人挤人了，而成就照片的云雾通常也已散去。带件外套——山上确实比海边低约 10°C。',
      ko: '그날 첫 케이블카를 타세요. 11시가 되면 다리는 발 디딜 틈이 없고, 사진을 살려주는 구름도 대개 걷힙니다. 겉옷을 챙기세요. 해안보다 실제로 10도 정도 낮습니다.',
      ru: 'Поднимайтесь первой канаткой дня. К 11:00 на мосту не протолкнуться, а облака, ради которых и делается кадр, обычно уже расходятся. Возьмите кофту — наверху действительно градусов на 10 холоднее, чем на побережье.',
    },
    entryNote: {
      en: 'Foreigner adult rate, round-trip cable car and all attractions included. Children 1–1.4 m about 800,000₫, under 1 m free. Sources differ by ±50,000₫ — check before you pay.',
      zh: '外国成人价，含往返缆车及园内所有项目。身高 1–1.4 米儿童约 80 万越南盾，1 米以下免费。各来源差价约 ±5 万越南盾，付款前请确认。',
      ko: '외국인 성인 요금, 케이블카 왕복과 모든 어트랙션 포함. 신장 1~1.4m 어린이 약 80만 동, 1m 미만 무료. 자료마다 ±5만 동 차이가 있으니 결제 전 확인하세요.',
      ru: 'Взрослый тариф для иностранцев, включая канатную дорогу туда-обратно и все аттракционы. Дети 1–1,4 м — около 800 000 ₫, до 1 м бесплатно. Источники расходятся на ±50 000 ₫ — уточняйте до оплаты.',
    },
    hours: { en: '07:00–22:00 daily', zh: '每日 07:00–22:00', ko: '매일 07:00–22:00', ru: 'Ежедневно 07:00–22:00' },
    bestTime: {
      en: 'First cable car, 07:30–09:00',
      zh: '首班缆车，07:30–09:00',
      ko: '첫 케이블카, 07:30–09:00',
      ru: 'Первая канатка, 07:30–09:00',
    },
    timeNeeded: { en: 'Half to full day', zh: '半天至一天', ko: '반나절~하루', ru: 'Полдня — целый день' },
    gettingThere: {
      en: 'Grab or private car, 45–60 min each way. A car with a waiting driver runs about 700,000–900,000₫ for the day and beats paying surge twice.',
      zh: 'Grab 或包车，单程 45–60 分钟。包车含司机等候全天约 70 万–90 万越南盾，比来回两次高峰加价划算。',
      ko: '그랩 또는 전세차로 편도 45~60분. 기사 대기 포함 전세차는 하루 약 70만~90만 동으로, 왕복 할증을 두 번 내는 것보다 낫습니다.',
      ru: 'Grab или частная машина, 45–60 мин в одну сторону. Машина с ожидающим водителем — примерно 700 000–900 000 ₫ на день, дешевле, чем дважды платить по повышенному тарифу.',
    },
  },
  {
    id: 'marble-mountains',
    featured: true,
    art: 'marbleMountains',
    coords: [16.0034, 108.2637],
    entryVnd: 40_000,
    sources: ['marbleMountains', 'danangFees'],
    name: {
      en: 'Marble Mountains',
      zh: '五行山',
      ko: '마블 마운틴 (오행산)',
      ru: 'Мраморные горы',
    },
    area: {
      en: '9 km south, on the way to Hoi An',
      zh: '市区以南 9 公里，前往会安途中',
      ko: '남쪽 9km, 호이안 가는 길',
      ru: '9 км к югу, по дороге в Хойан',
    },
    summary: {
      en: 'Five limestone outcrops rising straight out of the flat coast, hollowed out by caves full of Buddhist and Hindu shrines. Huyen Khong cave, where a shaft of light drops through the roof onto the altar, is the one people remember.',
      zh: '五座石灰岩山峰从平坦海岸拔地而起，山腹中的溶洞里藏着佛教与印度教神龛。玄空洞顶部漏下的一束光正落在祭坛上——这是所有人记住的画面。',
      ko: '평평한 해안에서 솟아오른 다섯 개의 석회암 봉우리, 그 속은 불교와 힌두교 사원이 들어찬 동굴입니다. 천장 구멍으로 빛줄기가 제단에 내리꽂히는 후옌콩 동굴이 가장 기억에 남습니다.',
      ru: 'Пять известняковых холмов прямо посреди плоского побережья, изрытые пещерами с буддийскими и индуистскими святилищами. Больше всего запоминается пещера Хюйен Хонг, где луч света падает через отверстие в своде прямо на алтарь.',
    },
    tip: {
      en: 'Skip the 15,000₫ lift and walk up the 156 steps — the lift skips the best cave. Wear real shoes; the marble is polished and lethal after rain. Go at 07:00 and you get it almost alone.',
      zh: '别坐 1.5 万越南盾的电梯，走那 156 级台阶——电梯会跳过最好的洞穴。穿正经的鞋子：大理石被磨得很滑，雨后极危险。07:00 前往，几乎无人。',
      ko: '1만 5천 동짜리 엘리베이터는 건너뛰고 156계단을 걸어 오르세요. 엘리베이터는 가장 좋은 동굴을 지나칩니다. 제대로 된 신발을 신으세요. 대리석이 닳아 미끄럽고 비 온 뒤엔 위험합니다. 07:00에 가면 거의 전세 낸 기분입니다.',
      ru: 'Не берите лифт за 15 000 ₫, поднимитесь по 156 ступеням — лифт минует лучшую пещеру. Обувь нужна нормальная: мрамор отполирован и после дождя смертельно скользкий. Приезжайте к 07:00 и будете там почти одни.',
    },
    entryNote: {
      en: 'Lift 15,000₫ one way / 30,000₫ return. Am Phu (Hell) cave is a separate 20,000₫ and worth it.',
      zh: '电梯单程 1.5 万 / 往返 3 万越南盾。阴府洞另收 2 万越南盾，值得一看。',
      ko: '엘리베이터 편도 1만 5천 동 / 왕복 3만 동. 암푸(지옥) 동굴은 별도 2만 동이며 값어치를 합니다.',
      ru: 'Лифт 15 000 ₫ в одну сторону / 30 000 ₫ туда-обратно. Пещера Ам Фу («ад») — отдельно 20 000 ₫, стоит того.',
    },
    hours: { en: '07:00–17:30 daily', zh: '每日 07:00–17:30', ko: '매일 07:00–17:30', ru: 'Ежедневно 07:00–17:30' },
    bestTime: { en: 'Right at opening, 07:00', zh: '刚开门时，07:00', ko: '개장 직후 07:00', ru: 'Сразу к открытию, 07:00' },
    timeNeeded: { en: '2–3 hours', zh: '2–3 小时', ko: '2~3시간', ru: '2–3 часа' },
    gettingThere: {
      en: 'Grab from the beach strip, 15 min, around 80,000–120,000₫. Easy to combine with Hoi An on the same run.',
      zh: '从海滩一带打 Grab，15 分钟，约 8 万–12 万越南盾。可与会安顺路同行。',
      ko: '해변 지역에서 그랩으로 15분, 약 8만~12만 동. 호이안과 같은 동선으로 묶기 좋습니다.',
      ru: 'Grab с пляжной линии, 15 мин, около 80 000–120 000 ₫. Удобно совместить с поездкой в Хойан.',
    },
  },
  {
    id: 'my-khe-beach',
    featured: true,
    art: 'beach',
    coords: [16.0596, 108.2470],
    entryVnd: null,
    sources: ['danangFees'],
    name: { en: 'My Khe Beach', zh: '美溪海滩', ko: '미케 비치', ru: 'Пляж Мыкхе' },
    area: { en: 'City centre, east side', zh: '市中心东侧', ko: '시내 동쪽', ru: 'Центр города, восточная сторона' },
    summary: {
      en: 'Thirty kilometres of wide, clean, gently shelving sand running straight along the city. Free, public, lifeguarded in season, and lined with cafés — the reason a lot of people extend their stay in Da Nang.',
      zh: '三十公里宽阔洁净、坡度平缓的沙滩沿城市延伸。免费开放，旺季有救生员，沿岸咖啡馆林立——很多人因此延长了在岘港的停留。',
      ko: '도시를 따라 30km에 걸쳐 이어지는 넓고 깨끗한 완만한 백사장. 무료 개방이며 성수기에는 안전요원이 있고 카페가 늘어서 있습니다. 다낭에서 일정을 늘리는 이유가 되는 곳입니다.',
      ru: 'Тридцать километров широкого чистого песка с пологим входом вдоль всего города. Бесплатно, есть спасатели в сезон, вдоль берега кафе — именно из-за него многие продлевают отдых в Дананге.',
    },
    tip: {
      en: 'Locals swim at 05:00–06:30 and again after 16:30, and they are right: midday sun here burns in about 20 minutes. Watch for red flags between September and December, when the surf turns serious.',
      zh: '当地人在 05:00–06:30 和 16:30 之后下海，这是有道理的：正午阳光约 20 分钟就能晒伤。9 月至 12 月注意红旗警示，那时浪相当大。',
      ko: '현지인은 05:00~06:30과 16:30 이후에 수영합니다. 이유가 있습니다. 한낮 햇볕은 20분이면 화상을 입힙니다. 9월부터 12월 사이에는 파도가 거세지니 적색기를 확인하세요.',
      ru: 'Местные купаются в 05:00–06:30 и после 16:30 — и они правы: полуденное солнце сжигает минут за двадцать. С сентября по декабрь следите за красными флагами, волна становится серьёзной.',
    },
    hours: { en: 'Always open', zh: '全天开放', ko: '24시간 개방', ru: 'Открыт всегда' },
    bestTime: { en: 'Sunrise, or after 16:30', zh: '日出时，或 16:30 之后', ko: '일출 무렵 또는 16:30 이후', ru: 'На рассвете или после 16:30' },
    timeNeeded: { en: 'As long as you like', zh: '随意', ko: '원하는 만큼', ru: 'Сколько захотите' },
    gettingThere: {
      en: 'Walk, if you are staying on the east bank. From the old town it is a 10-minute Grab, about 40,000₫.',
      zh: '住在东岸的话步行即可。从老城区打 Grab 约 10 分钟，约 4 万越南盾。',
      ko: '동쪽에 묵는다면 걸어서 갈 수 있습니다. 구시가에서는 그랩으로 10분, 약 4만 동.',
      ru: 'Пешком, если живёте на восточном берегу. Из старого города — 10 минут на Grab, около 40 000 ₫.',
    },
  },
  {
    id: 'dragon-bridge',
    art: 'dragonBridge',
    coords: [16.0614, 108.2270],
    entryVnd: null,
    sources: ['dragonBridge'],
    name: { en: 'Dragon Bridge fire show', zh: '龙桥喷火表演', ko: '드래곤 브릿지 불쇼', ru: 'Драконий мост и шоу огня' },
    area: { en: 'Han River, city centre', zh: '韩江，市中心', ko: '한강, 시내 중심', ru: 'Река Хан, центр города' },
    summary: {
      en: 'A 666-metre steel dragon over the Han River that breathes real fire and then sprays water over the crowd. Free, loud, gloriously unsubtle, and the most reliable free thing to do in the city.',
      zh: '横跨韩江的 666 米钢制巨龙，会真的喷火，随后向人群喷水。免费、喧闹、毫不含蓄，是全城最靠谱的免费节目。',
      ko: '한강 위 666m 강철 용이 진짜 불을 뿜고 이어서 관중에게 물을 뿌립니다. 무료에 시끄럽고 화끈하게 노골적인, 다낭에서 가장 확실한 무료 볼거리입니다.',
      ru: 'Стальной дракон длиной 666 метров над рекой Хан выдыхает настоящий огонь, а потом окатывает толпу водой. Бесплатно, громко, совершенно без полутонов — и это самое надёжное бесплатное развлечение в городе.',
    },
    tip: {
      en: 'Fire first, water second — and the water reaches maybe 10 metres. If you are in the front row with a phone out, that is on you. Arrive by 20:30 for a spot on the Bach Dang promenade.',
      zh: '先喷火，后喷水——水能喷到约 10 米远。你要是举着手机站在第一排，后果自负。20:30 前到白藤江滨步道才能占到位置。',
      ko: '불이 먼저, 물이 나중입니다. 물은 10m쯤 날아갑니다. 맨 앞줄에서 휴대폰을 들고 있었다면 각오하셔야 합니다. 박당 산책로 자리를 잡으려면 20:30까지 도착하세요.',
      ru: 'Сначала огонь, потом вода — и вода долетает метров на десять. Если вы в первом ряду с телефоном в руках, это ваш выбор. Приходите к 20:30, чтобы занять место на набережной Бать Данг.',
    },
    hours: {
      en: 'Fire show Fri, Sat, Sun at 21:00 — about 15 minutes',
      zh: '喷火表演：周五、六、日 21:00，约 15 分钟',
      ko: '불쇼: 금·토·일 21:00, 약 15분',
      ru: 'Шоу огня: пт, сб, вс в 21:00, около 15 минут',
    },
    bestTime: { en: 'Be there 20:30', zh: '20:30 到场', ko: '20:30 도착', ru: 'Быть на месте к 20:30' },
    timeNeeded: { en: '1 hour', zh: '1 小时', ko: '1시간', ru: '1 час' },
    gettingThere: {
      en: 'Walk along Bach Dang promenade. Do not try to Grab out at 21:15 — everyone else is too. Walk five minutes inland first.',
      zh: '沿白藤江滨步道步行。别在 21:15 叫 Grab——所有人都在叫。先往内陆走五分钟再叫车。',
      ko: '박당 산책로를 따라 걸으세요. 21:15에 그랩을 부르려 하지 마세요. 모두가 그러고 있습니다. 안쪽으로 5분만 걸어 나간 뒤 부르세요.',
      ru: 'Пешком по набережной Бать Данг. Не пытайтесь вызвать Grab в 21:15 — его вызывают все. Отойдите пять минут вглубь квартала.',
    },
  },
  {
    id: 'son-tra',
    art: 'ladyBuddha',
    coords: [16.1002, 108.2777],
    entryVnd: null,
    sources: ['danangFees'],
    name: {
      en: 'Son Tra Peninsula & Lady Buddha',
      zh: '山茶半岛与灵应寺观音',
      ko: '손짜 반도 & 레이디 부다',
      ru: 'Полуостров Шонча и статуя Леди Будды',
    },
    area: { en: '8 km northeast of the centre', zh: '市中心东北 8 公里', ko: '시내 북동쪽 8km', ru: '8 км к северо-востоку от центра' },
    summary: {
      en: 'A forested headland the Americans called Monkey Mountain, topped by a 67-metre white Lady Buddha looking out to sea. Free to enter, endemic red-shanked douc langurs in the trees, and the best coastline views in the city.',
      zh: '美军称之为“猴山”的林木半岛，山上矗立着 67 米高的白色观音像远眺大海。免费入内，林中栖息着特有的红腿白臀叶猴，还有全城最佳海岸景观。',
      ko: '미군이 몽키 마운틴이라 부르던 숲 덮인 곶. 정상에는 바다를 바라보는 67m 백색 관음상이 서 있습니다. 입장 무료이며 나무 사이에는 고유종 붉은다리두크랑구르가 살고, 시내 최고의 해안 전망이 펼쳐집니다.',
      ru: 'Лесистый мыс, который американцы называли Обезьяньей горой, с 67-метровой белой статуей Леди Будды, глядящей в море. Вход свободный, в кронах живут эндемичные краснорукие дуки, а виды на побережье — лучшие в городе.',
    },
    tip: {
      en: 'Do not rent a motorbike for this if you are not an experienced rider — the peninsula road is steep, and hire shops routinely give tourists underpowered scooters that stall on the climbs. Take a car. Dress covered at the pagoda.',
      zh: '若非熟练骑手，别为此租摩托——半岛山路陡峭，租车店常给游客动力不足的踏板车，爬坡会熄火。请坐汽车。进寺请着装得体。',
      ko: '숙련된 라이더가 아니라면 이곳을 위해 오토바이를 빌리지 마세요. 반도 도로는 경사가 심하고, 렌트숍은 관광객에게 출력이 부족해 오르막에서 멈추는 스쿠터를 흔히 내줍니다. 차를 이용하세요. 사원에서는 노출을 삼가세요.',
      ru: 'Не берите байк ради этой поездки, если вы не опытный водитель: дорога по полуострову крутая, а прокаты регулярно выдают туристам маломощные скутеры, которые глохнут на подъёмах. Езжайте на машине. У пагоды одевайтесь закрыто.',
    },
    hours: { en: 'Pagoda 06:00–21:00; road open daylight hours', zh: '寺院 06:00–21:00；山路白天开放', ko: '사원 06:00~21:00, 도로는 주간 개방', ru: 'Пагода 06:00–21:00; дорога открыта в светлое время' },
    bestTime: { en: 'Late afternoon for the light', zh: '傍晚光线最佳', ko: '늦은 오후, 빛이 좋습니다', ru: 'Ближе к вечеру, ради света' },
    timeNeeded: { en: '2–4 hours', zh: '2–4 小时', ko: '2~4시간', ru: '2–4 часа' },
    gettingThere: {
      en: 'Grab up is easy; getting one back down is not. Ask your driver to wait, or agree a round trip of about 250,000–350,000₫.',
      zh: '上山打 Grab 容易，下山很难叫到车。请司机等候，或谈好往返约 25 万–35 万越南盾。',
      ko: '올라갈 때 그랩은 쉽지만 내려올 때는 잡기 어렵습니다. 기사에게 대기를 부탁하거나 왕복 25만~35만 동으로 합의하세요.',
      ru: 'Наверх Grab вызывается легко, обратно — почти никак. Попросите водителя подождать или договоритесь о поездке туда-обратно за 250 000–350 000 ₫.',
    },
  },
  {
    id: 'hoi-an',
    featured: true,
    art: 'hoiAn',
    coords: [15.8801, 108.3380],
    entryVnd: 120_000,
    sources: ['hoiAnFee', 'airportTransfer'],
    name: { en: 'Hoi An Ancient Town', zh: '会安古镇', ko: '호이안 구시가지', ru: 'Старый город Хойан' },
    area: { en: '30 km south — the classic day trip', zh: '以南 30 公里——经典一日游', ko: '남쪽 30km, 대표적인 당일치기', ru: '30 км к югу — классическая поездка на день' },
    summary: {
      en: 'A UNESCO-listed trading port frozen in the 18th century: mustard-yellow shophouses, a Japanese covered bridge, and thousands of silk lanterns lit after dark. Technically a different city, practically an extension of any Da Nang trip.',
      zh: '被联合国教科文组织列入名录的古商港，时间停在 18 世纪：芥黄色的店屋、日本廊桥，入夜后数千盏丝绸灯笼齐亮。严格说是另一座城市，实际上是岘港行程的延伸。',
      ko: '유네스코에 등재된 18세기 무역항이 그대로 멈춰 있는 곳. 겨자색 상가 건물, 일본교, 해가 지면 켜지는 수천 개의 실크 등불. 엄밀히는 다른 도시지만 사실상 모든 다낭 일정의 연장선입니다.',
      ru: 'Внесённый в список ЮНЕСКО торговый порт, застывший в XVIII веке: горчично-жёлтые дома-лавки, японский крытый мост и тысячи шёлковых фонарей после заката. Формально другой город, фактически — продолжение любой поездки в Дананг.',
    },
    tip: {
      en: 'The 120,000₫ ticket buys entry to five heritage houses, not to the town itself — you can walk the streets without one. Come after 16:00: the day-tour coaches leave, the lanterns come on, and it becomes the place you saw in photos.',
      zh: '12 万越南盾的门票买的是五处古迹民居的参观权，不是进镇的权利——不买票也能逛街。16:00 之后来：旅游大巴散去，灯笼亮起，才是照片里的那个会安。',
      ko: '12만 동 티켓은 고가옥 다섯 곳 입장권이지 마을 입장료가 아닙니다. 티켓 없이도 거리는 걸을 수 있습니다. 16:00 이후에 가세요. 단체 관광버스가 빠지고 등불이 켜지면 사진에서 본 그곳이 됩니다.',
      ru: 'Билет за 120 000 ₫ даёт вход в пять исторических домов, а не в сам город — по улицам можно гулять и без него. Приезжайте после 16:00: экскурсионные автобусы уезжают, зажигаются фонари, и город становится тем, что вы видели на фото.',
    },
    entryNote: {
      en: 'Adults over 15. Children under 1.4 m about 50,000₫. Ticket valid 24 hours, bought at the yellow booths at town entrances.',
      zh: '15 岁以上成人票。身高 1.4 米以下儿童约 5 万越南盾。门票 24 小时有效，在镇口黄色售票亭购买。',
      ko: '만 15세 이상 성인 기준. 신장 1.4m 미만 어린이 약 5만 동. 티켓은 24시간 유효하며 마을 입구 노란 매표소에서 구입합니다.',
      ru: 'Взрослые старше 15 лет. Дети ниже 1,4 м — около 50 000 ₫. Билет действует 24 часа, продаётся в жёлтых будках у входов в город.',
    },
    hours: { en: 'Town always open; heritage houses 08:00–21:00', zh: '古镇全天开放；古迹民居 08:00–21:00', ko: '마을은 상시 개방, 고가옥은 08:00~21:00', ru: 'Город открыт всегда; исторические дома 08:00–21:00' },
    bestTime: { en: 'After 16:00, or the 14th of the lunar month', zh: '16:00 之后，或农历十四', ko: '16:00 이후 또는 음력 14일', ru: 'После 16:00 или в 14-й день лунного месяца' },
    timeNeeded: { en: 'Half day minimum; better overnight', zh: '至少半天；过夜更佳', ko: '최소 반나절, 1박이면 더 좋습니다', ru: 'Минимум полдня, лучше с ночёвкой' },
    gettingThere: {
      en: 'Grab 250,000–350,000₫, metered taxi 380,000–450,000₫, or a booked private transfer at a fixed price. Grab surges 1.5–2× in rain and between 17:00 and 19:00.',
      zh: 'Grab 25 万–35 万越南盾，打表出租车 38 万–45 万越南盾，或预订固定价私人接送。雨天及 17:00–19:00 期间 Grab 加价 1.5–2 倍。',
      ko: '그랩 25만~35만 동, 미터 택시 38만~45만 동, 또는 정액 전세 차량 예약. 비 올 때와 17:00~19:00 사이에는 그랩 요금이 1.5~2배로 오릅니다.',
      ru: 'Grab 250 000–350 000 ₫, такси по счётчику 380 000–450 000 ₫ или заранее заказанный трансфер по фиксированной цене. В дождь и с 17:00 до 19:00 Grab дорожает в 1,5–2 раза.',
    },
  },
  {
    id: 'hai-van-pass',
    art: 'haiVan',
    coords: [16.1990, 108.1290],
    entryVnd: null,
    sources: ['danangTransport'],
    name: { en: 'Hai Van Pass', zh: '海云关', ko: '하이번 고개', ru: 'Перевал Хайван' },
    area: { en: '25 km north, on the road to Hue', zh: '以北 25 公里，通往顺化路上', ko: '북쪽 25km, 후에 가는 길', ru: '25 км к северу, по дороге в Хюэ' },
    summary: {
      en: 'The mountain pass between Da Nang and Hue, with an old French and American bunker at the top and the coast falling away on both sides. Famous from Top Gear, and genuinely one of the great coastal roads.',
      zh: '连接岘港与顺化的山口，顶上留有法军与美军旧碉堡，两侧海岸线陡然铺开。因《Top Gear》成名，也确实是世界级的海岸公路之一。',
      ko: '다낭과 후에를 잇는 산길. 정상에는 프랑스군과 미군의 옛 벙커가 남아 있고 양쪽으로 해안이 펼쳐집니다. 톱기어로 유명해졌지만, 실제로도 손꼽히는 해안 도로입니다.',
      ru: 'Горный перевал между Данангом и Хюэ: наверху старый французский и американский бункер, по обе стороны обрывается побережье. Прославлен Top Gear и действительно одна из великих прибрежных дорог.',
    },
    tip: {
      en: 'The "easy rider" option — you ride pillion, a local drives, your luggage goes by van to Hue — costs around 1,000,000₫ and is the sane way to do this if you are not a confident rider. Cloud sits on the pass often; check before committing.',
      zh: '“easy rider”方案——你坐后座，当地车手驾驶，行李由面包车送往顺化——约 100 万越南盾，若你骑术不精，这是明智之选。山口常年云雾笼罩，出发前先查天气。',
      ko: '"이지 라이더" 방식(뒷자리에 타고 현지인이 운전, 짐은 밴으로 후에까지)은 약 100만 동이며, 라이딩에 자신 없다면 이쪽이 합리적입니다. 고개에는 구름이 자주 끼니 출발 전 확인하세요.',
      ru: 'Вариант easy rider — вы пассажиром, за рулём местный, багаж уезжает микроавтобусом в Хюэ — стоит около 1 000 000 ₫ и это разумный способ, если вы не уверены за рулём. Перевал часто в облаках, проверьте погоду заранее.',
    },
    hours: { en: 'Open road, always', zh: '公路全天开放', ko: '상시 통행 가능', ru: 'Дорога открыта всегда' },
    bestTime: { en: 'Morning, before the cloud builds', zh: '上午，云起之前', ko: '오전, 구름이 몰려오기 전', ru: 'Утром, пока не натянуло облака' },
    timeNeeded: { en: 'Half day, or en route to Hue', zh: '半天，或作为前往顺化途中', ko: '반나절 또는 후에 이동 중에', ru: 'Полдня или по пути в Хюэ' },
    gettingThere: {
      en: 'Motorbike, easy-rider pillion, or a private car that stops at the top. Trains and most buses take the tunnel and skip the view entirely.',
      zh: '骑摩托、坐 easy rider 后座，或包车在山顶停留。火车与多数巴士走隧道，完全看不到景色。',
      ko: '오토바이, 이지 라이더 뒷자리, 또는 정상에 서는 전세차. 기차와 대부분의 버스는 터널로 지나가 전망을 완전히 놓칩니다.',
      ru: 'Байк, пассажиром с easy rider или частная машина с остановкой наверху. Поезда и большинство автобусов идут через туннель и вида не дают вовсе.',
    },
  },
  {
    id: 'cham-museum',
    art: 'museum',
    coords: [16.0605, 108.2229],
    entryVnd: 60_000,
    sources: ['danangFees'],
    name: { en: 'Museum of Cham Sculpture', zh: '占婆雕刻博物馆', ko: '참 조각 박물관', ru: 'Музей чамской скульптуры' },
    area: { en: 'City centre, by the Dragon Bridge', zh: '市中心，龙桥旁', ko: '시내 중심, 드래곤 브릿지 옆', ru: 'Центр города, у Драконьего моста' },
    summary: {
      en: 'The world\'s best collection of Cham sandstone sculpture, in a French colonial building from 1915. The Champa kingdom ruled this coast for over a thousand years and this is what is left of it — and it is extraordinary.',
      zh: '世界上最好的占婆砂岩雕刻收藏，藏于 1915 年的法国殖民建筑内。占婆王国曾统治这片海岸逾千年，留存下来的就是这些——极为惊人。',
      ko: '1915년 프랑스 식민지 시대 건물에 자리한, 세계 최고의 참 사암 조각 컬렉션. 참파 왕국은 천 년 넘게 이 해안을 다스렸고 남은 것이 바로 이것입니다. 대단합니다.',
      ru: 'Лучшая в мире коллекция чамской скульптуры из песчаника во французском колониальном здании 1915 года. Королевство Champa правило этим побережьем больше тысячи лет — вот что от него осталось, и это поразительно.',
    },
    tip: {
      en: 'An hour here before the Dragon Bridge show makes a perfect evening, and it is air-conditioned when the afternoon gets unbearable. Closed Mondays — check before you walk over.',
      zh: '在龙桥表演前来此消磨一小时，是完美的傍晚安排；午后酷热难耐时这里还有空调。周一闭馆——出发前先确认。',
      ko: '드래곤 브릿지 쇼 전에 한 시간 들르면 저녁 일정이 완벽해집니다. 오후 더위가 견디기 힘들 때 에어컨도 있습니다. 월요일 휴관이니 걸어가기 전에 확인하세요.',
      ru: 'Час здесь перед шоу на Драконьем мосту складывает идеальный вечер, а ещё тут кондиционер, когда день становится невыносимым. По понедельникам закрыт — проверьте, прежде чем идти.',
    },
    entryNote: {
      en: 'Some sources list 20,000₫ for residents and students — bring ID if that applies to you.',
      zh: '部分来源显示本地居民与学生票 2 万越南盾——符合条件请携带证件。',
      ko: '일부 자료에는 거주자·학생 2만 동으로 안내됩니다. 해당된다면 신분증을 지참하세요.',
      ru: 'В части источников указано 20 000 ₫ для резидентов и студентов — возьмите документ, если это про вас.',
    },
    hours: { en: '07:30–11:00 and 13:00–17:00. Closed Mondays', zh: '07:30–11:00 及 13:00–17:00，周一闭馆', ko: '07:30~11:00, 13:00~17:00. 월요일 휴관', ru: '07:30–11:00 и 13:00–17:00. Понедельник — выходной' },
    bestTime: { en: 'Afternoon, before the bridge show', zh: '下午，龙桥表演之前', ko: '오후, 다리 쇼 전에', ru: 'Днём, перед шоу на мосту' },
    timeNeeded: { en: '1–1.5 hours', zh: '1–1.5 小时', ko: '1~1.5시간', ru: '1–1,5 часа' },
    gettingThere: {
      en: 'Walkable from the Han River waterfront; two minutes from the west end of the Dragon Bridge.',
      zh: '从韩江滨水区步行可达；距龙桥西端两分钟。',
      ko: '한강 수변에서 도보 가능. 드래곤 브릿지 서쪽 끝에서 2분.',
      ru: 'Пешком от набережной реки Хан; две минуты от западного конца Драконьего моста.',
    },
  },
  {
    id: 'han-market',
    art: 'market',
    coords: [16.0685, 108.2242],
    entryVnd: null,
    sources: ['danangFees', 'scams'],
    name: { en: 'Han Market', zh: '韩市场', ko: '한 시장', ru: 'Рынок Хан' },
    area: { en: 'City centre, west bank', zh: '市中心，西岸', ko: '시내 중심, 서쪽 강변', ru: 'Центр города, западный берег' },
    summary: {
      en: 'The city\'s main covered market: fabric and tailoring upstairs, dried seafood, coffee and fruit downstairs. Good for an hour of browsing and for buying coffee and cashews to take home.',
      zh: '全城主要的室内市场：楼上是布料与裁缝，楼下是干海产、咖啡与水果。适合逛上一小时，也适合买咖啡和腰果带回家。',
      ko: '시내 대표 실내 시장. 위층은 원단과 맞춤 재봉, 아래층은 건어물, 커피, 과일. 한 시간 둘러보기 좋고 커피와 캐슈넛을 사 가기에도 좋습니다.',
      ru: 'Главный крытый рынок города: наверху ткани и пошив, внизу сушёные морепродукты, кофе и фрукты. Хорош на час прогулки и чтобы увезти домой кофе и кешью.',
    },
    tip: {
      en: 'Everything is negotiable and the first price to a foreigner is routinely 2–3× the real one. Offer 40% and settle near 50–60%. Walking away works; it is expected, not rude.',
      zh: '一切都可以还价，给外国人的第一口价通常是实价的 2–3 倍。从四折还起，成交在五到六折之间。转身就走是有效的，这是惯例，并不失礼。',
      ko: '모든 가격은 흥정 대상이며, 외국인에게 부르는 첫 가격은 보통 실제의 2~3배입니다. 40%부터 부르고 50~60% 선에서 맺으세요. 돌아서 나오는 것도 통합니다. 무례한 게 아니라 예상된 행동입니다.',
      ru: 'Торговаться можно за всё, а первая цена для иностранца обычно в 2–3 раза выше реальной. Предлагайте 40% и сходитесь на 50–60%. Развернуться и уйти работает: это ожидаемо, а не грубо.',
    },
    hours: { en: '06:00–19:00 daily', zh: '每日 06:00–19:00', ko: '매일 06:00~19:00', ru: 'Ежедневно 06:00–19:00' },
    bestTime: { en: 'Early morning for food, any time for fabric', zh: '清早买吃的，布料随时', ko: '식재료는 이른 아침, 원단은 아무 때나', ru: 'Рано утром за едой, за тканями — в любое время' },
    timeNeeded: { en: '1 hour', zh: '1 小时', ko: '1시간', ru: '1 час' },
    gettingThere: {
      en: 'Central and walkable from anything on the west bank; 5 min Grab from the Dragon Bridge.',
      zh: '位置居中，西岸各处步行可达；从龙桥打 Grab 5 分钟。',
      ko: '서쪽 강변 어디서든 도보 가능. 드래곤 브릿지에서 그랩 5분.',
      ru: 'В центре, пешком от любой точки западного берега; 5 минут на Grab от Драконьего моста.',
    },
  },
];

export function getPlace(id: string): Place | undefined {
  return PLACES.find((p) => p.id === id);
}
