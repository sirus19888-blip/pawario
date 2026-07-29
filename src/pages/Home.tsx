import { useI18n } from '../i18n';
import { PLACES } from '../data/places';
import { INTERCITY_ROUTES } from '../data/routes';
import { hrefFor } from '../lib/router';
import { PlaceImage } from '../components/PlaceImage';
import { EsimSection } from '../components/EsimSection';
import { BookLink, SectionHeading, formatVnd } from '../components/Bits';
import { twelveGoRoute } from '../config/affiliates';

export function Home() {
  const { t, tr } = useI18n();
  const featured = PLACES.filter((p) => p.featured);
  const popular = INTERCITY_ROUTES.filter((r) => r.popular);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>{t.home.heroTitle}</h1>
          <p>{t.home.heroSub}</p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={hrefFor({ name: 'arrival' })}>
              {t.home.ctaArrival}
            </a>
            <a className="btn btn-ghost btn-lg" href={hrefFor({ name: 'transport' })}>
              {t.home.ctaTransport}
            </a>
          </div>
          <p className="hero-note">{t.common.currencyNote}</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <PlaceImage place={PLACES[0]} eager />
        </div>
      </section>

      <EsimSection />

      <section aria-labelledby="popular-routes">
        <SectionHeading id="popular-routes" title={t.transport.intercityTitle} sub={t.transport.intercitySub} />
        <ul className="route-strip">
          {popular.map((route) => (
            <li key={route.id} className="card route-mini">
              <div className="route-mini-head">
                <span className="badge">{t.transport.popular}</span>
                <span className="route-mini-dur">{tr(route.duration)}</span>
              </div>
              <h3>
                {tr(route.from)} → {tr(route.to)}
              </h3>
              <p className="route-mini-price">
                {formatVnd(route.priceFrom)} – {formatVnd(route.priceTo)}
              </p>
              {route.slug && (
                <BookLink href={twelveGoRoute(route.slug.from, route.slug.to)} variant="ghost">
                  {t.transport.book}
                </BookLink>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="featured-places">
        <SectionHeading id="featured-places" title={t.home.sectionPlaces} sub={t.home.sectionPlacesSub} />
        <ul className="place-grid">
          {featured.map((place) => (
            <li key={place.id}>
              <a className="card place-card" href={hrefFor({ name: 'place', id: place.id })}>
                <PlaceImage place={place} />
                <div className="place-card-body">
                  <h3>{tr(place.name)}</h3>
                  <p className="muted">{tr(place.area)}</p>
                  <p className="place-card-price">
                    {place.entryVnd === null ? t.places.free : formatVnd(place.entryVnd)}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <p className="center">
          <a className="btn btn-ghost" href={hrefFor({ name: 'places' })}>
            {t.home.seeAll}
          </a>
        </p>
      </section>

      <section className="trust-row">
        <div className="card trust">
          <span aria-hidden="true">✓</span>
          <div>
            <h3>{t.home.trustTitle}</h3>
            <p>{t.home.trustSub}</p>
          </div>
        </div>
        <div className="card trust">
          <span aria-hidden="true">⤓</span>
          <div>
            <h3>{t.home.offlineReady}</h3>
            <p>{t.home.offlineReadySub}</p>
          </div>
        </div>
      </section>
    </>
  );
}
