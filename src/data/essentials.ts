import type { Localised } from '../i18n';
import type { SourceId } from './sources';

export interface EmergencyNumber {
  id: string;
  number: string;
  label: Localised;
  note?: Localised;
}

export const EMERGENCY: EmergencyNumber[] = [
  {
    id: 'police',
    number: '113',
    label: { en: 'Police', zh: '报警', ko: '경찰', ru: 'Полиция' },
    note: {
      en: 'Operators in Da Nang may speak basic English. Have your address written in Vietnamese.',
      zh: '岘港接线员可能会基本英语。请把地址写成越南语备用。',
      ko: '다낭 상담원은 기초 영어가 가능할 수 있습니다. 주소를 베트남어로 적어 두세요.',
      ru: 'Операторы в Дананге могут говорить на базовом английском. Держите адрес записанным по-вьетнамски.',
    },
  },
  {
    id: 'ambulance',
    number: '115',
    label: { en: 'Ambulance', zh: '急救', ko: '구급차', ru: 'Скорая помощь' },
    note: {
      en: 'For anything serious, a Grab to Vinmec or Family Medical Practice is often faster than waiting.',
      zh: '遇到严重情况，打 Grab 去 Vinmec 或 Family Medical Practice 往往比等救护车更快。',
      ko: '심각한 상황이라면 그랩으로 빈멕이나 패밀리 메디컬 프랙티스에 가는 편이 기다리는 것보다 빠를 때가 많습니다.',
      ru: 'При серьёзной ситуации доехать на Grab до Vinmec или Family Medical Practice часто быстрее, чем ждать.',
    },
  },
  {
    id: 'fire',
    number: '114',
    label: { en: 'Fire', zh: '火警', ko: '소방', ru: 'Пожарная' },
  },
  {
    id: 'vinmec',
    number: '+84 236 3711 111',
    label: {
      en: 'Vinmec Da Nang International Hospital — 24 h',
      zh: 'Vinmec 岘港国际医院——24 小时',
      ko: '빈멕 다낭 국제병원 — 24시간',
      ru: 'Международная больница Vinmec Дананг — круглосуточно',
    },
    note: {
      en: '30/4 Street, Hai Chau District. English-speaking, used to treating travellers and to dealing with insurers.',
      zh: '海洲郡 30/4 街。有英语服务，熟悉接待外国游客与保险对接。',
      ko: '하이쩌우군 30/4 거리. 영어가 통하고 여행자 진료와 보험 처리에 익숙합니다.',
      ru: 'Улица 30/4, район Хайтяу. Говорят по-английски, привыкли лечить туристов и работать со страховыми.',
    },
  },
];

export interface EssentialCard {
  id: string;
  icon: string;
  title: Localised;
  body: Localised;
  sources: SourceId[];
  /** Rendered as a red-bordered warning rather than a neutral card. */
  warning?: boolean;
}

export const ESSENTIALS: EssentialCard[] = [
  {
    id: 'money-cards',
    icon: '💳',
    sources: ['danangTransport'],
    title: { en: 'Cash still rules', zh: '现金依然为王', ko: '아직은 현금이 우선', ru: 'Наличные всё ещё главные' },
    body: {
      en: 'Big hotels, malls and chain restaurants take cards. Street food, markets, most cafés and every motorbike-taxi do not. Carry 500,000–1,000,000₫ in small notes. ATMs are everywhere; withdraw the maximum each time because most charge a flat fee per withdrawal, not a percentage.',
      zh: '大酒店、商场与连锁餐厅收卡。街头小吃、市场、多数咖啡馆和所有摩的都不收。随身带 50 万–100 万越南盾的小面额现钞。ATM 遍地都是；每次取最大额度，因为多数按笔收固定手续费而非按比例。',
      ko: '큰 호텔, 쇼핑몰, 체인 레스토랑은 카드를 받습니다. 길거리 음식, 시장, 대부분의 카페, 모든 오토바이 택시는 받지 않습니다. 소액권으로 50만~100만 동을 지니세요. ATM은 어디에나 있고, 대부분 비율이 아니라 건당 정액 수수료라 한 번에 최대 금액을 뽑는 편이 낫습니다.',
      ru: 'Крупные отели, торговые центры и сетевые рестораны принимают карты. Уличная еда, рынки, большинство кафе и все мототакси — нет. Держите при себе 500 000–1 000 000 ₫ мелкими купюрами. Банкоматы повсюду; снимайте максимум за раз, потому что комиссия обычно фиксированная за операцию, а не в процентах.',
    },
  },
  {
    id: 'money-russian',
    icon: '🏦',
    warning: true,
    sources: ['danangTransport'],
    title: {
      en: 'Russian-issued cards do not work',
      zh: '俄罗斯发行的银行卡无法使用',
      ko: '러시아 발행 카드는 사용 불가',
      ru: 'Карты российских банков не работают',
    },
    body: {
      en: 'Visa and Mastercard issued by Russian banks are declined at Vietnamese ATMs and terminals, and Mir is not accepted. Russian visitors should bring US dollars or euros in cash and change them locally — gold shops and licensed exchange counters give better rates than the airport or hotels. Bring more than you think you need; there is no fallback if you run out.',
      zh: '俄罗斯银行发行的 Visa 与 Mastercard 在越南的 ATM 和 POS 机上会被拒绝，Mir 卡也不受理。俄罗斯游客应携带美元或欧元现金在当地兑换——金店和持牌兑换点的汇率优于机场和酒店。带的钱要比预估多；一旦花光没有退路。',
      ko: '러시아 은행이 발행한 비자·마스터카드는 베트남 ATM과 결제 단말기에서 거절되며, 미르(Mir) 카드도 받지 않습니다. 러시아 여행자는 미국 달러나 유로 현금을 가져와 현지에서 환전하세요. 금은방과 허가된 환전소가 공항이나 호텔보다 환율이 좋습니다. 예상보다 넉넉히 준비하세요. 떨어지면 대안이 없습니다.',
      ru: 'Visa и Mastercard российских банков не принимаются вьетнамскими банкоматами и терминалами, «Мир» тоже не работает. Везите наличные доллары или евро и меняйте на месте — ювелирные лавки и лицензированные обменники дают курс лучше, чем аэропорт или отели. Берите с запасом: если деньги закончатся, запасного варианта нет.',
    },
  },
  {
    id: 'scam-grab',
    icon: '🚕',
    warning: true,
    sources: ['scams', 'safety'],
    title: { en: 'The fake Grab driver', zh: '假 Grab 司机', ko: '가짜 그랩 기사', ru: 'Поддельный водитель Grab' },
    body: {
      en: 'The most reported scam at Da Nang airport: someone approaches as you look at your phone, claims to be your Grab, gets you in the car, then demands up to ten times the fare in cash on arrival. Before you get in, match the plate, the car model and the driver\'s photo against the app. If any one of the three is wrong, walk away. A real Grab driver will never ask you to cancel the app booking and pay cash instead.',
      zh: '岘港机场被举报最多的骗局：你正低头看手机时有人上前，声称是你的 Grab 司机，把你带上车，抵达后索要高达十倍的现金车费。上车前，务必核对车牌、车型与司机照片是否与 App 一致。三者有一项对不上就走开。真正的 Grab 司机绝不会要求你取消 App 订单改付现金。',
      ko: '다낭 공항에서 가장 많이 신고되는 사기입니다. 휴대폰을 보고 있으면 누군가 다가와 당신의 그랩이라고 주장하며 차에 태운 뒤, 도착해서 요금의 최대 열 배를 현금으로 요구합니다. 타기 전에 번호판, 차종, 기사 사진을 앱과 대조하세요. 셋 중 하나라도 다르면 그냥 지나치세요. 진짜 그랩 기사는 절대 앱 예약을 취소하고 현금으로 내라고 하지 않습니다.',
      ru: 'Самый частый развод в аэропорту Дананга: пока вы смотрите в телефон, к вам подходят, представляются вашим Grab, сажают в машину, а по приезде требуют наличными до десяти раз больше. Перед посадкой сверьте номер, модель машины и фото водителя с приложением. Если не совпадает хоть одно — уходите. Настоящий водитель Grab никогда не попросит отменить заказ в приложении и заплатить наличными.',
    },
  },
  {
    id: 'scam-meter',
    icon: '📟',
    sources: ['scams'],
    title: { en: 'The broken meter', zh: '“计价器坏了”', ko: '"미터기가 고장났어요"', ru: '«Счётчик сломан»' },
    body: {
      en: 'A driver says the meter is broken and offers a flat, inflated price. Use Grab, or stick to Mai Linh (green) and Vinasun (white) taxis and confirm the meter is running before you move. If the meter does not start, get out — you are still at the kerb and it costs you nothing.',
      zh: '司机说计价器坏了，然后开出一个虚高的一口价。用 Grab，或只坐 Mai Linh（绿色）和 Vinasun（白色）出租车，并在开动前确认计价器已启动。若计价器不走，直接下车——你还在路边，不会有任何损失。',
      ko: '기사가 미터기가 고장 났다며 부풀린 정액 요금을 제시합니다. 그랩을 쓰거나 마이린(초록)·비나선(흰색) 택시만 타고, 출발 전에 미터기가 작동하는지 확인하세요. 미터기가 안 켜지면 내리세요. 아직 길가이니 아무 손해도 없습니다.',
      ru: 'Водитель говорит, что счётчик сломан, и предлагает завышенную фиксированную цену. Пользуйтесь Grab или садитесь только в такси Mai Linh (зелёные) и Vinasun (белые), убедившись, что счётчик включён до начала поездки. Не включился — выходите: вы ещё у обочины, это ничего не стоит.',
    },
  },
  {
    id: 'health-food',
    icon: '🍜',
    sources: ['safety'],
    title: { en: 'Eating without regret', zh: '放心吃', ko: '탈 없이 먹기', ru: 'Есть без последствий' },
    body: {
      en: 'Street food in Da Nang is generally safe and it is the best food in the city — the rule is to eat where there is a queue of locals and high turnover. Drink bottled or filtered water only; ice in established places is factory-made and fine. Bring rehydration salts, and know that most stomach upsets here are a 24-hour problem, not a trip-ending one.',
      zh: '岘港的街头小吃总体安全，也是全城最好吃的——原则是挑本地人排队、翻台快的摊子。只喝瓶装水或过滤水；正规店里的冰块是工厂制冰，可以放心。带上补液盐；这里绝大多数肠胃不适是 24 小时的小麻烦，不会毁掉行程。',
      ko: '다낭의 길거리 음식은 대체로 안전하고, 시내에서 가장 맛있습니다. 원칙은 현지인이 줄 서 있고 회전이 빠른 곳에서 먹는 것. 물은 생수나 정수된 물만 드세요. 자리 잡은 가게의 얼음은 공장제라 괜찮습니다. 경구수액염을 챙기시고, 여기서 배탈은 대부분 24시간이면 지나가지 여행을 망치지는 않습니다.',
      ru: 'Уличная еда в Дананге в целом безопасна и при этом лучшая в городе — правило простое: ешьте там, где очередь из местных и быстрый оборот. Пейте только бутилированную или фильтрованную воду; лёд в нормальных заведениях заводской и безопасен. Возьмите регидратационные соли и помните: расстройство желудка здесь обычно история на сутки, а не конец поездки.',
    },
  },
  {
    id: 'health-insurance',
    icon: '🏥',
    sources: ['vinmec', 'safety'],
    title: { en: 'Insurance and motorbikes', zh: '保险与摩托车', ko: '보험과 오토바이', ru: 'Страховка и байки' },
    body: {
      en: 'Read the motorbike clause in your travel insurance before you rent one. Most policies void all motorbike cover unless you hold a licence valid in Vietnam — which for most visitors means an International Driving Permit of the 1968 Vienna Convention type, plus a home motorcycle licence. Riding without it means an accident is entirely on you, and hospital bills at international clinics are not small.',
      zh: '租摩托车前，先读旅行保险中的摩托车条款。多数保单在你不持有越南认可的驾照时完全免除摩托车责任——对大多数游客而言，这意味着需要《1968 年维也纳公约》类型的国际驾照，外加本国摩托车驾照。没有它就上路，事故后果全部自负，而国际诊所的医疗费并不便宜。',
      ko: '오토바이를 빌리기 전에 여행자 보험의 오토바이 조항을 읽어 보세요. 대부분의 보험은 베트남에서 유효한 면허가 없으면 오토바이 관련 보장을 전부 무효로 합니다. 대다수 방문객에게 이는 1968년 빈 협약 방식의 국제운전면허증과 본국 이륜차 면허를 함께 뜻합니다. 없이 타다 사고가 나면 전적으로 본인 부담이고, 국제 병원 진료비는 결코 적지 않습니다.',
      ru: 'Прочитайте пункт про мотоциклы в страховке до того, как возьмёте байк. Большинство полисов полностью снимают покрытие, если у вас нет действительных во Вьетнаме прав — а для большинства это международное водительское удостоверение образца Венской конвенции 1968 года плюс домашняя категория на мотоцикл. Без них авария целиком ваша проблема, а счета в международных клиниках немаленькие.',
    },
  },
  {
    id: 'etiquette',
    icon: '🙏',
    sources: ['safety'],
    title: { en: 'Small things that matter', zh: '一些小事很重要', ko: '사소하지만 중요한 것들', ru: 'Мелочи, которые важны' },
    body: {
      en: 'Cover shoulders and knees at pagodas, and take your shoes off where you see others have. Do not touch anyone\'s head, and do not point your feet at an altar or a person. Hand things over with both hands or with your right hand supported at the elbow. Public anger loses you the argument here — staying calm and smiling gets things resolved far faster.',
      zh: '进寺庙请遮住肩膀与膝盖，看到别人脱鞋的地方就脱鞋。不要触碰他人头部，不要把脚对着神龛或他人。递东西用双手，或用右手并以左手托住手肘。在这里公开发火只会让你输掉这场交涉——保持冷静和微笑，事情解决得快得多。',
      ko: '사원에서는 어깨와 무릎을 가리고, 다른 사람들이 신을 벗은 곳에서는 함께 벗으세요. 남의 머리를 만지지 말고, 제단이나 사람을 향해 발을 두지 마세요. 물건은 두 손으로, 또는 왼손으로 오른쪽 팔꿈치를 받치고 건네세요. 여기서 공개적으로 화를 내면 그 협상은 집니다. 침착하게 웃는 편이 훨씬 빨리 해결됩니다.',
      ru: 'В пагодах прикрывайте плечи и колени, разувайтесь там, где разулись остальные. Не трогайте никого по голове и не направляйте ступни на алтарь или на человека. Передавайте вещи двумя руками или правой, придерживая локоть левой. Публичный гнев здесь означает, что спор вы проиграли: спокойствие и улыбка решают вопросы куда быстрее.',
    },
  },
  {
    id: 'weather',
    icon: '🌦️',
    sources: ['danangTransport'],
    title: { en: 'When to come', zh: '何时来', ko: '언제 갈까', ru: 'Когда ехать' },
    body: {
      en: 'February to May is the sweet spot: dry, warm, swimmable, not yet brutal. June to August is hot (35°C+) and packed with domestic holidaymakers. September to December is the rain and typhoon season — flights get cancelled and the sea turns rough, but hotel prices halve. January is cool and grey by local standards, and pleasant for everything except the beach.',
      zh: '2 月至 5 月最佳：干燥、温暖、适合下海，还没到酷热。6 月至 8 月炎热（35°C 以上），且挤满国内度假人潮。9 月至 12 月是雨季与台风季——航班可能取消、海况变差，但酒店价格腰斩。1 月按当地标准算凉且阴，除了下海之外都很宜人。',
      ko: '2월부터 5월이 최적기입니다. 건조하고 따뜻하며 수영도 되고 아직 혹독하지 않습니다. 6~8월은 덥고(35도 이상) 내국인 휴가객으로 붐빕니다. 9~12월은 우기와 태풍철로 항공편이 결항되고 바다가 거칠어지지만 호텔 값은 절반이 됩니다. 1월은 현지 기준으로 서늘하고 흐리며, 해수욕만 빼면 지내기 좋습니다.',
      ru: 'С февраля по май — лучшее время: сухо, тепло, можно купаться и ещё не изнуряюще жарко. С июня по август жарко (35 °C и выше) и полно вьетнамских отдыхающих. С сентября по декабрь — дожди и тайфуны: рейсы отменяют, море штормит, зато отели дешевеют вдвое. Январь по местным меркам прохладный и серый, приятный для всего, кроме пляжа.',
    },
  },
  {
    id: 'visa',
    icon: '🛂',
    sources: ['visa'],
    title: { en: 'Visa, in one paragraph', zh: '签证，一段话说清', ko: '비자, 한 문단 요약', ru: 'Виза в одном абзаце' },
    body: {
      en: 'South Korean citizens enter visa-free for 30 days. Russian citizens enter visa-free for 45 days. Chinese citizens are not on the exemption list and should apply for the e-visa at evisa.gov.vn — allow 5–7 working days and expect up to 90 days validity. Everyone needs a passport valid at least six months beyond arrival. Apply only through evisa.gov.vn; the lookalike sites that rank above it in search results charge you extra for nothing.',
      zh: '韩国公民免签 30 天。俄罗斯公民免签 45 天。中国公民不在免签名单内，应通过 evisa.gov.vn 申请电子签证——预留 5–7 个工作日，有效期最长可达 90 天。所有人的护照自入境日起须至少有 6 个月有效期。务必只通过 evisa.gov.vn 申请；搜索结果里排在它前面的仿冒站点只会多收你钱而不提供任何额外服务。',
      ko: '대한민국 국민은 30일 무비자 입국이 가능합니다. 러시아 국민은 45일 무비자입니다. 중국 국민은 면제 대상이 아니므로 evisa.gov.vn에서 전자비자를 신청해야 하며, 영업일 기준 5~7일이 걸리고 최대 90일까지 유효합니다. 모두 입국일로부터 최소 6개월 이상 남은 여권이 필요합니다. 반드시 evisa.gov.vn에서만 신청하세요. 검색 결과에서 그 위에 뜨는 유사 사이트들은 아무것도 더 해 주지 않으면서 수수료만 더 받습니다.',
      ru: 'Гражданам Южной Кореи — без визы 30 дней. Гражданам России — без визы 45 дней. Граждане Китая в список освобождённых не входят и оформляют электронную визу на evisa.gov.vn: закладывайте 5–7 рабочих дней, срок действия до 90 дней. Всем нужен паспорт, действительный минимум полгода после въезда. Подавайтесь только через evisa.gov.vn — сайты-двойники, которые стоят выше в поиске, берут лишние деньги ни за что.',
    },
  },
];
