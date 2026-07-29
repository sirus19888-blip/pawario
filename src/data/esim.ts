import type { Localised } from '../i18n';

export interface EsimPlan {
  id: string;
  data: string;
  days: number;
  usd: number;
  label: Localised;
  best?: boolean;
}

/**
 * Saily (NordVPN) Vietnam plans, verified 2026-07-29 against saily.com/esim-vietnam.
 * Saily reprices periodically — treat these as guidance and re-check the source
 * before quoting them anywhere binding.
 */
export const ESIM_PLANS: EsimPlan[] = [
  {
    id: 'vn-1gb',
    data: '1 GB',
    days: 7,
    usd: 3.99,
    label: {
      en: 'A long weekend, maps and messaging only',
      zh: '长周末，仅够地图与聊天',
      ko: '긴 주말, 지도와 메신저 정도',
      ru: 'Длинные выходные, только карты и мессенджеры',
    },
  },
  {
    id: 'vn-3gb',
    data: '3 GB',
    days: 30,
    usd: 7.99,
    label: {
      en: 'One week, normal use',
      zh: '一周，正常使用',
      ko: '일주일, 일반적인 사용',
      ru: 'Неделя, обычное использование',
    },
  },
  {
    id: 'vn-5gb',
    data: '5 GB',
    days: 30,
    usd: 10.99,
    best: true,
    label: {
      en: 'Two weeks with photos and Grab — the one most people need',
      zh: '两周，含拍照与叫车——多数人需要的就是这个',
      ko: '2주간 사진과 그랩까지 — 대부분에게 알맞은 선택',
      ru: 'Две недели с фото и Grab — то, что нужно большинству',
    },
  },
  {
    id: 'vn-10gb',
    data: '10 GB',
    days: 30,
    usd: 17.99,
    label: {
      en: 'A month, or working remotely',
      zh: '一个月，或远程办公',
      ko: '한 달, 또는 원격 근무',
      ru: 'Месяц или удалённая работа',
    },
  },
];
