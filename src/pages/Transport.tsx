import { useI18n } from '../i18n';
import { CITY_ROUTES, INTERCITY_ROUTES, type Route as TransportRoute, type TransportMode } from '../data/routes';
import { BookLink, SectionHeading, Sources, formatVnd } from '../components/Bits';
import { twelveGoRoute } from '../config/affiliates';

const MODE_ICON: Record<TransportMode, string> = {
  grab: '🚗',
  taxi: '🚕',
  bus: '🚌',
  train: '🚆',
  private: '🚙',
  plane: '✈️',
  walk: '🚶',
};

const MODE_LABEL: Record<TransportMode, string> = {
  grab: 'Grab',
  taxi: 'Taxi',
  bus: 'Bus',
  train: 'Train',
  private: 'Private car',
  plane: 'Flight',
  walk: 'Walk',
};

function RouteCard({ route }: { route: TransportRoute }) {
  const { t, tr } = useI18n();

  return (
    <li className="card route">
      <div className="route-top">
        <h3 className="route-title">
          <span>{tr(route.from)}</span>
          <span className="route-arrow" aria-hidden="true">
            →
          </span>
          <span>{tr(route.to)}</span>
        </h3>
        {route.popular && <span className="badge">{t.transport.popular}</span>}
      </div>

      <dl className="route-facts">
        <div>
          <dt>{t.transport.duration}</dt>
          <dd>{tr(route.duration)}</dd>
        </div>
        <div>
          <dt>{t.common.km}</dt>
          <dd>{route.distanceKm}</dd>
        </div>
        <div>
          <dt>{t.transport.priceRange}</dt>
          <dd className="strong">
            {formatVnd(route.priceFrom)} – {formatVnd(route.priceTo)}
          </dd>
        </div>
      </dl>

      <ul className="modes" aria-label={t.transport.options}>
        {route.modes.map((m) => (
          <li key={m}>
            <span aria-hidden="true">{MODE_ICON[m]}</span> {MODE_LABEL[m]}
          </li>
        ))}
      </ul>

      <p className="route-note">{tr(route.note)}</p>

      {route.slug && (
        <BookLink href={twelveGoRoute(route.slug.from, route.slug.to)}>{t.transport.book}</BookLink>
      )}

      <Sources ids={route.sources} />
    </li>
  );
}

export function Transport() {
  const { t } = useI18n();

  return (
    <>
      <section className="page-head">
        <h1>{t.transport.title}</h1>
        <p>{t.transport.sub}</p>
        <p className="fineprint">{t.common.priceNote}</p>
      </section>

      <SectionHeading title={t.transport.intercityTitle} sub={t.transport.intercitySub} />
      <ul className="route-list">
        {INTERCITY_ROUTES.map((r) => (
          <RouteCard key={r.id} route={r} />
        ))}
      </ul>

      <SectionHeading title={t.transport.cityTitle} sub={t.transport.citySub} />
      <ul className="route-list">
        {CITY_ROUTES.map((r) => (
          <RouteCard key={r.id} route={r} />
        ))}
      </ul>
    </>
  );
}
