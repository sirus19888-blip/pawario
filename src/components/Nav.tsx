import { useI18n } from '../i18n';
import { hrefFor, type Route } from '../lib/router';
import { LanguageSwitcher } from './LanguageSwitcher';

const ITEMS: { route: Route; key: 'home' | 'arrival' | 'transport' | 'places' | 'essentials'; icon: string }[] = [
  { route: { name: 'home' }, key: 'home', icon: '◈' },
  { route: { name: 'arrival' }, key: 'arrival', icon: '✈' },
  { route: { name: 'transport' }, key: 'transport', icon: '⇄' },
  { route: { name: 'places' }, key: 'places', icon: '⛰' },
  { route: { name: 'essentials' }, key: 'essentials', icon: '☂' },
];

function isCurrent(item: Route, current: Route): boolean {
  if (item.name === 'places') return current.name === 'places' || current.name === 'place';
  return item.name === current.name;
}

/** Top bar: brand, inline nav on tablet and up, language picker always. */
export function Header({ route }: { route: Route }) {
  const { t } = useI18n();

  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="#/">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M2 17c3-5 6-5 9 0s6 5 9 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M7 12l5-8 5 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>{t.meta.title}</strong>
            <small>{t.meta.tagline}</small>
          </span>
        </a>

        <nav className="nav-inline" aria-label={t.meta.title}>
          {ITEMS.map((item) => (
            <a
              key={item.key}
              href={hrefFor(item.route)}
              className={isCurrent(item.route, route) ? 'is-active' : ''}
              aria-current={isCurrent(item.route, route) ? 'page' : undefined}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}

/** Thumb-reachable bottom bar, phones only. */
export function BottomNav({ route }: { route: Route }) {
  const { t } = useI18n();

  return (
    <nav className="nav-bottom" aria-label={t.meta.title}>
      {ITEMS.map((item) => (
        <a
          key={item.key}
          href={hrefFor(item.route)}
          className={isCurrent(item.route, route) ? 'is-active' : ''}
          aria-current={isCurrent(item.route, route) ? 'page' : undefined}
        >
          <span className="nav-icon" aria-hidden="true">
            {item.icon}
          </span>
          <span>{t.nav[item.key]}</span>
        </a>
      ))}
    </nav>
  );
}
