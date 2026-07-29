import { useI18n } from './i18n';
import { useRoute } from './lib/router';
import { Header, BottomNav } from './components/Nav';
import { Disclosure } from './components/Bits';
import { Home } from './pages/Home';
import { Arrival } from './pages/Arrival';
import { Transport } from './pages/Transport';
import { Places, PlaceDetail } from './pages/Places';
import { Essentials } from './pages/Essentials';

export function App() {
  const [route] = useRoute();
  const { t } = useI18n();

  return (
    <div className="app">
      <a className="skip" href="#main">
        {t.nav.home}
      </a>

      <Header route={route} />

      <main id="main" className="main">
        {route.name === 'home' && <Home />}
        {route.name === 'arrival' && <Arrival />}
        {route.name === 'transport' && <Transport />}
        {route.name === 'places' && <Places />}
        {route.name === 'place' && <PlaceDetail id={route.id} />}
        {route.name === 'essentials' && <Essentials />}
      </main>

      <footer className="footer">
        <Disclosure />
        <p className="fineprint">{t.common.currencyNote}</p>
        <p className="fineprint">{t.common.priceNote}</p>
        <p className="fineprint">
          {t.meta.title} · {t.common.verified}
        </p>
      </footer>

      <BottomNav route={route} />
    </div>
  );
}
