import { useI18n } from '../i18n';
import { PLACES, getPlace } from '../data/places';
import { hrefFor } from '../lib/router';
import { PlaceImage } from '../components/PlaceImage';
import { BookLink, Sources, formatVnd } from '../components/Bits';
import { twelveGoRoute } from '../config/affiliates';

export function Places() {
  const { t, tr } = useI18n();

  return (
    <>
      <section className="page-head">
        <h1>{t.places.title}</h1>
        <p>{t.places.sub}</p>
      </section>

      <ul className="place-grid">
        {PLACES.map((place) => (
          <li key={place.id}>
            <a className="card place-card" href={hrefFor({ name: 'place', id: place.id })}>
              <PlaceImage place={place} />
              <div className="place-card-body">
                <h2>{tr(place.name)}</h2>
                <p className="muted">{tr(place.area)}</p>
                <div className="place-card-meta">
                  <span className="place-card-price">
                    {place.entryVnd === null ? t.places.free : formatVnd(place.entryVnd)}
                  </span>
                  <span className="muted">{tr(place.timeNeeded)}</span>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function PlaceDetail({ id }: { id: string }) {
  const { t, tr } = useI18n();
  const place = getPlace(id);

  if (!place) {
    return (
      <section className="page-head">
        <h1>{t.places.title}</h1>
        <p>
          <a className="btn btn-ghost" href={hrefFor({ name: 'places' })}>
            ← {t.places.back}
          </a>
        </p>
      </section>
    );
  }

  const [lat, lng] = place.coords;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const facts: { label: string; value: string }[] = [
    {
      label: t.places.entry,
      value: place.entryVnd === null ? t.places.free : formatVnd(place.entryVnd),
    },
    { label: t.places.hours, value: tr(place.hours) },
    { label: t.places.bestTime, value: tr(place.bestTime) },
    { label: t.places.timeNeeded, value: tr(place.timeNeeded) },
  ];

  return (
    <article className="place-detail">
      <a className="backlink" href={hrefFor({ name: 'places' })}>
        ← {t.places.back}
      </a>

      <PlaceImage place={place} className="place-hero" eager />

      <header className="page-head">
        <h1>{tr(place.name)}</h1>
        <p className="muted">{tr(place.area)}</p>
      </header>

      <p className="lede">{tr(place.summary)}</p>

      <dl className="facts">
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      {place.entryNote && <p className="fineprint">{tr(place.entryNote)}</p>}

      <section className="card tip">
        <h2>
          <span aria-hidden="true">💡</span> {t.places.tip}
        </h2>
        <p>{tr(place.tip)}</p>
      </section>

      <section className="card">
        <h2>{t.places.gettingThere}</h2>
        <p>{tr(place.gettingThere)}</p>
        <div className="btn-row">
          <a className="btn btn-ghost" href={mapUrl} target="_blank" rel="noopener noreferrer">
            {t.places.openMap}
          </a>
          {place.id === 'hoi-an' && (
            <BookLink href={twelveGoRoute('da-nang', 'hoi-an')}>{t.transport.book}</BookLink>
          )}
          {place.id === 'hai-van-pass' && (
            <BookLink href={twelveGoRoute('da-nang', 'hue')}>{t.transport.book}</BookLink>
          )}
        </div>
      </section>

      <Sources ids={place.sources} />
    </article>
  );
}
