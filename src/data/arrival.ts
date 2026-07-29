import type { Localised } from '../i18n';
import type { SourceId } from './sources';

export interface ArrivalStep {
  id: string;
  icon: string;
  title: Localised;
  body: Localised;
  /** Which call-to-action the step ends with, if any. */
  action?: 'esim' | 'transport' | 'money';
  sources: SourceId[];
}

/**
 * The first-hour checklist. Order matters: data before you need a ride,
 * a ride before you need cash, cash before you meet your first street stall.
 */
export const ARRIVAL_STEPS: ArrivalStep[] = [
  {
    id: 'connect',
    icon: '📶',
    action: 'esim',
    sources: ['sailyVietnam'],
    title: {
      en: 'Get data before you leave the terminal',
      zh: '走出航站楼前先联网',
      ko: '터미널을 나서기 전에 데이터부터',
      ru: 'Подключите интернет до выхода из терминала',
    },
    body: {
      en: 'Without data you cannot call a Grab, and without a Grab you are negotiating with whoever approaches you — which is exactly the situation the airport touts are waiting for. An eSIM activated on the plane solves this before you land. Airport SIM counters work too, at roughly 200,000–300,000₫ and a queue.',
      zh: '没有网络就叫不到 Grab，叫不到 Grab 就只能和主动上前的人讨价还价——而这正是机场拉客者等的局面。在飞机上激活 eSIM，落地前就解决了。机场 SIM 卡柜台也行，约 20 万–30 万越南盾，外加排队。',
      ko: '데이터가 없으면 그랩을 부를 수 없고, 그랩이 없으면 다가오는 사람과 흥정해야 합니다. 공항 호객꾼들이 노리는 상황이 정확히 그것입니다. 비행기에서 eSIM을 활성화하면 착륙 전에 해결됩니다. 공항 SIM 카운터도 가능하며 대략 20만~30만 동에 줄서기가 따라옵니다.',
      ru: 'Без интернета вы не вызовете Grab, а без Grab вы торгуетесь с тем, кто первым подошёл, — именно этого зазывалы в аэропорту и ждут. eSIM, активированный ещё в самолёте, снимает вопрос до посадки. Стойки с SIM в аэропорту тоже работают: примерно 200 000–300 000 ₫ плюс очередь.',
    },
  },
  {
    id: 'cash',
    icon: '💵',
    action: 'money',
    sources: ['danangTransport'],
    title: {
      en: 'Get some cash, but not at the first counter',
      zh: '取点现金，但别在第一个柜台',
      ko: '현금을 조금, 단 첫 번째 창구는 피하세요',
      ru: 'Снимите наличные, но не в первой же кассе',
    },
    body: {
      en: 'Airport exchange counters give poor rates. Withdraw 1,000,000–2,000,000₫ from an airport ATM to get moving, then change money properly in the city. Ask the machine for the largest amount you are comfortable with — most Vietnamese ATMs charge a flat fee per withdrawal, so several small ones cost you real money.',
      zh: '机场兑换柜台汇率很差。先在机场 ATM 取 100 万–200 万越南盾应急，进城后再正经换汇。在你能接受的范围内一次取多些——多数越南 ATM 按笔收取固定手续费，分多次小额取会实打实地多花钱。',
      ko: '공항 환전 창구는 환율이 나쁩니다. 우선 공항 ATM에서 100만~200만 동을 뽑아 움직이고, 제대로 된 환전은 시내에서 하세요. 부담 없는 선에서 한 번에 크게 뽑으세요. 베트남 ATM은 대부분 건당 정액 수수료라 여러 번 소액 인출하면 실제로 손해입니다.',
      ru: 'В аэропорту курс обмена плохой. Снимите в банкомате 1 000 000–2 000 000 ₫, чтобы доехать, а нормально меняйте уже в городе. Снимайте сразу столько, сколько не жалко держать при себе: почти все вьетнамские банкоматы берут фиксированную комиссию за операцию, так что несколько мелких снятий обходятся дороже.',
    },
  },
  {
    id: 'ride',
    icon: '🚕',
    action: 'transport',
    sources: ['scams', 'airportTransfer'],
    title: {
      en: 'Order your ride yourself — do not accept one',
      zh: '自己叫车——别接受别人递上来的车',
      ko: '차는 직접 부르세요, 권하는 차를 타지 마세요',
      ru: 'Вызовите машину сами — не соглашайтесь на предложенную',
    },
    body: {
      en: 'Walk past everyone offering you a taxi. Open Grab, order, then match the plate, the car and the driver photo before you open a door. Into the city is 60,000–90,000₫; to the beach hotels 80,000–120,000₫; to Hoi An 250,000–350,000₫. Anyone quoting far above that is not giving you a deal.',
      zh: '径直走过所有主动招揽的人。打开 Grab 下单，开门前核对车牌、车型和司机照片。进城 6 万–9 万；到海滩酒店 8 万–12 万；到会安 25 万–35 万越南盾。开价远高于此的人，绝不是在给你优惠。',
      ko: '택시를 권하는 사람은 모두 지나치세요. 그랩을 열어 호출하고, 문을 열기 전에 번호판·차량·기사 사진을 대조하세요. 시내까지 6만~9만 동, 해변 호텔까지 8만~12만 동, 호이안까지 25만~35만 동입니다. 이보다 훨씬 높게 부르는 사람은 절대 혜택을 주는 게 아닙니다.',
      ru: 'Пройдите мимо всех, кто предлагает такси. Откройте Grab, закажите и сверьте номер, машину и фото водителя, прежде чем открыть дверь. До города 60 000–90 000 ₫, до пляжных отелей 80 000–120 000 ₫, до Хойана 250 000–350 000 ₫. Кто называет заметно больше — точно не делает вам одолжение.',
    },
  },
  {
    id: 'settle',
    icon: '🧭',
    sources: ['visitorCenter', 'emergency'],
    title: {
      en: 'Save three things to your phone',
      zh: '在手机里存好三样东西',
      ko: '휴대폰에 세 가지를 저장하세요',
      ru: 'Сохраните три вещи в телефон',
    },
    body: {
      en: 'Your hotel\'s address written in Vietnamese — screenshot it, because drivers often cannot read the English spelling. The emergency numbers: 113 police, 115 ambulance, 114 fire. And this guide, added to your home screen so it works when your data does not. The Da Nang Visitor Center at 108 Bach Dang Street is a real place with real staff if you need help in person.',
      zh: '一是酒店地址的越南语写法——截图存下，司机往往看不懂英文拼写。二是急救电话：113 报警、115 急救、114 火警。三是本指南，添加到主屏幕，断网时也能用。若需要当面求助，白藤街 108 号的岘港游客中心是真实存在、有人值守的。',
      ko: '첫째, 호텔 주소의 베트남어 표기. 기사들이 영어 철자를 못 읽는 경우가 많으니 스크린샷으로 저장하세요. 둘째, 긴급 번호: 경찰 113, 구급 115, 소방 114. 셋째, 이 가이드를 홈 화면에 추가해 두면 데이터가 끊겨도 작동합니다. 직접 도움이 필요하면 박당 거리 108번지 다낭 방문자 센터에 실제 직원이 있습니다.',
      ru: 'Адрес отеля по-вьетнамски — сделайте скриншот, водители часто не читают английское написание. Экстренные номера: 113 полиция, 115 скорая, 114 пожарные. И этот гид, добавленный на главный экран, чтобы работал, когда не работает интернет. Если нужна помощь лично — Центр для туристов Дананга на улице Бать Данг, 108, это настоящее место с настоящими сотрудниками.',
    },
  },
];
