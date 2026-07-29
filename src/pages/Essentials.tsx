import { useI18n } from '../i18n';
import { EMERGENCY, ESSENTIALS } from '../data/essentials';
import { Sources } from '../components/Bits';

export function Essentials() {
  const { t, tr } = useI18n();

  return (
    <>
      <section className="page-head">
        <h1>{t.essentials.title}</h1>
        <p>{t.essentials.sub}</p>
      </section>

      <section className="card emergency" aria-labelledby="emergency-title">
        <h2 id="emergency-title">
          <span aria-hidden="true">🆘</span> {t.essentials.emergency}
        </h2>
        <ul className="emergency-list">
          {EMERGENCY.map((e) => (
            <li key={e.id}>
              <a className="emergency-num" href={`tel:${e.number.replace(/\s/g, '')}`}>
                {e.number}
              </a>
              <div>
                <strong>{tr(e.label)}</strong>
                {e.note && <p>{tr(e.note)}</p>}
              </div>
            </li>
          ))}
        </ul>
        <Sources ids={['emergency', 'vinmec']} />
      </section>

      <ul className="essential-grid">
        {ESSENTIALS.map((card) => (
          <li key={card.id} className={`card essential${card.warning ? ' is-warning' : ''}`}>
            <h2>
              <span className="essential-icon" aria-hidden="true">
                {card.icon}
              </span>
              {tr(card.title)}
            </h2>
            <p>{tr(card.body)}</p>
            <Sources ids={card.sources} />
          </li>
        ))}
      </ul>
    </>
  );
}
