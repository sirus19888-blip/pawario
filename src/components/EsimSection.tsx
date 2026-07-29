import { useI18n } from '../i18n';
import { ESIM_PLANS } from '../data/esim';
import { sailyVietnam } from '../config/affiliates';
import { BookLink, Sources, formatUsd } from './Bits';

export function EsimSection() {
  const { t, tr } = useI18n();

  return (
    <section className="card esim" aria-labelledby="esim-title">
      <div className="esim-head">
        <span className="esim-icon" aria-hidden="true">
          📶
        </span>
        <div>
          <h2 id="esim-title">{t.esim.title}</h2>
          <p>{t.esim.sub}</p>
        </div>
      </div>

      <ul className="esim-grid">
        {ESIM_PLANS.map((plan) => (
          <li key={plan.id} className={`esim-plan${plan.best ? ' is-best' : ''}`}>
            <div className="esim-plan-top">
              <span className="esim-data">{plan.data}</span>
              <span className="esim-days">{t.common.daysFmt.replace('{n}', String(plan.days))}</span>
            </div>
            <p className="esim-label">{tr(plan.label)}</p>
            <div className="esim-plan-foot">
              <span className="esim-price">{formatUsd(plan.usd)}</span>
              <BookLink href={sailyVietnam()} variant={plan.best ? 'primary' : 'ghost'}>
                {t.esim.getPlan}
              </BookLink>
            </div>
          </li>
        ))}
      </ul>

      <details className="why">
        <summary>{t.esim.whyTitle}</summary>
        <p>{t.esim.whyBody}</p>
      </details>

      <p className="fineprint">{t.esim.compatNote}</p>
      <Sources ids={['sailyVietnam']} />
    </section>
  );
}
