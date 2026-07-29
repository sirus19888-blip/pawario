import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import { ARRIVAL_STEPS } from '../data/arrival';
import { hrefFor } from '../lib/router';
import { EsimSection } from '../components/EsimSection';
import { BookLink, Sources } from '../components/Bits';
import { twelveGoRoute } from '../config/affiliates';

const STORAGE_KEY = 'dng.arrival.done';

/**
 * The checklist state survives a reload on purpose: people work through this
 * standing in an arrivals hall, and the page will get backgrounded.
 */
function useChecklist() {
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      // Corrupted value is not worth surfacing — start from an empty list.
    }
  }, []);

  const persist = (next: string[]) => {
    setDone(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  return {
    done,
    toggle: (id: string) => persist(done.includes(id) ? done.filter((d) => d !== id) : [...done, id]),
    reset: () => persist([]),
  };
}

export function Arrival() {
  const { t, tr } = useI18n();
  const { done, toggle, reset } = useChecklist();

  return (
    <>
      <section className="page-head">
        <h1>{t.arrival.title}</h1>
        <p>{t.arrival.sub}</p>
        <div className="progress" role="status">
          <div className="progress-bar">
            <span style={{ width: `${(done.length / ARRIVAL_STEPS.length) * 100}%` }} />
          </div>
          <span className="progress-text">
            {done.length}/{ARRIVAL_STEPS.length} {t.arrival.stepsDone}
          </span>
          {done.length > 0 && (
            <button type="button" className="linkish" onClick={reset}>
              {t.arrival.checklistReset}
            </button>
          )}
        </div>
      </section>

      <ol className="steps">
        {ARRIVAL_STEPS.map((step, i) => {
          const checked = done.includes(step.id);
          return (
            <li key={step.id} className={`card step${checked ? ' is-done' : ''}`}>
              <div className="step-head">
                <label className="step-check">
                  <input type="checkbox" checked={checked} onChange={() => toggle(step.id)} />
                  <span className="step-box" aria-hidden="true" />
                  <span className="sr-only">{tr(step.title)}</span>
                </label>
                <div>
                  <span className="step-n">
                    {t.arrival.step} {i + 1}
                  </span>
                  <h2>
                    <span className="step-icon" aria-hidden="true">
                      {step.icon}
                    </span>
                    {tr(step.title)}
                  </h2>
                </div>
              </div>
              <p>{tr(step.body)}</p>

              {step.action === 'transport' && (
                <BookLink href={twelveGoRoute('da-nang', 'hoi-an')}>{t.transport.book}</BookLink>
              )}
              {step.action === 'esim' && (
                <a className="btn btn-ghost" href="#esim-title">
                  {t.esim.getPlan}
                </a>
              )}
              {step.action === 'money' && (
                <a className="btn btn-ghost" href={hrefFor({ name: 'essentials' })}>
                  {t.essentials.money}
                </a>
              )}

              <Sources ids={step.sources} />
            </li>
          );
        })}
      </ol>

      <EsimSection />
    </>
  );
}
