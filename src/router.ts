import { useSyncExternalStore } from 'react';

export type Route =
  | '/'
  | '/bible'
  | '/journal'
  | '/toolbox'
  | '/goals'
  | '/academy'
  | '/portfolio'
  | '/christmas'
  | '/settings'
  | '/privacy'
  | '/terms';

const ROUTES: Route[] = [
  '/',
  '/bible',
  '/journal',
  '/toolbox',
  '/goals',
  '/academy',
  '/portfolio',
  '/christmas',
  '/settings',
  '/privacy',
  '/terms',
];

const read = (): Route => {
  const p = (location.hash.replace(/^#/, '') || '/') as Route;
  return ROUTES.includes(p) ? p : '/';
};

const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb);
  return () => removeEventListener('hashchange', cb);
};

export const useRoute = () => useSyncExternalStore(subscribe, read);
export const go = (r: Route) => {
  location.hash = r === '/' ? '' : r;
  scrollTo(0, 0);
};
export const back = () => (history.length > 1 ? history.back() : go('/'));
