/**
 * ONE PLACE FOR ALL PARTNER IDS.
 *
 * Every outbound booking link in the app is built from this file. Until you are
 * accepted into a program, leave the id empty ('') — the link still works, it
 * just goes out untagged. Drop your id in and every link across the app becomes
 * a tracked one, no other file needs touching.
 *
 * Programme facts verified July 2026 — see docs/RESEARCH.md for sources.
 */

export interface PartnerConfig {
  /** Your affiliate / partner id. Empty string = untracked plain link. */
  id: string;
  /** Which query parameter carries the id on the partner's site. */
  param: string;
}

export const AFFILIATES = {
  /**
   * 12Go Asia — buses, trains, ferries, private transfers across Vietnam.
   * Up to 50% revenue share, 30-day last-click cookie. The strongest earner
   * here: highest commission AND the longest attribution window of the three.
   * Sign up: https://agent.12go.asia/
   */
  twelveGo: {
    id: '',
    param: 'z',
  } as PartnerConfig,

  /**
   * Saily eSIM (by NordVPN) — data before you leave the airport.
   * Sign up via the NordVPN/Saily partner portal or Travelpayouts.
   */
  saily: {
    id: '',
    param: 'ref',
  } as PartnerConfig,

  /**
   * Agoda — hotels. Deliberately low priority in the UI: 4–7% CPS but only a
   * 1-day cookie, so it converts far worse than transport. Wired up and ready,
   * surfaced only where a bed is genuinely the next thing the traveller needs.
   */
  agoda: {
    id: '',
    param: 'cid',
  } as PartnerConfig,
} as const;

/** Appends the partner id to a url, or returns it untouched if no id is set. */
function tag(url: string, partner: PartnerConfig): string {
  if (!partner.id) return url;
  const u = new URL(url);
  u.searchParams.set(partner.param, partner.id);
  return u.toString();
}

/** Deep link into a 12Go route search, e.g. twelveGoRoute('da-nang', 'hoi-an'). */
export function twelveGoRoute(from: string, to: string): string {
  return tag(`https://12go.asia/en/travel/${from}/${to}`, AFFILIATES.twelveGo);
}

export function twelveGoHome(): string {
  return tag('https://12go.asia/en', AFFILIATES.twelveGo);
}

export function sailyVietnam(): string {
  return tag('https://saily.com/esim-vietnam/', AFFILIATES.saily);
}

/** Agoda city search. `checkIn`/`checkOut` are ISO dates, both optional. */
export function agodaSearch(city = 'Da Nang', checkIn?: string, checkOut?: string): string {
  const u = new URL('https://www.agoda.com/search');
  u.searchParams.set('city', city);
  if (checkIn) u.searchParams.set('checkIn', checkIn);
  if (checkOut) u.searchParams.set('checkOut', checkOut);
  return tag(u.toString(), AFFILIATES.agoda);
}

/** True when at least one programme is live — used to show the FTC-style disclosure. */
export const HAS_ANY_AFFILIATE = Object.values(AFFILIATES).some((p) => p.id !== '');
