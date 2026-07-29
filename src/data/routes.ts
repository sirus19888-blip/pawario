import type { Localised } from '../i18n';
import type { SourceId } from './sources';

export type TransportMode = 'grab' | 'taxi' | 'bus' | 'train' | 'private' | 'plane' | 'walk';

export interface Route {
  id: string;
  kind: 'city' | 'intercity';
  from: Localised;
  to: Localised;
  /** 12Go url slugs. Omitted for city hops that are not bookable. */
  slug?: { from: string; to: string };
  distanceKm: number;
  duration: Localised;
  modes: TransportMode[];
  /** Price guidance in VND, adult, one way. */
  priceFrom: number;
  priceTo: number;
  note: Localised;
  sources: SourceId[];
  popular?: boolean;
}

export const ROUTES: Route[] = [
  // ─── Inside Da Nang ────────────────────────────────────────────────────────
  {
    id: 'airport-centre',
    kind: 'city',
    distanceKm: 3,
    modes: ['grab', 'taxi'],
    priceFrom: 60_000,
    priceTo: 90_000,
    sources: ['danangTransport', 'scams'],
    from: { en: 'Da Nang Airport (DAD)', zh: '岘港机场（DAD）', ko: '다낭 공항 (DAD)', ru: 'Аэропорт Дананга (DAD)' },
    to: { en: 'City centre', zh: '市中心', ko: '시내 중심', ru: 'Центр города' },
    duration: { en: '10–15 min', zh: '10–15 分钟', ko: '10~15분', ru: '10–15 мин' },
    note: {
      en: 'The airport is genuinely inside the city — this is a short, cheap ride. Anyone quoting you 300,000₫ for it is testing you.',
      zh: '机场就在城内——这是一段又短又便宜的路。有人开价 30 万越南盾，那是在试探你。',
      ko: '공항은 사실상 시내 안에 있습니다. 짧고 저렴한 거리입니다. 30만 동을 부른다면 당신을 떠보는 겁니다.',
      ru: 'Аэропорт находится буквально в черте города — поездка короткая и дешёвая. Кто называет 300 000 ₫, тот вас проверяет.',
    },
  },
  {
    id: 'airport-beach',
    kind: 'city',
    distanceKm: 6,
    modes: ['grab', 'taxi'],
    priceFrom: 80_000,
    priceTo: 120_000,
    sources: ['danangTransport'],
    from: { en: 'Da Nang Airport (DAD)', zh: '岘港机场（DAD）', ko: '다낭 공항 (DAD)', ru: 'Аэропорт Дананга (DAD)' },
    to: { en: 'My Khe beach hotels', zh: '美溪海滩酒店区', ko: '미케 비치 호텔가', ru: 'Отели на пляже Мыкхе' },
    duration: { en: '15–20 min', zh: '15–20 分钟', ko: '15~20분', ru: '15–20 мин' },
    note: {
      en: 'Most beach hotels offer a fixed-price pickup for roughly the same money and no queue. Worth asking when you book the room.',
      zh: '多数海滩酒店提供价格相近的固定价接机，还不用排队。订房时值得问一句。',
      ko: '대부분의 해변 호텔이 비슷한 가격에 정액 픽업을 제공하며 줄을 설 필요도 없습니다. 객실 예약할 때 물어볼 만합니다.',
      ru: 'Большинство пляжных отелей предлагают встречу по фиксированной цене примерно за те же деньги и без очереди. Спросите при бронировании номера.',
    },
  },
  {
    id: 'centre-marble',
    kind: 'city',
    distanceKm: 9,
    modes: ['grab', 'taxi'],
    priceFrom: 80_000,
    priceTo: 120_000,
    sources: ['danangTransport'],
    from: { en: 'City centre', zh: '市中心', ko: '시내 중심', ru: 'Центр города' },
    to: { en: 'Marble Mountains', zh: '五行山', ko: '마블 마운틴', ru: 'Мраморные горы' },
    duration: { en: '15 min', zh: '15 分钟', ko: '15분', ru: '15 мин' },
    note: {
      en: 'On the Hoi An road, so it costs almost nothing to add as a stop on the way there.',
      zh: '正在前往会安的路上，顺路停一站几乎不增加费用。',
      ko: '호이안 가는 길목이라 가는 길에 들르면 추가 비용이 거의 없습니다.',
      ru: 'Стоит на дороге в Хойан, так что заезд по пути почти ничего не добавляет к цене.',
    },
  },
  {
    id: 'centre-bana',
    kind: 'city',
    distanceKm: 35,
    modes: ['grab', 'private'],
    priceFrom: 350_000,
    priceTo: 900_000,
    sources: ['danangTransport'],
    from: { en: 'City centre', zh: '市中心', ko: '시내 중심', ru: 'Центр города' },
    to: { en: 'Ba Na Hills cable car', zh: '巴拿山缆车站', ko: '바나힐 케이블카', ru: 'Канатная дорога Бана Хиллс' },
    duration: { en: '45–60 min', zh: '45–60 分钟', ko: '45~60분', ru: '45–60 мин' },
    note: {
      en: 'One-way Grab is around 350,000₫, but finding one back down in the evening is hard. A car with a waiting driver for the day is 700,000–900,000₫ and removes the problem.',
      zh: '单程 Grab 约 35 万越南盾，但傍晚很难在山上叫到车。包车含司机等候全天 70 万–90 万越南盾，直接解决这个问题。',
      ko: '편도 그랩은 약 35만 동이지만 저녁에 내려올 차를 잡기는 어렵습니다. 기사 대기 포함 하루 전세차 70만~90만 동이면 이 문제가 사라집니다.',
      ru: 'Grab в одну сторону — около 350 000 ₫, но вечером уехать обратно сложно. Машина с ожидающим водителем на день стоит 700 000–900 000 ₫ и снимает проблему.',
    },
  },

  // ─── Leaving Da Nang ───────────────────────────────────────────────────────
  {
    id: 'danang-hoian',
    kind: 'intercity',
    popular: true,
    slug: { from: 'da-nang', to: 'hoi-an' },
    distanceKm: 30,
    modes: ['grab', 'taxi', 'bus', 'private'],
    priceFrom: 250_000,
    priceTo: 450_000,
    sources: ['airportTransfer', 'scams'],
    from: { en: 'Da Nang', zh: '岘港', ko: '다낭', ru: 'Дананг' },
    to: { en: 'Hoi An', zh: '会安', ko: '호이안', ru: 'Хойан' },
    duration: { en: '30–45 min', zh: '30–45 分钟', ko: '30~45분', ru: '30–45 мин' },
    note: {
      en: 'Grab 250,000–350,000₫, metered taxi 380,000–450,000₫. Grab surges 1.5–2× in rain and 17:00–19:00, which is exactly when everyone goes. A pre-booked transfer locks the price.',
      zh: 'Grab 25 万–35 万，打表出租 38 万–45 万越南盾。雨天与 17:00–19:00 期间 Grab 加价 1.5–2 倍，而那正是人人出发的时段。提前预订可锁定价格。',
      ko: '그랩 25만~35만 동, 미터 택시 38만~45만 동. 비 올 때와 17:00~19:00에는 그랩이 1.5~2배로 오르는데, 하필 모두가 이동하는 시간대입니다. 사전 예약 트랜스퍼는 가격을 고정해 줍니다.',
      ru: 'Grab 250 000–350 000 ₫, такси по счётчику 380 000–450 000 ₫. В дождь и с 17:00 до 19:00 Grab дорожает в 1,5–2 раза — а едут все именно тогда. Заранее заказанный трансфер фиксирует цену.',
    },
  },
  {
    id: 'danang-hue',
    kind: 'intercity',
    popular: true,
    slug: { from: 'da-nang', to: 'hue' },
    distanceKm: 100,
    modes: ['train', 'bus', 'private'],
    priceFrom: 83_000,
    priceTo: 300_000,
    sources: ['hueTrain'],
    from: { en: 'Da Nang', zh: '岘港', ko: '다낭', ru: 'Дананг' },
    to: { en: 'Hue', zh: '顺化', ko: '후에', ru: 'Хюэ' },
    duration: { en: '2.5–4 h', zh: '2.5–4 小时', ko: '2.5~4시간', ru: '2,5–4 ч' },
    note: {
      en: 'Take the train, not the bus. Seats from 83,000₫, sleeper up to 274,000₫, and the line runs along the coast and over Hai Van — it is one of the best rail journeys in Asia. Buses cost more (150,000–300,000₫) and use the tunnel.',
      zh: '坐火车，别坐巴士。座位票 8.3 万起，卧铺至 27.4 万越南盾，铁路沿海岸线翻越海云关——这是亚洲最美的铁路旅程之一。巴士反而更贵（15 万–30 万），而且走隧道。',
      ko: '버스 말고 기차를 타세요. 좌석 8만 3천 동부터, 침대칸 최대 27만 4천 동. 노선이 해안을 따라 하이번을 넘어가는 아시아 최고의 기차 여행 중 하나입니다. 버스는 더 비싸고(15만~30만 동) 터널로 갑니다.',
      ru: 'Берите поезд, не автобус. Сидячие от 83 000 ₫, спальные до 274 000 ₫, а дорога идёт вдоль побережья через Хайван — одно из лучших железнодорожных путешествий в Азии. Автобусы дороже (150 000–300 000 ₫) и идут через туннель.',
    },
  },
  {
    id: 'danang-hanoi',
    kind: 'intercity',
    popular: true,
    slug: { from: 'da-nang', to: 'hanoi' },
    distanceKm: 790,
    modes: ['train', 'plane', 'bus'],
    priceFrom: 400_000,
    priceTo: 1_500_000,
    sources: ['sleeperTrain'],
    from: { en: 'Da Nang', zh: '岘港', ko: '다낭', ru: 'Дананг' },
    to: { en: 'Hanoi', zh: '河内', ko: '하노이', ru: 'Ханой' },
    duration: { en: '16 h by train, 1h20 by air', zh: '火车 16 小时，飞机 1 小时 20 分', ko: '기차 16시간, 항공 1시간 20분', ru: '16 ч поездом, 1 ч 20 мин самолётом' },
    note: {
      en: 'The overnight sleeper saves a hotel night and is an experience in itself; book a soft-sleeper 4-berth cabin, not a 6-berth. If time matters more than experience, fly.',
      zh: '夜班卧铺能省一晚住宿，本身也是一种体验；订软卧四人间，别订六人间。若时间比体验重要，就坐飞机。',
      ko: '야간 침대열차는 호텔 하룻밤을 아껴 주고 그 자체로 하나의 경험입니다. 6인실 말고 4인 소프트 슬리퍼를 예약하세요. 경험보다 시간이 중요하다면 비행기를 타세요.',
      ru: 'Ночной поезд экономит ночь в отеле и сам по себе впечатление; берите мягкое купе на 4 места, а не на 6. Если время важнее впечатлений — летите.',
    },
  },
  {
    id: 'danang-hcmc',
    kind: 'intercity',
    slug: { from: 'da-nang', to: 'ho-chi-minh-city' },
    distanceKm: 960,
    modes: ['plane', 'train'],
    priceFrom: 500_000,
    priceTo: 1_800_000,
    sources: ['sleeperTrain'],
    from: { en: 'Da Nang', zh: '岘港', ko: '다낭', ru: 'Дананг' },
    to: { en: 'Ho Chi Minh City', zh: '胡志明市', ko: '호치민시', ru: 'Хошимин' },
    duration: { en: '1h30 by air, 17–20 h by train', zh: '飞机 1 小时 30 分，火车 17–20 小时', ko: '항공 1시간 30분, 기차 17~20시간', ru: '1 ч 30 мин самолётом, 17–20 ч поездом' },
    note: {
      en: 'Fly this one. The train is scenic in parts but 20 hours is a lot of hours, and budget flights are often cheaper than a sleeper berth.',
      zh: '这段坐飞机。火车部分路段风景不错，但 20 小时实在太长，而且廉价航班往往比卧铺还便宜。',
      ko: '이 구간은 비행기로 가세요. 기차도 구간에 따라 경치가 좋지만 20시간은 너무 깁니다. 저가 항공이 침대칸보다 쌀 때도 많습니다.',
      ru: 'Здесь — самолёт. Поезд местами живописен, но двадцать часов есть двадцать часов, а лоукостеры часто дешевле спального места.',
    },
  },
  {
    id: 'danang-phongnha',
    kind: 'intercity',
    slug: { from: 'da-nang', to: 'phong-nha' },
    distanceKm: 300,
    modes: ['bus', 'train', 'private'],
    priceFrom: 250_000,
    priceTo: 600_000,
    sources: ['sleeperTrain'],
    from: { en: 'Da Nang', zh: '岘港', ko: '다낭', ru: 'Дананг' },
    to: { en: 'Phong Nha caves', zh: '风牙洞', ko: '퐁냐 동굴', ru: 'Пещеры Фонгня' },
    duration: { en: '6–8 h', zh: '6–8 小时', ko: '6~8시간', ru: '6–8 ч' },
    note: {
      en: 'The world\'s largest caves, and far less visited than they deserve. A long haul from Da Nang but the single best add-on if you have three spare days.',
      zh: '世界最大的洞穴群，游客却远少于它应得的。从岘港过去路途遥远，但若你有三天空档，这是最值得的加游。',
      ko: '세계 최대 규모의 동굴이면서 받아 마땅한 것보다 훨씬 덜 알려진 곳. 다낭에서는 멀지만 사흘이 남는다면 최고의 추가 일정입니다.',
      ru: 'Крупнейшие пещеры мира, куда ездят куда меньше, чем они заслуживают. От Дананга далеко, но если есть три свободных дня — лучшее дополнение к маршруту.',
    },
  },
  {
    id: 'danang-nhatrang',
    kind: 'intercity',
    slug: { from: 'da-nang', to: 'nha-trang' },
    distanceKm: 530,
    modes: ['train', 'bus', 'plane'],
    priceFrom: 300_000,
    priceTo: 900_000,
    sources: ['sleeperTrain'],
    from: { en: 'Da Nang', zh: '岘港', ko: '다낭', ru: 'Дананг' },
    to: { en: 'Nha Trang', zh: '芽庄', ko: '나트랑', ru: 'Нячанг' },
    duration: { en: '9–11 h', zh: '9–11 小时', ko: '9~11시간', ru: '9–11 ч' },
    note: {
      en: 'An overnight train that arrives in time for breakfast. Popular with Russian-speaking travellers, so menus and signage south of here get noticeably more Cyrillic.',
      zh: '夜班火车，早餐时分抵达。这条线深受俄语游客欢迎，往南菜单和标识上的西里尔字母明显变多。',
      ko: '아침 식사 시간에 맞춰 도착하는 야간열차. 러시아어권 여행자에게 인기가 많아, 이 남쪽으로는 메뉴판과 표지판에 키릴 문자가 눈에 띄게 늘어납니다.',
      ru: 'Ночной поезд, приходит как раз к завтраку. Направление популярно у русскоязычных туристов, поэтому южнее в меню и на вывесках заметно прибавляется кириллицы.',
    },
  },
];

export const CITY_ROUTES = ROUTES.filter((r) => r.kind === 'city');
export const INTERCITY_ROUTES = ROUTES.filter((r) => r.kind === 'intercity');
