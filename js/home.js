(() => {
      'use strict';

      const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
      const STILLS = [
        './public/images/hero-hyderabad.jpg',
        './public/images/entrance-hyderabad.jpg',
        'hf_20261213_152602_97a67783-cae7-4c36-b3ae-458e4c6949a0.png',
        './public/images/facade32-hyderabad.jpg',
        './public/images/penthouse48-hyderabad.jpg',
        './public/images/rooftop-hyderabad.jpg',
        './public/images/night-hyderabad.jpg'
      ];
      const CLIPS = [
        'hf_20261213_161927_b2a810dd-1463-4edd-bed7-b5499cc5327b.mp4',
        'hf_20261213_161930_d5746f74-e791-4735-910d-44fa2992512e.mp4',
        'hf_20261213_161933_f4aacb64-d042-490f-bf60-94f1864eed2a.mp4',
        'hf_20261213_161937_40a0f2b6-9401-430f-86c1-5dffd58d9c66.mp4',
        'hf_20261213_161940_0dd76633-2a94-49d9-abfc-fe0b5823d9f6.mp4'
      ];

      const IMG_AR = 2688 / 1520;
      const T_END = 10;
      const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const SPANS = [[1.2, 2.3], [2.45, 3.7], [4.3, 5.75], [6.45, 7.5], [8.0, 8.7]];

      const KEYS = [
        [[0, 1, 1, 0, 0], [1.2, 1, 1.0, 0, 0], [1.8, 1, 1.38, 0, -.19], [2.05, 0, 1.5, 0, -.25]],
        [[1.7, 0, 1.22, 0, .1], [2.05, 1, 1.1, 0, -.02], [2.6, 1, 1.3, 0, -.066], [3.2, 1, 1.8, 0, -.40], [3.45, 0, 2.1, 0, -.46]],
        [[3.15, 0, 1.0, 0, 0], [3.45, 1, 1.03, 0, 0], [4.3, 1, 1.12, 0, 0], [4.68, 0, 1.45, 0, .22]],
        [[4.45, 0, 1.4, 0, -.2], [4.78, 1, 1.3, 0, -.15], [5.9, 1, 1.04, 0, 0], [6.6, 1, 1.08, 0, 0], [7.0, 0, 1.12, 0, 0]],
        [[6.45, 0, 1.06, 0, 0], [7.0, 1, 1.08, 0, 0], [8.0, 1, 1.14, 0, 0], [8.5, 0, 1.45, 0, .22]],
        [[8.2, 0, 1.45, 0, -.22], [8.55, 1, 1.25, 0, -.12], [9.0, 1, 1.05, 0, 0], [9.3, 0, 1.06, 0, 0]],
        [[9.0, 0, 1.1, 0, 0], [9.3, 1, 1.05, 0, 0], [10, 1, 1.0, 0, 0]]
      ];

      const imgUrl = (f) => f.startsWith('./public/images/') ? f : 'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(CDN + f) + '&w=2400&q=85';
      const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
      const ease = (x) => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

      const stage = document.getElementById('stage');
      const layers = [...document.querySelectorAll('.layer')];
      const imgs = layers.map((el, i) => {
        const img = el.querySelector('img');
        img.decoding = 'async';
        if (i === 0) img.fetchPriority = 'high';
        img.src = imgUrl(STILLS[i]);
        return img;
      });

      const canvas = document.getElementById('flight');
      const ctx = canvas.getContext('2d', { alpha: false });
      const trace = document.getElementById('trace');
      const heroCity = document.getElementById('heroCity');
      const heroTrust = document.getElementById('heroTrust');
      const exploreEl = document.querySelector('.explore');
      const finaleEl = document.getElementById('finale');

      const tags = [...document.querySelectorAll('.tag')].map((el) => ({
        el,
        k: +el.dataset.k,
        u: +el.dataset.u,
        v: +el.dataset.v,
        inT: +el.dataset.in,
        outT: +el.dataset.out,
        w: 0
      }));

      let W = innerWidth, H = innerHeight, iw = W, ih = H;
      function measure() {
        W = innerWidth;
        H = innerHeight;
        if (W / H > IMG_AR) {
          iw = Math.ceil(W);
          ih = Math.ceil(W / IMG_AR);
        } else {
          ih = Math.ceil(H);
          iw = Math.ceil(H * IMG_AR);
        }
        stage.style.setProperty('--iw', iw + 'px');
        stage.style.setProperty('--ih', ih + 'px');
        const dpr = Math.min(devicePixelRatio || 1, 2);
        const cw = Math.round(W * dpr);
        const ch = Math.round(H * dpr);
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
        }
        for (const t of tags) {
          const sp = t.el.querySelector('span');
          t.w = sp ? sp.offsetWidth : 120;
        }
      }
      measure();
      addEventListener('resize', measure, { passive: true });

      // Load entrance
      let introPlayed = false;
      let introAt = performance.now();
      function playIntro() {
        if (introPlayed) return;
        introPlayed = true;
        introAt = performance.now();
        document.body.classList.add('ready');
        if (REDUCED) return;
        const anims = [
          ['nav.main', 50, -14, false]
        ];
        for (const [sel, delay, y, blur] of anims) {
          const el = document.querySelector(sel);
          if (!el || !el.animate) continue;
          const from = {
            opacity: 0,
            transform: `translateY(${y}px)`,
            filter: blur ? 'blur(10px)' : 'blur(0px)'
          };
          const to = {
            opacity: 1,
            transform: 'none',
            filter: 'blur(0px)'
          };
          el.animate([from, to], {
            duration: 1000,
            delay,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'backwards'
          });
        }
      }

      if (imgs[0].complete) {
        imgs[0].decode().then(playIntro, playIntro);
      } else {
        imgs[0].addEventListener('load', () => imgs[0].decode().then(playIntro, playIntro), { once: true });
        imgs[0].addEventListener('error', playIntro, { once: true });
      }
      setTimeout(playIntro, 2500);
      setTimeout(playIntro, 4000);

      // Roller slot helper
      function rollSlot(container, text, dir, cls) {
        if (container.dataset.val === text && container.dataset.cls === (cls || '')) return;
        container.dataset.val = text;
        container.dataset.cls = cls || '';
        const prev = container.lastElementChild;
        const next = document.createElement('span');
        if (cls) next.className = cls;
        next.textContent = text;
        if (REDUCED) {
          container.replaceChildren(next);
          return;
        }
        const enterY = dir >= 0 ? '100%' : '-100%';
        const leaveY = dir >= 0 ? '-100%' : '100%';
        next.style.transform = `translateY(${enterY})`;
        next.style.opacity = '0';
        container.appendChild(next);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          next.style.transform = 'none';
          next.style.opacity = '1';
          if (prev) {
            prev.style.transform = `translateY(${leaveY})`;
            prev.style.opacity = '0';
            setTimeout(() => { if (prev.parentNode === container) prev.remove(); }, 320);
          }
        }));
      }

      // Flight clip worker & LRU cache
      const MAX_CACHE = Math.min(W, H) < 820 ? 40 : 70;
      const MAX_DECODE = 6;
      const clips = CLIPS.map(() => ({ frames: [], avail: 0, total: 0, done: false, started: false }));
      const bitmaps = new Map();
      const decoding = new Set();
      let lastDrawn = null, lastW = 0, lastH = 0, drawnClip = -1;

      function cacheGet(key) {
        if (!bitmaps.has(key)) return null;
        const bmp = bitmaps.get(key);
        bitmaps.delete(key);
        bitmaps.set(key, bmp);
        return bmp;
      }

      function cacheSet(key, bmp) {
        if (bitmaps.has(key)) {
          const old = bitmaps.get(key);
          if (old !== bmp && old !== lastDrawn) old.close();
          bitmaps.delete(key);
        }
        bitmaps.set(key, bmp);
        while (bitmaps.size > MAX_CACHE) {
          const oldestKey = bitmaps.keys().next().value;
          const oldest = bitmaps.get(oldestKey);
          bitmaps.delete(oldestKey);
          if (oldest && oldest !== lastDrawn) oldest.close();
        }
      }

      function requestFrame(c, idx) {
        const clip = clips[c];
        if (!clip || idx < 0 || idx >= clip.avail) return;
        const key = c + ':' + idx;
        if (bitmaps.has(key) || decoding.has(key) || decoding.size >= MAX_DECODE) return;
        const blob = clip.frames[idx];
        if (!blob) return;
        decoding.add(key);
        createImageBitmap(blob).then((bmp) => {
          decoding.delete(key);
          cacheSet(key, bmp);
        }, () => {
          decoding.delete(key);
        });
      }

      function startWorkers() {
        if (!('VideoDecoder' in window) || !('OffscreenCanvas' in window)) return;
        const encW = Math.min(W, H) < 820 ? 1280 : 1600;
        const encH = Math.min(W, H) < 820 ? 720 : 900;

        const encWorkerSrc = `
      const cv = new OffscreenCanvas(${encW}, ${encH});
      const cx = cv.getContext('2d', { alpha: false });
      self.onmessage = async (e) => {
        const { idx, bmp } = e.data;
        cx.drawImage(bmp, 0, 0, ${encW}, ${encH});
        bmp.close();
        const blob = await cv.convertToBlob({ type: 'image/jpeg', quality: 0.88 });
        self.postMessage({ idx, blob });
      };
    `;
        const encUrl = URL.createObjectURL(new Blob([encWorkerSrc], { type: 'text/javascript' }));

        const demuxWorkerSrc = `
      importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js');
      const encs = [new Worker('${encUrl}'), new Worker('${encUrl}'), new Worker('${encUrl}')];
      const jobs = [];
      let activeJob = null;

      encs.forEach((w) => {
        w.onmessage = (e) => {
          if (activeJob) activeJob.onEncoded(e.data.idx, e.data.blob);
        };
      });

      self.onmessage = (e) => {
        jobs.push(e.data);
        if (!activeJob) runNext();
      };

      async function runNext() {
        if (!jobs.length) { activeJob = null; return; }
        const { clip, url } = jobs.shift();
        await processClip(clip, url);
        runNext();
      }

      function processClip(clip, url) {
        return new Promise(async (resolve) => {
          let buf;
          try {
            const res = await fetch(url, { mode: 'cors' });
            buf = await res.arrayBuffer();
          } catch (err) {
            self.postMessage({ type: 'done', clip });
            resolve();
            return;
          }

          const mp4 = MP4Box.createFile();
          const pending = [];
          let inFlight = 0;
          let frameIdx = 0;
          let totalSamples = 0;
          let samplesDone = false;
          let decoder = null;
          let finished = false;

          function checkFinish() {
            if (!finished && samplesDone && pending.length === 0 && inFlight === 0 && (!decoder || decoder.decodeQueueSize === 0)) {
              finished = true;
              if (decoder && decoder.state !== 'closed') decoder.close();
              self.postMessage({ type: 'done', clip });
              resolve();
            }
          }

          function pump() {
            if (!decoder || decoder.state === 'closed') return;
            while (pending.length && decoder.decodeQueueSize < 6 && inFlight < 16) {
              const s = pending.shift();
              decoder.decode(new EncodedVideoChunk({
                type: s.is_sync ? 'key' : 'delta',
                timestamp: Math.round((s.cts * 1e6) / s.timescale),
                duration: Math.round((s.duration * 1e6) / s.timescale),
                data: s.data
              }));
            }
            if (samplesDone && pending.length === 0 && decoder.decodeQueueSize > 0) {
              decoder.flush().then(checkFinish, checkFinish);
            } else {
              checkFinish();
            }
          }

          activeJob = {
            onEncoded(idx, blob) {
              inFlight--;
              self.postMessage({ type: 'frame', clip, idx, blob });
              pump();
              checkFinish();
            }
          };

          mp4.onReady = (info) => {
            const track = info.videoTracks[0];
            if (!track) {
              self.postMessage({ type: 'done', clip });
              resolve();
              return;
            }
            totalSamples = track.nb_samples || 0;
            self.postMessage({ type: 'meta', clip, total: totalSamples });

            const trak = mp4.getTrackById(track.id);
            let description;
            for (const entry of trak.mdia.minf.stbl.stsd.entries) {
              const box = entry.avcC || entry.hvcC;
              if (box) {
                const stream = new DataStream(undefined, 0, DataStream.BIG_ENDIAN);
                box.write(stream);
                description = new Uint8Array(stream.buffer, 8);
                break;
              }
            }

            decoder = new VideoDecoder({
              output: (frame) => {
                const idx = frameIdx++;
                inFlight++;
                createImageBitmap(frame).then((bmp) => {
                  frame.close();
                  encs[idx % 3].postMessage({ idx, bmp }, [bmp]);
                }, () => {
                  frame.close();
                  inFlight--;
                  pump();
                  checkFinish();
                });
              },
              error: () => {
                if (!finished) {
                  finished = true;
                  self.postMessage({ type: 'done', clip });
                  resolve();
                }
              }
            });
            decoder.ondequeue = pump;
            decoder.configure({
              codec: track.codec,
              codedWidth: track.video.width,
              codedHeight: track.video.height,
              description
            });

            mp4.setExtractionOptions(track.id, null, { nbSamples: 100000 });
            mp4.start();
          };

          mp4.onSamples = (id, user, samples) => {
            for (let i = 0; i < samples.length; i++) pending.push(samples[i]);
            if (totalSamples === 0 || pending.length + frameIdx >= totalSamples) {
              samplesDone = true;
            }
            pump();
          };

          buf.fileStart = 0;
          mp4.appendBuffer(buf);
          mp4.flush();
          samplesDone = true;
          pump();
        });
      }
    `;

        const w0 = new Worker(URL.createObjectURL(new Blob([demuxWorkerSrc], { type: 'text/javascript' })));
        const w1 = new Worker(URL.createObjectURL(new Blob([demuxWorkerSrc], { type: 'text/javascript' })));
        const workers = [w0, w1];
        let batch = 0;

        function launchBatch() {
          if (batch === 0) {
            clips[0].started = clips[1].started = true;
            w0.postMessage({ clip: 0, url: CDN + CLIPS[0] });
            w1.postMessage({ clip: 1, url: CDN + CLIPS[1] });
          } else if (batch === 1) {
            clips[2].started = clips[3].started = true;
            w0.postMessage({ clip: 2, url: CDN + CLIPS[2] });
            w1.postMessage({ clip: 3, url: CDN + CLIPS[3] });
          } else if (batch === 2) {
            clips[4].started = true;
            w0.postMessage({ clip: 4, url: CDN + CLIPS[4] });
          }
        }

        workers.forEach((w) => {
          w.onmessage = (e) => {
            const d = e.data;
            const clip = clips[d.clip];
            if (!clip) return;
            if (d.type === 'meta') {
              clip.total = d.total;
            } else if (d.type === 'frame') {
              clip.frames[d.idx] = d.blob;
              while (clip.frames[clip.avail]) clip.avail++;
            } else if (d.type === 'done') {
              clip.done = true;
              if (batch === 0 && clips[0].done && clips[1].done) { batch = 1; launchBatch(); }
              else if (batch === 1 && clips[2].done && clips[3].done) { batch = 2; launchBatch(); }
            }
          };
        });

        launchBatch();
      }
      // Old alpine flight clips disabled so snowy mountain frames do not overlay the Hyderabad stills.
      // startWorkers();

      // Timeline evaluation
      function evalLayer(k, t) {
        const ks = KEYS[k];
        if (t <= ks[0][0]) {
          return ks[0][0] === 0 ? { op: ks[0][1], sc: ks[0][2], px: ks[0][3], py: ks[0][4] } : { op: 0, sc: ks[0][2], px: ks[0][3], py: ks[0][4] };
        }
        const last = ks[ks.length - 1];
        if (t >= last[0]) {
          return last[0] === 10 ? { op: last[1], sc: last[2], px: last[3], py: last[4] } : { op: 0, sc: last[2], px: last[3], py: last[4] };
        }
        for (let i = 0; i < ks.length - 1; i++) {
          const a = ks[i], b = ks[i + 1];
          if (t >= a[0] && t <= b[0]) {
            const p = ease((t - a[0]) / (b[0] - a[0]));
            return {
              op: a[1] + (b[1] - a[1]) * p,
              sc: a[2] + (b[2] - a[2]) * p,
              px: a[3] + (b[3] - a[3]) * p,
              py: a[4] + (b[4] - a[4]) * p
            };
          }
        }
        return { op: 0, sc: 1, px: 0, py: 0 };
      }

      function mapClipFrame(t) {
        for (let c = 0; c < SPANS.length; c++) {
          const [a, b] = SPANS[c];
          const nextA = c < SPANS.length - 1 ? SPANS[c + 1][0] : 9.3;
          if (t >= a && t < nextA) {
            const n = clips[c].total || 106;
            const p = clamp((t - a) / (b - a), 0, 1);
            return { c, idx: Math.round(p * (n - 1)), n };
          }
        }
        return null;
      }

      let cur = 0, target = 0, prevT = 0, lastScrollDir = 1;

      document.querySelectorAll('.links a').forEach((link) => {
        link.addEventListener('click', () => {
          document.querySelectorAll('.links a').forEach((a) => a.classList.remove('on'));
          link.classList.add('on');
        });
      });

      function getTargetTime() {
        const scroller = document.getElementById('scroller');
        const maxScroll = (scroller.offsetHeight - innerHeight) * 0.96;
        if (maxScroll <= 0) return 0;
        return clamp(scrollY / maxScroll * T_END, 0, T_END);
      }

      function render(t, now) {
        const scrollDir = t >= prevT ? 1 : -1;
        if (Math.abs(t - prevT) > 0.0001) lastScrollDir = scrollDir;
        prevT = t;

        // 1. Stills
        const layerState = [];
        for (let k = 0; k < 7; k++) {
          const st = evalLayer(k, t);
          let { op, sc, px, py } = st;
          if (k === 6 && iw * sc > 1.3 * W) {
            const f = (W / H) < 0.6 ? 0.7 : 0.645;
            px += (.5 - f) * iw * sc / W;
          }
          const maxPx = Math.max(0, (iw * sc - W) / 2 / W);
          const maxPy = Math.max(0, (ih * sc - H) / 2 / H);
          px = clamp(px, -maxPx, maxPx);
          py = clamp(py, -maxPy, maxPy);
          layerState[k] = { op, sc, px, py };

          const el = layers[k];
          if (op <= 0.001) {
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
          } else {
            el.style.visibility = 'visible';
            el.style.opacity = op.toFixed(4);
            el.style.transform = `translate(${(px * W).toFixed(2)}px, ${(py * H).toFixed(2)}px) scale(${sc.toFixed(5)})`;
          }
        }

        // 2. Flight canvas
        let canvasOp = 0;
        let flightOn = false;
        if (t >= 1.2 && t < 9.3) {
          canvasOp = t <= 9.0 ? 1 : clamp(1 - (t - 9.0) / 0.3, 0, 1);
          const mapped = mapClipFrame(t);
          if (mapped) {
            const { c, idx, n } = mapped;
            const targetMapped = mapClipFrame(target);
            const tIdx = targetMapped && targetMapped.c === c ? targetMapped.idx : idx;
            const step = tIdx >= idx ? 1 : -1;
            for (let f = idx; step > 0 ? f <= tIdx + 12 : f >= tIdx - 12; f += step) {
              if (f >= 0 && f < n) requestFrame(c, f);
            }
            if (targetMapped && targetMapped.c !== c) {
              const nc = targetMapped.c;
              const nn = clips[nc].total || 106;
              if (nc > c) {
                for (let f = 0; f < 8 && f < nn; f++) requestFrame(nc, f);
              } else {
                for (let f = nn - 1; f >= Math.max(0, nn - 8); f--) requestFrame(nc, f);
              }
            }

            let bmp = cacheGet(c + ':' + idx);
            if (!bmp) {
              for (let d = 1; d <= 5; d++) {
                bmp = cacheGet(c + ':' + (idx - d)) || cacheGet(c + ':' + (idx + d));
                if (bmp) break;
              }
            }
            if (!bmp) bmp = lastDrawn;

            if (bmp) {
              if (bmp !== lastDrawn || canvas.width !== lastW || canvas.height !== lastH) {
                const bw = bmp.width, bh = bmp.height;
                const s = Math.max(canvas.width / bw, canvas.height / bh);
                const dw = bw * s, dh = bh * s;
                ctx.drawImage(bmp, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
                lastDrawn = bmp;
                lastW = canvas.width;
                lastH = canvas.height;
                drawnClip = c;
              }
              if (canvasOp === 1) flightOn = true;
            }
          }
        }
        canvas.style.opacity = lastDrawn ? canvasOp.toFixed(4) : '0';

        // 3. Hero copy + entrance
        const ik = REDUCED ? 1 : clamp((now - introAt - 450) / 900);
        const ie = 1 - Math.pow(1 - ik, 3);
        const hk = clamp((t - 1.2) / 0.45);
        const heroOp = 1 - hk;

        heroCity.style.opacity = (heroOp * ie).toFixed(4);
        heroCity.style.filter = hk > 0 ? `blur(${(10 * hk).toFixed(2)}px)` : '';

        const dotsOp = heroOp * ie;
        const drift = (1 - ie) * 16 - 30 * hk;

        exploreEl.style.opacity = dotsOp.toFixed(4);
        exploreEl.style.filter = hk > 0 ? `blur(${(8 * hk).toFixed(2)}px)` : '';
        exploreEl.style.transform = `translateY(${drift.toFixed(2)}px)`;
        exploreEl.style.pointerEvents = hk > 0.5 ? 'none' : 'auto';

        heroTrust.style.opacity = dotsOp.toFixed(4);
        heroTrust.style.filter = hk > 0 ? `blur(${(8 * hk).toFixed(2)}px)` : '';
        heroTrust.style.transform = `translateY(${drift.toFixed(2)}px)`;

        // 9. Tags
        for (const tag of tags) {
          const st = layerState[tag.k];
          const useFlat = flightOn && tag.k >= 1 && tag.k <= 5;
          const sc = useFlat ? 1 : st.sc;
          const px = useFlat ? 0 : st.px;
          const py = useFlat ? 0 : st.py;

          const x0 = (W - iw) / 2 + tag.u * iw;
          const y0 = (H - ih) / 2 + tag.v * ih;
          let x = W / 2 + (x0 - W / 2) * sc + px * W;
          const y = H / 2 + (y0 - H / 2) * sc + py * H;
          const half = (tag.w || 120) / 2 + 8;
          x = clamp(x, half, W - half);

          tag.el.style.left = x.toFixed(1) + 'px';
          tag.el.style.top = y.toFixed(1) + 'px';
          tag.el.classList.toggle('show', t >= tag.inT && t <= tag.outT && st.op > 0.4);
        }

        // 10. Finale & Light trace
        finaleEl.classList.toggle('fin-on', t >= 9.25);

        const nSt = layerState[6];
        if (nSt.op > 0.01) {
          const x0 = (W - iw) / 2 + 0.7715 * iw;
          const yTop0 = (H - ih) / 2 + 0.17 * ih;
          const yBot0 = (H - ih) / 2 + 0.875 * ih;
          const x = W / 2 + (x0 - W / 2) * nSt.sc + nSt.px * W;
          const yTop = H / 2 + (yTop0 - H / 2) * nSt.sc + nSt.py * H;
          const yBot = H / 2 + (yBot0 - H / 2) * nSt.sc + nSt.py * H;
          const tk = clamp((t - 9.5) / 0.5);
          trace.style.left = x.toFixed(1) + 'px';
          trace.style.top = yTop.toFixed(1) + 'px';
          trace.style.height = Math.max(0, yBot - yTop).toFixed(1) + 'px';
          trace.style.transform = `scaleY(${ease(tk).toFixed(4)})`;
          trace.style.opacity = Math.min(1, 3 * tk).toFixed(4);
        } else {
          trace.style.opacity = '0';
        }
      }

      function tick(now) {
        target = getTargetTime();
        if (REDUCED) {
          cur = target;
        } else {
          cur += (target - cur) * 0.085;
          if (Math.abs(target - cur) < 0.0005) cur = target;
        }
        render(cur, now);
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);

      // Mobile Navigation Drawer
      const homeBurger = document.getElementById('homeBurger');
      const homeMenu = document.getElementById('homeMobileMenu');
      const homeMenuClose = document.getElementById('homeMenuClose');
      if (homeBurger && homeMenu) {
        const closeHomeMenu = () => {
          homeMenu.classList.remove('open');
          homeBurger.setAttribute('aria-expanded', 'false');
        };
        homeBurger.addEventListener('click', () => {
          const isOpen = homeMenu.classList.toggle('open');
          homeBurger.setAttribute('aria-expanded', String(isOpen));
        });
        if (homeMenuClose) homeMenuClose.addEventListener('click', closeHomeMenu);
        homeMenu.querySelectorAll('a').forEach((link) => {
          link.addEventListener('click', closeHomeMenu);
        });
        homeMenu.addEventListener('click', (e) => {
          if (e.target === homeMenu) closeHomeMenu();
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') closeHomeMenu();
        });
      }

      // Floating Right-Side Call & WhatsApp Buttons
      if (!document.querySelector('.floating-contact')) {
        const fc = document.createElement('div');
        fc.className = 'floating-contact';
        fc.setAttribute('aria-label', 'Quick Contact');
        fc.innerHTML =
          `<a href="https://wa.me/918897901867?text=Hello%20Novera%20True%20Reality%2C%20I%20would%20like%20to%20know%20more%20about%20your%20properties." target="_blank" rel="noopener noreferrer" class="fc-btn fc-whatsapp" aria-label="WhatsApp Novera True Reality">` +
            `<span class="fc-label">WhatsApp</span>` +
            `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41z"/></svg>` +
          `</a>` +
          `<a href="tel:+918897901867" class="fc-btn fc-call" aria-label="Call Novera True Reality">` +
            `<span class="fc-label">Call Now</span>` +
            `<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>` +
          `</a>`;
        document.body.appendChild(fc);
      }
    })();