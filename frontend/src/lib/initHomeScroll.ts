export function initHomeScroll(onAdvanceNext?: () => void): () => void {
  let rafId = 0;
  let disposed = false;
  let advanced = false;

  const IMG_AR = 2688 / 1520;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const stage = document.getElementById('stage');
  const layers = document.querySelector<HTMLElement>('.layer');
  const heroCity = document.getElementById('heroCity');
  const heroTrust = document.getElementById('heroTrust');
  const scroller = document.getElementById('scroller');

  if (!stage || !layers || !heroCity || !heroTrust || !scroller) {
    return () => {};
  }

  const layer = layers;

  const img = layer.querySelector('img') as HTMLImageElement;
  img.decoding = 'async';
  img.fetchPriority = 'high';
  img.src = '/images/hero-hyderabad.jpg';

  let W = innerWidth;
  let H = innerHeight;
  let iw = W;
  let ih = H;

  function measure(): void {
    W = innerWidth;
    H = innerHeight;
    if (W / H > IMG_AR) {
      iw = Math.ceil(W);
      ih = Math.ceil(W / IMG_AR);
    } else {
      ih = Math.ceil(H);
      iw = Math.ceil(H * IMG_AR);
    }
    stage!.style.setProperty('--iw', iw + 'px');
    stage!.style.setProperty('--ih', ih + 'px');
  }

  measure();
  addEventListener('resize', measure, { passive: true });

  let introPlayed = false;
  let introAt = performance.now();

  function playIntro(): void {
    if (introPlayed) return;
    introPlayed = true;
    introAt = performance.now();
    document.body.classList.add('ready');
    if (REDUCED) return;
    const navEl = document.querySelector<HTMLElement>('nav.main');
    if (navEl && navEl.animate) {
      navEl.animate(
        [
          { opacity: 0, transform: 'translateY(-14px)' },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: 750,
          delay: 40,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'backwards',
        }
      );
    }
  }

  if (img.complete) {
    img.decode().then(playIntro, playIntro);
  } else {
    img.addEventListener('load', () => img.decode().then(playIntro, playIntro), { once: true });
    img.addEventListener('error', playIntro, { once: true });
  }
  const introFallback = window.setTimeout(playIntro, 1500);

  let touchStartY = 0;

  function triggerAdvance(): void {
    if (advanced || disposed) return;
    advanced = true;
    onAdvanceNext?.();
  }

  function onScroll(): void {
    if (advanced || !onAdvanceNext) return;
    if (scrollY >= 36) {
      triggerAdvance();
    }
  }

  function onWheel(e: WheelEvent): void {
    if (advanced || !onAdvanceNext) return;
    if (e.deltaY > 10) {
      triggerAdvance();
    }
  }

  function onTouchStart(e: TouchEvent): void {
    if (e.touches.length > 0) {
      touchStartY = e.touches[0].clientY;
    }
  }

  function onTouchMove(e: TouchEvent): void {
    if (advanced || !onAdvanceNext || e.touches.length === 0) return;
    if (touchStartY - e.touches[0].clientY > 22) {
      triggerAdvance();
    }
  }

  function onKeyDown(e: KeyboardEvent): void {
    if (advanced || !onAdvanceNext) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      triggerAdvance();
    }
  }

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('wheel', onWheel, { passive: true });
  addEventListener('touchstart', onTouchStart, { passive: true });
  addEventListener('touchmove', onTouchMove, { passive: true });
  addEventListener('keydown', onKeyDown);

  layer.style.visibility = 'visible';
  layer.style.opacity = '1';

  function render(now: number): void {
    const ik = REDUCED ? 1 : Math.min(1, Math.max(0, (now - introAt - 200) / 700));
    const ie = 1 - Math.pow(1 - ik, 3);
    const maxScroll = Math.max(1, scroller!.offsetHeight - innerHeight);
    const p = Math.min(1, Math.max(0, scrollY / maxScroll));

    const sc = 1 + p * 0.06;
    layer!.style.transform = `scale(${sc.toFixed(4)})`;

    heroCity!.style.opacity = ie.toFixed(4);
    const drift = (1 - ie) * 16;

    heroTrust!.style.opacity = ie.toFixed(4);
    heroTrust!.style.transform = `translateY(${drift.toFixed(2)}px)`;

    if (ik < 1) {
      rafId = requestAnimationFrame(render);
    }
  }

  rafId = requestAnimationFrame(render);

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    removeEventListener('resize', measure);
    removeEventListener('scroll', onScroll);
    removeEventListener('wheel', onWheel);
    removeEventListener('touchstart', onTouchStart);
    removeEventListener('touchmove', onTouchMove);
    removeEventListener('keydown', onKeyDown);
    clearTimeout(introFallback);
  };
}
