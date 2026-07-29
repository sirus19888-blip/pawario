/**
 * Every price, fee and phone number in this app points at an entry here.
 *
 * The rule: if a fact cannot name a source and a check date, it does not ship.
 * When you re-verify a fact, bump `checked` — the UI surfaces that date to the
 * traveller so they can judge how stale the number might be.
 */

export interface Source {
  id: string;
  label: string;
  url: string;
  /** ISO date the fact was last verified against this source. */
  checked: string;
}

export const SOURCES: Record<string, Source> = {
  banaTickets: {
    id: 'banaTickets',
    label: 'Ba Na Hills ticket prices 2026',
    url: 'https://junglebosstours.com/explorer/tourism-blog/ba-na-hills-ticket-booking',
    checked: '2026-07-29',
  },
  banaSun: {
    id: 'banaSun',
    label: 'Sun Paradise Land — Ba Na Hills fares 2026',
    url: 'https://sunparadiseland.com/en/SunParadiseLandDaNang/tin-tuc/ba-na-hills-ticket-prices-2026-cable-car-fares-and-saving-tips-7745',
    checked: '2026-07-29',
  },
  marbleMountains: {
    id: 'marbleMountains',
    label: 'Marble Mountains hours & fees 2026',
    url: 'https://junglebosstours.com/explorer/tourism-blog/vietnam-marble-mountains-danang',
    checked: '2026-07-29',
  },
  danangFees: {
    id: 'danangFees',
    label: 'Da Nang attraction entrance fees 2026',
    url: 'https://culturephamtravel.com/da-nang-entrance-fee/',
    checked: '2026-07-29',
  },
  hoiAnFee: {
    id: 'hoiAnFee',
    label: 'Hoi An Ancient Town entrance fee 2026',
    url: 'https://hoianlocals.com/hoi-an-entrance-fee/',
    checked: '2026-07-29',
  },
  dragonBridge: {
    id: 'dragonBridge',
    label: 'Dragon Bridge fire show schedule 2026',
    url: 'https://www.dananghotelguide.com/dragon-bridge-da-nang.html',
    checked: '2026-07-29',
  },
  airportTransfer: {
    id: 'airportTransfer',
    label: 'Da Nang airport to Hoi An transfer guide 2026',
    url: 'https://hoianitinerary.com/hoian-airport-guide',
    checked: '2026-07-29',
  },
  danangTransport: {
    id: 'danangTransport',
    label: 'Da Nang transport guide 2026 — Grab, taxis, motorbike',
    url: 'https://www.dananghotelguide.com/da-nang-transport-guide.html',
    checked: '2026-07-29',
  },
  hueTrain: {
    id: 'hueTrain',
    label: 'Da Nang → Hue train fares & schedule 2026',
    url: 'https://vexere.com/vn/trains/from-da-nang-to-hue-thua-thien-hue.15.705.en',
    checked: '2026-07-29',
  },
  sleeperTrain: {
    id: 'sleeperTrain',
    label: 'Vietnam sleeper train schedules & fares 2026',
    url: 'https://authentiktravel.com/sleeper-train-vietnam-schedules-fares',
    checked: '2026-07-29',
  },
  scams: {
    id: 'scams',
    label: 'Da Nang taxi & Grab scams 2026',
    url: 'https://danangtransfer.vn/en/taxis-in-da-nang-prices-useful-tips-local-guides-to-avoid-scams/',
    checked: '2026-07-29',
  },
  safety: {
    id: 'safety',
    label: 'Is Da Nang safe — safety guide',
    url: 'https://www.expatden.com/vietnam/is-da-nang-safe/',
    checked: '2026-07-29',
  },
  emergency: {
    id: 'emergency',
    label: 'Vietnam emergency numbers for travellers',
    url: 'https://welcome.vn/guides/emergency-numbers-in-vietnam-police-ambulance-and-tourist-help-guide',
    checked: '2026-07-29',
  },
  vinmec: {
    id: 'vinmec',
    label: 'Vinmec Da Nang International Hospital',
    url: 'https://www.vinmec.com/eng/hospital/vinmec-da-nang-hospital',
    checked: '2026-07-29',
  },
  visa: {
    id: 'visa',
    label: 'Vietnam visa exemptions & e-visa 2026',
    url: 'https://www.vietnamvisa.com/guide/vietnam-visa-exemption.html',
    checked: '2026-07-29',
  },
  sailyVietnam: {
    id: 'sailyVietnam',
    label: 'Saily Vietnam eSIM plans & prices',
    url: 'https://saily.com/esim-vietnam/',
    checked: '2026-07-29',
  },
  visitorCenter: {
    id: 'visitorCenter',
    label: 'Da Nang Visitor Center',
    url: 'https://vinwonders.com/en/wonderpedia/news/da-nang-visitor-center-where-you-can-ask-for-any-help-during-the-trip/',
    checked: '2026-07-29',
  },
};

export type SourceId = keyof typeof SOURCES;
