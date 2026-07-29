import { useI18n } from '../i18n';
import { SOURCES, type SourceId } from '../data/sources';
import { HAS_ANY_AFFILIATE } from '../config/affiliates';

/** Vietnamese dong, grouped the way prices are written locally. */
export function formatVnd(v: number): string {
  return `${v.toLocaleString('en-US')}₫`;
}

export function formatUsd(v: number): string {
  return `$${v.toFixed(2)}`;
}

/**
 * The provenance line under any block that states a price or a fact.
 * Shows the check date so a traveller can judge how stale the number is.
 */
export function Sources({ ids }: { ids: SourceId[] }) {
  const { t } = useI18n();
  const list = ids.map((id) => SOURCES[id]).filter(Boolean);
  if (!list.length) return null;

  return (
    <p className="sources">
      <span className="sources-label">{list.length > 1 ? t.common.sources : t.common.source}:</span>{' '}
      {list.map((s, i) => (
        <span key={s.id}>
          {i > 0 && ' · '}
          <a href={s.url} target="_blank" rel="noopener noreferrer nofollow">
            {s.label}
          </a>
        </span>
      ))}
      <span className="sources-date"> · {t.common.verified}</span>
    </p>
  );
}

/** Outbound partner link. Always opens in a new tab and never leaks the referrer. */
export function BookLink({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'ghost';
}) {
  return (
    <a
      className={`btn btn-${variant}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
    >
      {children}
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className="btn-arrow">
        <path
          d="M4 12L12 4M12 4H6M12 4v6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

/**
 * Affiliate disclosure. Rendered whenever a partner id is configured — the
 * moment a link starts earning, the disclosure that regulators expect is
 * already on the page.
 */
export function Disclosure() {
  const { t } = useI18n();
  if (!HAS_ANY_AFFILIATE) return null;

  return (
    <aside className="disclosure" role="note">
      <strong>{t.common.disclosure}</strong>
      <p>{t.common.disclosureBody}</p>
    </aside>
  );
}

export function SectionHeading({
  title,
  sub,
  id,
}: {
  title: string;
  sub?: string;
  id?: string;
}) {
  return (
    <div className="section-heading" id={id}>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}
