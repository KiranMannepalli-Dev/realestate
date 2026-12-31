export type RouteStyleMode = 'home' | 'pages';

export function isRouteStyleReady(mode: RouteStyleMode): boolean {
  const id = mode === 'home' ? 'style-home' : 'style-pages';
  const link = document.getElementById(id) as HTMLLinkElement | null;
  if (!link) return true;
  return !link.disabled && link.media === 'all' && Boolean(link.sheet);
}

/**
 * Atomically toggles preloaded route stylesheets so Home (dark scroll-ride)
 * and Interior pages (light sky-white editorial) never intermix or flash
 * unstyled oversized images during route transitions.
 */
export function activateRouteStyle(mode: RouteStyleMode, onReady?: () => void): () => void {
  const homeLink = document.getElementById('style-home') as HTMLLinkElement | null;
  const pagesLink = document.getElementById('style-pages') as HTMLLinkElement | null;
  const isHome = mode === 'home';

  const targetLink = isHome ? homeLink : pagesLink;
  const otherLink = isHome ? pagesLink : homeLink;

  if (targetLink) {
    targetLink.disabled = false;
    targetLink.media = 'all';
  }

  const finish = (): void => {
    if (otherLink) {
      otherLink.media = 'not all';
      otherLink.disabled = true;
    }
    onReady?.();
  };

  if (!targetLink || targetLink.sheet) {
    finish();
    return () => {};
  }

  let done = false;
  const complete = (): void => {
    if (done) return;
    done = true;
    targetLink.removeEventListener('load', complete);
    targetLink.removeEventListener('error', complete);
    finish();
  };

  targetLink.addEventListener('load', complete);
  targetLink.addEventListener('error', complete);
  const fallbackTimer = window.setTimeout(complete, 250);

  return () => {
    done = true;
    window.clearTimeout(fallbackTimer);
    targetLink.removeEventListener('load', complete);
    targetLink.removeEventListener('error', complete);
  };
}
