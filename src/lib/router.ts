import { useCallback, useEffect, useState } from 'react';

/**
 * Hash routing, deliberately.
 *
 * The app is served as static files from GitHub Pages, which has no way to
 * rewrite unknown paths back to index.html. With history routing, a reload on
 * /places/hoi-an would 404; with hashes it cannot.
 */

export type Route =
  | { name: 'home' }
  | { name: 'arrival' }
  | { name: 'transport' }
  | { name: 'places' }
  | { name: 'place'; id: string }
  | { name: 'essentials' };

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#\/?/, '').split('?')[0];
  const [head, tail] = path.split('/');

  switch (head) {
    case 'arrival':
      return { name: 'arrival' };
    case 'transport':
      return { name: 'transport' };
    case 'essentials':
      return { name: 'essentials' };
    case 'places':
      return tail ? { name: 'place', id: tail } : { name: 'places' };
    default:
      return { name: 'home' };
  }
}

export function hrefFor(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'place':
      return `#/places/${route.id}`;
    default:
      return `#/${route.name}`;
  }
}

export function useRoute(): [Route, (r: Route) => void] {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((r: Route) => {
    window.location.hash = hrefFor(r);
  }, []);

  return [route, navigate];
}
