interface LayerState {
  op: number;
  sc: number;
  px: number;
  py: number;
}

interface TagInfo {
  el: HTMLElement;
  k: number;
  u: number;
  v: number;
  inT: number;
  outT: number;
  w: number;
}

type Keyframe = [number, number, number, number, number];

export function initHomeScroll(onAdvanceNext?: () => void): () => void {
  let rafId = 0;
  let disposed = false;

  const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
  const STILLS: readonly string[] = [
    '/images/hero-hyderabad.jpg',
    '/images/entrance-hyderabad.jpg',
    'hf_20261213_152602_97a67783-cae7-4c36-b3ae-458e4c6949a0.png',
    '/images/facade32-hyderabad.jpg',
    '/images/penthouse48-hyderabad.jpg',
    '/images/rooftop-hyderabad.jpg',
    '/images/night-hyderabad.jpg',
  ];

  const IMG_AR = 2688 / 1520;
  const T_END = 10;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const KEYS: readonly Keyframe[][] = [
    [[0, 1, 1, 0, 0], [1.2, 1, 1.0, 0, 0], [1.8, 1, 1.38, 0, -0.19], [2.05, 0, 1.5, 0, -0.25]],
    [[1.7, 0, 1.22, 0, 0.1], [2.05, 1, 1.1, 0, -0.02], [2.6, 1, 1.3, 0, -0.066], [3.2, 1, 1.8, 0, -0.4], [3.45, 0, 2.1, 0, -0.46]],
    [[3.15, 0, 1.0, 0, 0], [3.45, 1, 1.03, 0, 0], [4.3, 1, 1.12, 0, 0], [4.68, 0, 1.45, 0, 0.22]],
    [[4.45, 0, 1.4, 0, -0.2], [4.78, 1, 1.3, 0, -0.15], [5.9, 1, 1.04, 0, 0], [6.6, 1, 1.08, 0, 0], [7.0, 0, 1.12, 0, 0]],
    [[6.45, 0, 1.06, 0, 0], [7.0, 1, 1.08, 0, 0], [8.0, 1, 1.14, 0, 0], [8.5, 0, 1.45, 0, 0.22]],
    [[8.2, 0, 1.45, 0, -0.22], [8.55, 1, 1.25, 0, -0.12], [9.0, 1, 1.05, 0, 0], [9.3, 0, 1.06, 0, 0]],
    [[9.0, 0, 1.1, 0, 0], [9.3, 1, 1.05, 0, 0], [10, 1, 1.0, 0, 0]],
  ];

  const imgUrl = (f: string): string =>
    f.startsWith('/images/')
      ? f
      : 'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(CDN + f) + '&w=2400&q=85';
  const clamp = (v: number, a = 0, b = 1): number => (v < a ? a : v > b ? b : v);
  const ease = (x: number): number => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

  const stage = document.getElementById('stage');
  const layers = Array.from(document.querySelectorAll<HTMLElement>('.layer'));
  const trace = document.getElementById('trace');
  const heroCity = document.getElementById('heroCity');
  const heroTrust = document.getElementById('heroTrust');
  const exploreEl = document.querySelector<HTMLElement>('.explore');
  const finaleEl = document.getElementById('finale');
  const scroller = document.getElementById('scroller');

  if (!stage || !trace || !heroCity || !heroTrust || !exploreEl || !finaleEl || !scroller || layers.length === 0) {
    return () => {};
  }

  const imgs: HTMLImageElement[] = layers.map((el, i) => {
    const img = el.querySelector('img') as HTMLImageElement;
    img.decoding = 'async';
    if (i === 0) img.fetchPriority = 'high';
    img.src = imgUrl(STILLS[i] ?? STILLS[0]);
    return img;
  });

  const tags: TagInfo[] = Array.from(document.querySelectorAll<HTMLElement>('.tag')).map((el) => ({
    el,
    k: Number(el.dataset.k ?? 0),
    u: Number(el.dataset.u ?? 0),
    v: Number(el.dataset.v ?? 0),
    inT: Number(el.dataset.in ?? 0),
    outT: Number(el.dataset.out ?? 0),
    w: 0,
  }));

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
    for (const t of tags) {
      const sp = t.el.querySelector('span');
      t.w = sp ? sp.offsetWidth : 120;
    }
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

  if (imgs[0].complete) {
    imgs[0].decode().then(playIntro, playIntro);
  } else {
    imgs[0].addEventListener('load', () => imgs[0].decode().then(playIntro, playIntro), { once: true });
    imgs[0].addEventListener('error', playIntro, { once: true });
  }
  const introFallback = window.setTimeout(playIntro, 1500);

  function evalLayer(k: number, t: number): LayerState {
    const ks = KEYS[k];
    if (t <= ks[0][0]) {
      return ks[0][0] === 0
        ? { op: ks[0][1], sc: ks[0][2], px: ks[0][3], py: ks[0][4] }
        : { op: 0, sc: ks[0][2], px: ks[0][3], py: ks[0][4] };
    }
    const last = ks[ks.length - 1];
    if (t >= last[0]) {
      return last[0] === 10
        ? { op: last[1], sc: last[2], px: last[3], py: last[4] }
        : { op: 0, sc: last[2], px: last[3], py: last[4] };
    }
    for (let i = 0; i < ks.length - 1; i++) {
      const a = ks[i];
      const b = ks[i + 1];
      if (t >= a[0] && t <= b[0]) {
        const p = ease((t - a[0]) / (b[0] - a[0]));
        return {
          op: a[1] + (b[1] - a[1]) * p,
          sc: a[2] + (b[2] - a[2]) * p,
          px: a[3] + (b[3] - a[3]) * p,
          py: a[4] + (b[4] - a[4]) * p,
        };
      }
    }
    return { op: 0, sc: 1, px: 0, py: 0 };
  }

  let cur = 0;
  let target = 0;
  let reachedBottomAt: number | null = null;
  let overscroll = 0;
  let touchStartY = 0;
  let advanced = false;

  function isAtScrollEnd(): boolean {
    const docMax = scroller!.offsetHeight - innerHeight;
    return docMax > 0 && scrollY >= docMax - 24 && cur >= 9.25;
  }

  function triggerAdvance(): void {
    if (advanced || disposed) return;
    advanced = true;
    onAdvanceNext?.();
  }

  function onWheel(e: WheelEvent): void {
    if (advanced || !onAdvanceNext) return;
    if (!isAtScrollEnd()) {
      overscroll = 0;
      return;
    }
    if (reachedBottomAt === null || performance.now() - reachedBottomAt < 80) return;
    if (e.deltaY > 8) {
      overscroll += e.deltaY;
      if (overscroll >= 12) {
        triggerAdvance();
      }
    } else {
      overscroll = 0;
    }
  }

  function onTouchStart(e: TouchEvent): void {
    if (e.touches.length > 0) {
      touchStartY = e.touches[0].clientY;
    }
  }

  function onTouchMove(e: TouchEvent): void {
    if (advanced || !onAdvanceNext || e.touches.length === 0) return;
    if (!isAtScrollEnd()) return;
    if (reachedBottomAt === null || performance.now() - reachedBottomAt < 80) return;
    const deltaY = touchStartY - e.touches[0].clientY;
    if (deltaY > 20) {
      triggerAdvance();
    }
  }

  function onKeyDown(e: KeyboardEvent): void {
    if (advanced || !onAdvanceNext) return;
    if (!isAtScrollEnd()) return;
    if (reachedBottomAt === null || performance.now() - reachedBottomAt < 80) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      triggerAdvance();
    }
  }

  addEventListener('wheel', onWheel, { passive: true });
  addEventListener('touchstart', onTouchStart, { passive: true });
  addEventListener('touchmove', onTouchMove, { passive: true });
  addEventListener('keydown', onKeyDown);

  function getTargetTime(): number {
    const maxScroll = (scroller!.offsetHeight - innerHeight) * 0.96;
    if (maxScroll <= 0) return 0;
    return clamp((scrollY / maxScroll) * T_END, 0, T_END);
  }

  const layerState: LayerState[] = Array.from({ length: 7 }, () => ({ op: 0, sc: 1, px: 0, py: 0 }));

  function render(t: number, now: number): void {
    for (let k = 0; k < 7; k++) {
      const st = evalLayer(k, t);
      let { op, sc, px, py } = st;
      if (k === 6 && iw * sc > 1.3 * W) {
        const f = W / H < 0.6 ? 0.7 : 0.645;
        px += ((0.5 - f) * iw * sc) / W;
      }
      const maxPx = Math.max(0, (iw * sc - W) / 2 / W);
      const maxPy = Math.max(0, (ih * sc - H) / 2 / H);
      px = clamp(px, -maxPx, maxPx);
      py = clamp(py, -maxPy, maxPy);
      layerState[k] = { op, sc, px, py };

      const el = layers[k];
      if (!el) continue;
      if (op <= 0.001) {
        el.style.visibility = 'hidden';
        el.style.opacity = '0';
      } else {
        el.style.visibility = 'visible';
        el.style.opacity = op.toFixed(4);
        el.style.transform = `translate(${(px * W).toFixed(2)}px, ${(py * H).toFixed(2)}px) scale(${sc.toFixed(5)})`;
      }
    }

    const ik = REDUCED ? 1 : clamp((now - introAt - 300) / 750);
    const ie = 1 - Math.pow(1 - ik, 3);
    const hk = clamp((t - 1.2) / 0.45);
    const heroOp = 1 - hk;

    heroCity!.style.opacity = (heroOp * ie).toFixed(4);
    heroCity!.style.filter = hk > 0 ? `blur(${(10 * hk).toFixed(2)}px)` : '';

    const dotsOp = heroOp * ie;
    const drift = (1 - ie) * 16 - 30 * hk;

    exploreEl!.style.opacity = dotsOp.toFixed(4);
    exploreEl!.style.filter = hk > 0 ? `blur(${(8 * hk).toFixed(2)}px)` : '';
    exploreEl!.style.transform = `translateY(${drift.toFixed(2)}px)`;
    exploreEl!.style.pointerEvents = hk > 0.5 ? 'none' : 'auto';

    heroTrust!.style.opacity = dotsOp.toFixed(4);
    heroTrust!.style.filter = hk > 0 ? `blur(${(8 * hk).toFixed(2)}px)` : '';
    heroTrust!.style.transform = `translateY(${drift.toFixed(2)}px)`;

    for (const tag of tags) {
      const st = layerState[tag.k];
      const x0 = (W - iw) / 2 + tag.u * iw;
      const y0 = (H - ih) / 2 + tag.v * ih;
      let x = W / 2 + (x0 - W / 2) * st.sc + st.px * W;
      const y = H / 2 + (y0 - H / 2) * st.sc + st.py * H;
      const half = (tag.w || 120) / 2 + 8;
      x = clamp(x, half, W - half);

      tag.el.style.left = x.toFixed(1) + 'px';
      tag.el.style.top = y.toFixed(1) + 'px';
      tag.el.classList.toggle('show', t >= tag.inT && t <= tag.outT && st.op > 0.4);
    }

    finaleEl!.classList.toggle('fin-on', t >= 9.25);

    const nSt = layerState[6];
    if (nSt.op > 0.01) {
      const x0 = (W - iw) / 2 + 0.7715 * iw;
      const yTop0 = (H - ih) / 2 + 0.17 * ih;
      const yBot0 = (H - ih) / 2 + 0.875 * ih;
      const x = W / 2 + (x0 - W / 2) * nSt.sc + nSt.px * W;
      const yTop = H / 2 + (yTop0 - H / 2) * nSt.sc + nSt.py * H;
      const yBot = H / 2 + (yBot0 - H / 2) * nSt.sc + nSt.py * H;
      const tk = clamp((t - 9.5) / 0.5);
      trace!.style.left = x.toFixed(1) + 'px';
      trace!.style.top = yTop.toFixed(1) + 'px';
      trace!.style.height = Math.max(0, yBot - yTop).toFixed(1) + 'px';
      trace!.style.transform = `scaleY(${ease(tk).toFixed(4)})`;
      trace!.style.opacity = Math.min(1, 3 * tk).toFixed(4);
    } else {
      trace!.style.opacity = '0';
    }
  }

  function tick(now: number): void {
    if (disposed) return;
    target = getTargetTime();
    if (REDUCED) {
      cur = target;
    } else {
      cur += (target - cur) * 0.15;
      if (Math.abs(target - cur) < 0.0005) cur = target;
    }
    if (isAtScrollEnd()) {
      if (reachedBottomAt === null) {
        reachedBottomAt = now;
      }
    } else {
      reachedBottomAt = null;
      overscroll = 0;
    }
    render(cur, now);
    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    removeEventListener('resize', measure);
    removeEventListener('wheel', onWheel);
    removeEventListener('touchstart', onTouchStart);
    removeEventListener('touchmove', onTouchMove);
    removeEventListener('keydown', onKeyDown);
    clearTimeout(introFallback);
  };
}
