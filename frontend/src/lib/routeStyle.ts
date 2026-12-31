export type RouteStyleMode = 'home' | 'pages';

/**
 * Atomically toggles preloaded route stylesheets so Home (dark scroll-ride)
 * and Interior pages (light sky-white editorial) never intermix or flash.
 */
export function activateRouteStyle(mode: RouteStyleMode): void {
  const homeLink = document.getElementById('style-home') as HTMLLinkElement | null;
  const pagesLink = document.getElementById('style-pages') as HTMLLinkElement | null;
  const isHome = mode === 'home';

  if (homeLink) {
    homeLink.media = isHome ? 'all' : 'not all';
    homeLink.disabled = !isHome;
  }
  if (pagesLink) {
    pagesLink.media = isHome ? 'not all' : 'all';
    pagesLink.disabled = isHome;
  }
}
