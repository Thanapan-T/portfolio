/* Curtain: opening sequence + page transitions (after dolrid.co).
   First visit in a session: a black curtain with {Thanapan Tiratatri}; the
   letters rise in, hold, lift away and the curtain slides up off the page.
   Internal page links: the curtain rises from the bottom with {Work} /
   {About} / {Thanapan Tiratatri}, the browser navigates, and the next page
   opens by lifting it. The <head> snippet adds html.curtain-on before paint. */
window.curtainDone = (() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE_OUT = 'cubic-bezier(.22, 1, .36, 1)', EASE_IO = 'cubic-bezier(.76, 0, .24, 1)';
  const tr = s => (window.tr ? window.tr(s) : s);
  const store = (k, v) => { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) {} };
  const read = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };

  const labelFor = url => {
    const p = url.pathname.toLowerCase();
    if (/\/work\/\d+\.html$/.test(p)) return '';      /* a single work: plain slide, no word */
    if (/\/works\.html$/.test(p)) return 'Work';
    if (/\/about\.html$/.test(p)) return 'About';
    if (/\/index\.html$/.test(p) || /\/$/.test(p)) return 'Thanapan Tiratatri';
    return null;
  };

  const curtain = document.createElement('div');
  curtain.className = 'curtain';
  curtain.dataset.notr = '';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.innerHTML = '<div class="curtain-line"></div>';
  const line = curtain.firstChild;

  /* film grain on the curtain: one small noise tile, made once, shared as --grain */
  /* the tile is kept for the session so every page shows the same grain, and the
     <head> snippet can put it on the black cover from the very first frame */
  try {
    const kept = read('grain');
    if (kept) { root.style.setProperty('--grain', `url(${kept})`); throw 0; }
    const c = document.createElement('canvas');
    c.width = c.height = 160;
    const g = c.getContext('2d'), img = g.createImageData(160, 160), d = img.data;
    /* high contrast: pure black, with sparse hard bright specks (no grey mush) */
    for (let i = 0; i < d.length; i += 4) {
      const r = Math.random();
      d[i] = d[i + 1] = d[i + 2] = r > .86 ? 170 + Math.random() * 85 | 0 : 0;
      d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const url = c.toDataURL();
    root.style.setProperty('--grain', `url(${url})`);
    store('grain', url);
  } catch (e) {}
  const fill = (text, letters) => {
    const chars = ['{', ...(letters ? [...text] : [text]), '}'];
    line.innerHTML = chars.map(c => `<span class="curtain-ch">${c === ' ' ? '&nbsp;' : c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join('');
    return [...line.children];
  };
  const run = (els, kf, opt, step = 0) => Promise.all(els.map((el, i) =>
    el.animate(kf, { ...opt, delay: (opt.delay || 0) + i * step, fill: 'both' }).finished));

  /* Index: the curtain stays until the visual each showreel box opens on is
     ready (window.whenReelsReady, set up further down), showing how far along
     it is; a very slow connection is let in after REELS_MAX all the same */
  const REELS_MAX = 15000;
  const reelsLoaded = () => {
    if (!document.querySelector('.landing .reel') || !window.whenReelsReady) return null;
    const bar = document.createElement('div');
    bar.className = 'curtain-load';
    bar.textContent = tr('Loading reels') + ' 0%';
    curtain.appendChild(bar);
    const done = window.whenReelsReady(f => { bar.textContent = tr('Loading reels') + ' ' + Math.round(f * 100) + '%'; });
    return Promise.race([done, new Promise(r => setTimeout(r, REELS_MAX))]).then(() => {
      bar.textContent = tr('Loading reels') + ' 100%';
      return new Promise(r => setTimeout(r, 150));
    });
  };

  /* ---- arriving ---- */
  const arrive = async () => {
    const label = read('curtain');
    const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    const first = !read('introSeen') || nav.type === 'reload';   /* a refresh replays the opening */
    store('curtain', null);
    store('introSeen', '1');
    if (still || (!label && !first)) { root.classList.remove('curtain-on'); return; }
    document.body.appendChild(curtain);
    root.classList.remove('curtain-on');
    /* let the new page paint once before the curtain moves, so the slide starts smoothly */
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (label) {                                   /* continuing a page change: text already in place */
      if (label === '-') line.innerHTML = ''; else fill(tr(label), false);
      if (label !== '-') await new Promise(r => setTimeout(r, 80));   /* work pages ('-'): no pause */
    } else {                                       /* opening sequence: letters rise in */
      const chars = fill('Thanapan Tiratatri', true);
      if (document.fonts) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 700))]);
      await run(chars, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 600, easing: EASE_OUT, delay: 50 }, 18);
      await new Promise(r => setTimeout(r, 200));
    }
    await reelsLoaded();
    const chars = [...line.children];
    const quick = label === '-';                   /* opening a work page: a quicker plain slide */
    run(chars, [{ transform: 'none' }, { transform: 'translateY(-110%)' }], { duration: 400, easing: 'cubic-bezier(.55, 0, .75, .2)' }, 10);
    await curtain.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }],
      { duration: quick ? 400 : 700, easing: EASE_IO, delay: quick ? 30 : 120, fill: 'both' }).finished;
    curtain.remove();
  };

  /* ---- leaving ---- */
  let leaving = false;
  document.addEventListener('click', e => {
    if (still || leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin && url.protocol !== 'file:') return;
    if (url.pathname === location.pathname) return;            /* same page (#hash links) */
    const isWork = p => /\/work\/\d+\.html$/i.test(p);
    /* work → work: no curtain, except Previous / Next and More Work cards, which get the plain slide */
    if (isWork(location.pathname) && isWork(url.pathname) && !a.closest('.work-nav, .more-work')) return;
    const label = labelFor(url);
    if (label === null) return;
    e.preventDefault();
    leaving = true;
    store('curtain', label || '-');                 /* '-' = curtain with no word */
    if (window.lenis) window.lenis.stop();
    document.querySelectorAll('video').forEach(v => v.pause());   /* free the GPU for the slide */
    const chars = label ? fill(tr(label), false) : (line.innerHTML = '', []);
    chars.forEach(c => (c.style.transform = 'translateY(110%)'));
    curtain.style.transform = 'translateY(100%)';   /* parked just below the screen */
    document.body.appendChild(curtain);
    const go = () => { location.href = a.href; };
    /* one still frame first, so the browser builds the curtain (and its grain layer)
       before it moves: otherwise the slide skips its first frames */
    requestAnimationFrame(() => requestAnimationFrame(() =>
      curtain.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: label ? 550 : 340, easing: EASE_IO, fill: 'both' })
        .finished.then(() => run(chars, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 400, easing: EASE_OUT }, 25))
        .then(go)));
    setTimeout(go, label ? 1500 : 900);   /* safety if animations stall */
  }, true);

  /* back/forward cache: never come back to a closed curtain */
  addEventListener('pageshow', e => {
    if (e.persisted) { leaving = false; curtain.remove(); root.classList.remove('curtain-on'); if (window.lenis) window.lenis.start(); }
  });

  /* safety: whatever happens to the animations, never leave the page covered */
  const safety = new Promise(r => setTimeout(r, document.querySelector('.landing .reel') ? REELS_MAX + 6000 : 3500));
  return Promise.race([arrive(), safety]).then(() => { curtain.remove(); root.classList.remove('curtain-on'); });
})();

/* Smooth scrolling (Lenis). Skipped when the visitor asks for reduced motion
   or the library did not load; everything below falls back to native scroll. */
const lenis = (() => {
  if (!window.Lenis || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const l = new Lenis({ lerp: 0.3, smoothWheel: true });   /* very subtle: settles almost as soon as the wheel stops */
  const raf = t => { l.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  /* pause while the quick view (body.no-scroll) is open */
  new MutationObserver(() => document.body.classList.contains('no-scroll') ? l.stop() : l.start())
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  /* in-page links (#project-7, Top) glide instead of jumping */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.closest('.quick-view')) return;   /* the viewer's Close link is not a jump to the top */
    const id = a.getAttribute('href').slice(1);
    const target = id ? document.getElementById(id) : 0;
    if (target === null) return;
    e.preventDefault();
    l.scrollTo(target || 0);
    if (id) history.replaceState(null, '', '#' + id);
  });
  return l;
})();
window.lenis = lenis;
const smoothScrollTo = el => lenis ? lenis.scrollTo(el) : el.scrollIntoView({ behavior: 'smooth' });

(() => {
  /* Work pages: copy the first image/video (or the one marked data-hero) as a hero shown
     above the text on phones (the original stays in the gallery on desktop and is hidden on phones) */
  const workCols = document.querySelector('#work > .cols-12');
  const first = workCols && (workCols.querySelector('.span-8 figure.media[data-hero]') || workCols.querySelector('.span-8 figure.media'));
  if (first) {
    const hero = first.cloneNode(true);
    hero.classList.add('w-hero');
    hero.querySelectorAll('.zoomable').forEach(el => el.classList.remove('zoomable'));
    /* a video with sound keeps its caption and sound button (wired up by the sound code below) */
    hero.querySelectorAll('button:not(.sound-btn)').forEach(el => el.remove());
    hero.querySelectorAll('figcaption:not(:has(.sound-btn))').forEach(el => el.remove());
    hero.querySelectorAll('img[loading]').forEach(el => el.removeAttribute('loading'));
    first.classList.add('hero-src');
    workCols.insertBefore(hero, workCols.firstElementChild);
  }

  /* Phones, work pages: in each picture group the first (visible) picture runs full width,
     the rest pair up two by two; an odd one out at the end runs full width too,
     so no picture is ever left alone at half size (styles: .m-full) */
  document.querySelectorAll('.work-page #work .grid:not(.video-grid):not(.proc-grid)').forEach(g => {
    const figs = [...g.children].filter(f => f.matches('figure') && !f.classList.contains('hero-src'));
    if (!figs.length) return;
    /* .pairs: matched pairs from the first item, on every screen size (no lead picture) */
    const pairs = g.classList.contains('pairs');
    const lead = pairs ? 0 : 1;
    if (lead) figs[0].classList.add('m-full');
    figs.forEach(f => { if (f.classList.contains('wide')) f.classList.add('m-full'); });   /* a .wide one stays full width on phones too */
    const free = figs.slice(lead).filter(f => !f.classList.contains('m-full'));
    if (free.length % 2 === 1) free[free.length - 1].classList.add('m-full');
    /* pair the rest; each takes a share of the row in proportion to its ratio */
    const ratio = f => new Promise(res => {
      const m = f.querySelector('img, video');
      const src = m && (m.tagName === 'IMG' ? m.currentSrc || m.src : m.poster);
      if (!src) return res(1.5);
      if (m.tagName === 'IMG' && m.naturalWidth) return res(m.naturalWidth / m.naturalHeight);
      const im = new Image();
      im.onload = () => res(im.naturalWidth / im.naturalHeight || 1.5);
      im.onerror = () => res(1.5);
      im.src = src;
    });
    const rest = figs.slice(lead).filter(f => !f.classList.contains('m-full'));
    for (let i = 0; i + 1 < rest.length; i += 2) {
      const a = rest[i], b = rest[i + 1];
      Promise.all([ratio(a), ratio(b)]).then(([ra, rb]) => {
        /* side by side they would be too short (wide videos and renders): one per row on phones */
        if (ra + rb > (+g.dataset.pairMax || 3.2)) {   /* a grid can allow wider pairs (data-pair-max): small process rows */ a.classList.add('m-solo'); b.classList.add('m-solo'); return; }
        a.style.setProperty('--w', `calc((100% - 8px) * ${ra / (ra + rb)})`);
        b.style.setProperty('--w', `calc((100% - 8px) * ${rb / (ra + rb)})`);
      });
    }
  });

  /* Slideshows: click left/right half, numbered "1 / 5" captions */
  document.querySelectorAll('.slideshow').forEach(show => {
    const slides = [...show.querySelectorAll('.slide')];
    let i = 0;
    slides.forEach((s, n) => { const c = s.querySelector('.count'); if (c) c.textContent = `${n + 1} / ${slides.length}`; });
    const go = d => {
      slides[i].classList.remove('active');
      i = (i + d + slides.length) % slides.length;
      slides[i].classList.add('active');
    };
    show.querySelector('.zone.prev').addEventListener('click', () => go(-1));
    show.querySelector('.zone.next').addEventListener('click', () => go(1));
  });

  /* Videos: at most three play at once, the three most in view (decoding
     more at a time makes them stutter); the others hold their frame, and off
     screen everything pauses. A video the visitor started or turned the sound
     on for always plays while on screen; one they paused stays paused.
     They load a screen ahead (first frame only), and a watchdog restarts any
     chosen video the browser has stopped. */
  const vids = [...document.querySelectorAll('video[data-autoplay]')];
  /* work pages (large videos): three; overview pages (small, light thumbnails): six */
  const MAX = document.body.classList.contains('work-page') ? 3 : 6;
  const seen = new Map();                                   /* video -> visible share */
  let allowed = new Set();
  const shown = v => (seen.get(v) || 0) > 0 && v.offsetParent !== null;
  const pick = () => {
    const vis = vids.filter(v => shown(v) && !v.dataset.held);
    const top = v => v.getBoundingClientRect().top;
    vis.sort((a, b) => (!b.muted - !a.muted) || (!!b.dataset.chosen - !!a.dataset.chosen) || (seen.get(b) - seen.get(a)) || (top(a) - top(b)));
    allowed = new Set(vis.slice(0, MAX));
    vis.forEach(v => { if (!v.muted || v.dataset.chosen) allowed.add(v); });
  };
  const want = v => allowed.has(v);
  const start = v => {
    if (v.preload !== 'auto') v.preload = 'auto';
    if (v.paused) v.play().catch(() => {});
  };
  const sync = () => {
    pick();
    vids.forEach(v => {
      if (want(v)) start(v);
      else {
        if (!v.paused) v.pause();
        if (shown(v) && v.preload === 'none') v.preload = 'metadata';   /* in view but waiting: show its frame */
      }
    });
  };
  window.rankVideos = sync;
  Promise.resolve(window.curtainDone).then(() => {
    /* a screen ahead: fetch only the first frame and length, so the videos
       on screen keep the whole connection; the full download starts on screen */
    const near = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && e.target.preload === 'none') e.target.preload = 'metadata';
    }), { rootMargin: '100% 0px' });
    let t = 0;
    const io = new IntersectionObserver(es => {
      es.forEach(e => {
        seen.set(e.target, e.isIntersecting ? e.intersectionRatio : 0);
        if (!e.isIntersecting) delete e.target.dataset.chosen;
      });
      clearTimeout(t); t = setTimeout(sync, 120);           /* settle while scrolling */
    }, { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
    vids.forEach(v => { near.observe(v); io.observe(v); });
    vids.forEach(v => {
      const kick = () => { if (want(v)) setTimeout(() => { if (want(v) && v.paused) v.play().catch(() => {}); }, 250); };
      v.addEventListener('pause', kick);
      v.addEventListener('stalled', kick);
      v.addEventListener('canplay', kick);
      v.addEventListener('ended', () => { if (want(v) && v.loop) { v.currentTime = 0; v.play().catch(() => {}); } });
    });
    setInterval(() => { if (!document.hidden) sync(); }, 1500);

    /* load ahead, in page order, one video at a time: the next ones below the
       screen are fully loaded before the visitor reaches them. Waits while a
       video on screen is still loading, so those always come first. */
    const AHEAD = matchMedia('(max-width: 900px)').matches ? 1.5 : 2.5;   /* screens */
    let warming = null;
    const warm = () => {
      if (warming || document.hidden) return;
      if ([...allowed].some(v => v.readyState < 3)) { setTimeout(warm, 600); return; }
      const next = vids.find(v => {
        if (v.offsetParent === null || v.readyState >= 3 || v.dataset.warmed) return false;
        const r = v.getBoundingClientRect();
        return r.top >= innerHeight * 0.5 && r.top < innerHeight * (1 + AHEAD);
      });
      if (!next) return;
      warming = next;
      next.dataset.warmed = '1';
      next.preload = 'auto';
      if (next.readyState === 0) next.load();
      let done = false;
      const finish = () => { if (done) return; done = true; warming = null; setTimeout(warm, 50); };
      next.addEventListener('canplaythrough', finish, { once: true });
      next.addEventListener('error', finish, { once: true });
      setTimeout(finish, 8000);
    };
    let wt = 0;
    addEventListener('scroll', () => { clearTimeout(wt); wt = setTimeout(warm, 250); }, { passive: true });
    setTimeout(warm, 800);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
    addEventListener('pageshow', sync);
  });

  /* Sound toggle */
  /* muted: a crossed-out speaker + "Tap for sound"; playing: waves + "Sound on" (tap again mutes) */
  const ICON_OFF = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor"/><path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>';
  const ICON_ON  = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor"/><path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>';
  document.querySelectorAll('.sound-btn').forEach(btn => {
    const v = btn.closest('figure').querySelector('video');
    if (!v) return;
    const show = () => {
      const on = !v.muted;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', on);
      btn.innerHTML = (on ? ICON_ON : ICON_OFF) + '<span>' + (on ? 'Sound on' : 'Tap for sound') + '</span>';
      if (window.tr) { const s = btn.querySelector('span'); s.textContent = window.tr(s.textContent); }
    };
    show();
    btn.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      /* only one video plays sound at a time */
      document.querySelectorAll('video').forEach(o => { if (o !== v && !o.muted) { o.muted = true; o.closest('figure')?.querySelector('.sound-btn')?.dispatchEvent(new Event('sound-sync')); } });
      v.muted = !v.muted;
      if (!v.muted) { if (!v.hasAttribute('data-controls')) v.currentTime = 0; delete v.dataset.held; v.dataset.chosen = '1'; v.play().catch(() => {}); }
      show();
      if (window.rankVideos) window.rankVideos();
    });
    btn.addEventListener('sound-sync', show);
  });
  /* Player controls for the longer work videos (data-controls): play / pause,
     a timeline to drag, time, sound and full screen, in the site's type.
     Short loops and the index previews stay live, without controls.
     They still start by themselves on screen; a visitor's pause is kept. */
  (() => {
    const fmt = t => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
    const IC = {
      play:  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11l9-5.5z" fill="currentColor"/></svg>',
      pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h2.8v11H4zM9.2 2.5H12v11H9.2z" fill="currentColor"/></svg>',
      full:  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>',
      exit:  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2v4H2M14 6h-4V2M10 14v-4h4M2 10h4v4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>'
    };
    const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
    document.querySelectorAll('video[data-controls]').forEach(v => {
      const fig = v.closest('figure');
      const capBtn = fig && fig.querySelector('.sound-btn');
      const wrap = document.createElement('div');
      wrap.className = 'vwrap';
      v.parentNode.insertBefore(wrap, v);
      wrap.appendChild(v);
      const bar = document.createElement('div');
      bar.className = 'vc';
      bar.dataset.notr = '';
      bar.innerHTML =
        '<button type="button" class="vc-play" data-cursor="Play" aria-label="Play"></button>' +
        '<span class="vc-time">0:00 / 0:00</span>' +
        '<div class="vc-line" data-cursor="Seek" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
          '<span class="vc-buf"></span><span class="vc-done"></span><span class="vc-knob"></span></div>' +
        (capBtn ? '<button type="button" class="vc-sound" data-cursor="Sound" aria-label="Sound"></button>' : '') +
        '<button type="button" class="vc-full" data-cursor="Full screen" aria-label="Full screen">' + IC.full + '</button>';
      wrap.appendChild(bar);
      const $ = c => bar.querySelector(c);
      const playB = $('.vc-play'), time = $('.vc-time'), line = $('.vc-line'),
            buf = $('.vc-buf'), done = $('.vc-done'), knob = $('.vc-knob'), soundB = $('.vc-sound'), fullB = $('.vc-full');

      const paint = () => {
        const d = v.duration, f = d && isFinite(d) ? v.currentTime / d : 0;
        done.style.width = knob.style.left = (f * 100) + '%';
        line.setAttribute('aria-valuenow', Math.round(f * 100));
        time.textContent = fmt(v.currentTime) + ' / ' + (d && isFinite(d) ? fmt(d) : '0:00');
        if (d && isFinite(d) && v.buffered.length) buf.style.width = (v.buffered.end(v.buffered.length - 1) / d * 100) + '%';
      };
      let raf = 0;
      const loop = () => { paint(); raf = v.paused ? 0 : requestAnimationFrame(loop); };
      const state = () => {
        const p = v.paused;
        playB.innerHTML = p ? IC.play : IC.pause;
        playB.dataset.cursor = p ? 'Play' : 'Pause';
        playB.setAttribute('aria-label', p ? 'Play' : 'Pause');
        v.dataset.cursor = p ? 'Play' : 'Pause';
        wrap.classList.toggle('held', !!v.dataset.held);
        if (!p && !raf) raf = requestAnimationFrame(loop);
        paint();
      };
      const toggle = () => {
        if (v.paused) { delete v.dataset.held; v.dataset.chosen = '1'; if (v.preload !== 'auto') v.preload = 'auto'; v.play().catch(() => {}); }
        else { v.dataset.held = '1'; delete v.dataset.chosen; v.pause(); }
        state();
        if (window.rankVideos) window.rankVideos();
      };
      ['play', 'pause', 'loadedmetadata', 'durationchange'].forEach(t => v.addEventListener(t, state));
      ['progress', 'seeked', 'timeupdate'].forEach(t => v.addEventListener(t, paint));
      playB.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); toggle(); });
      v.addEventListener('click', e => { e.preventDefault(); toggle(); });

      /* timeline: press anywhere on it and drag */
      let pending = null;                        /* a jump asked for before the length is known */
      const seek = e => {
        const r = line.getBoundingClientRect(), d = v.duration;
        const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        if (!d || !isFinite(d)) {
          pending = f;
          done.style.width = knob.style.left = (f * 100) + '%';
          if (v.preload !== 'auto') v.preload = 'auto';
          if (v.readyState === 0) v.load();
          return;
        }
        pending = null;
        v.currentTime = f * d;
        paint();
      };
      v.addEventListener('loadedmetadata', () => {
        if (pending !== null && isFinite(v.duration)) { v.currentTime = pending * v.duration; pending = null; paint(); }
      });
      line.addEventListener('pointerdown', e => {
        e.preventDefault(); e.stopPropagation();
        if (v.preload !== 'auto') v.preload = 'auto';
        line.setPointerCapture(e.pointerId);
        wrap.classList.add('drag');
        seek(e);
      });
      line.addEventListener('pointermove', e => { if (wrap.classList.contains('drag')) seek(e); });
      const end = () => wrap.classList.remove('drag');
      line.addEventListener('pointerup', end);
      line.addEventListener('pointercancel', end);
      line.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); });
      line.addEventListener('keydown', e => {
        const k = { ArrowLeft: -5, ArrowRight: 5, Home: -1e9, End: 1e9 }[e.key];
        if (k === undefined || !isFinite(v.duration)) return;
        e.preventDefault();
        v.currentTime = Math.min(v.duration - .1, Math.max(0, v.currentTime + k));
        paint();
      });

      /* sound: the same switch as the caption's "Tap for sound" */
      if (soundB) {
        const s = () => { soundB.innerHTML = v.muted ? ICON_OFF : ICON_ON; soundB.dataset.cursor = v.muted ? 'Sound on' : 'Mute'; soundB.classList.toggle('on', !v.muted); };
        s();
        v.addEventListener('volumechange', s);
        soundB.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); capBtn.click(); });
      }

      /* full screen: the player itself; iPhone falls back to its own player */
      fullB.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
        delete v.dataset.held;
        v.dataset.chosen = '1';
        if (v.preload !== 'auto') v.preload = 'auto';
        const native = () => { if (v.requestFullscreen) return v.requestFullscreen().catch(() => v.webkitEnterFullscreen && v.webkitEnterFullscreen()); if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); };
        if (wrap.requestFullscreen) wrap.requestFullscreen().catch(native);
        else if (wrap.webkitRequestFullscreen) wrap.webkitRequestFullscreen();
        else native();
        v.play().catch(() => {});
        if (window.rankVideos) window.rankVideos();
      });
      const fsChange = () => {
        const on = fsEl() === wrap;
        wrap.classList.toggle('fs', on);
        fullB.innerHTML = on ? IC.exit : IC.full;
        fullB.dataset.cursor = on ? 'Exit full screen' : 'Full screen';
      };
      document.addEventListener('fullscreenchange', fsChange);
      document.addEventListener('webkitfullscreenchange', fsChange);

      /* the bar fades away while the video plays and the pointer rests */
      let idle = 0;
      wrap.addEventListener('pointermove', () => {
        wrap.classList.remove('idle');
        clearTimeout(idle);
        idle = setTimeout(() => { if (!v.paused && !wrap.classList.contains('drag')) wrap.classList.add('idle'); }, 2200);
      });
      state();
    });
  })();

  /* TH / EN switch: relabel the buttons */
  document.addEventListener('click', e => { if (e.target.closest('.lang-toggle')) setTimeout(() => document.querySelectorAll('.sound-btn').forEach(b => b.dispatchEvent(new Event('sound-sync'))), 0); });

  /* Works page filter — driven by the URL hash (#all, #exhibition, #live)
     so the centre nav can link here from any page */
  const posts = document.querySelectorAll('.works .post');
  if (posts.length) {
    const cats = ['all', 'exhibition', 'live', 'illustration'];
    const alias = { installation: 'exhibition', spatial: 'exhibition' };   // old links
    const apply = () => {
      let cat = location.hash.slice(1);
      cat = alias[cat] || cat;
      if (!cats.includes(cat)) cat = 'all';
      /* data-also lists any extra categories a work belongs to (e.g. Passage Upon the Sea: live + exhibition) */
      posts.forEach(p => { p.hidden = cat !== 'all' && p.dataset.cat !== cat && !(p.dataset.also || '').split(' ').includes(cat); });
      const empty = document.querySelector('.works-empty');
      if (empty) empty.classList.toggle('show', ![...posts].some(p => !p.hidden));
      document.querySelectorAll('.site-nav .center a, .works-filter a').forEach(a => {
        a.classList.toggle('active', a.hash === '#' + cat);
      });
    };
    addEventListener('hashchange', apply);
    apply();
  }

  /* Quick view (lightbox) — cycles within a project's gallery */
  const qv = document.querySelector('.quick-view');
  if (!qv) return;
  const qvImg = qv.querySelector('img');
  const qvCap = qv.querySelector('.qv-cap');
  let set = [], at = 0;
  const show = () => {
    const img = set[at];
    qvImg.src = img.currentSrc || img.src;
    qvImg.alt = img.alt;
    const cap = img.closest('figure')?.querySelector('figcaption');
    qvCap.textContent = cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '';
  };
  const open = img => {
    set = [...img.closest('.span-8').querySelectorAll('img.zoomable')];
    at = set.indexOf(img);
    show();
    qv.classList.add('open');
    document.body.classList.add('no-scroll');
  };
  const close = () => { qv.classList.remove('open'); document.body.classList.remove('no-scroll'); };
  const step = d => { at = (at + d + set.length) % set.length; show(); };
  document.querySelectorAll('img.zoomable').forEach(img => img.addEventListener('click', () => open(img)));
  qv.querySelector('.qv-zone.prev').addEventListener('click', () => step(-1));
  qv.querySelector('.qv-zone.next').addEventListener('click', () => step(1));
  /* a click anywhere closes the viewer, except the narrow strips at the sides (previous / next) */
  qv.addEventListener('click', e => { if (e.target.closest('.qv-zone')) return; e.preventDefault(); close(); });
  document.addEventListener('keydown', e => {
    if (!qv.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
})();


/* Index: pick a category of selected works (Exhibition / Live Visuals) */
(() => {
  const picks = document.querySelectorAll('[data-pick]');
  if (!picks.length) return;
  const set = cat => {
    if (cat === 'all') delete document.body.dataset.filter;
    else document.body.dataset.filter = cat;
    document.querySelectorAll('.landing .pick').forEach(b => {
      const on = b.dataset.pick === cat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
  };
  picks.forEach(b => b.addEventListener('click', () => {
    const cat = b.dataset.pick;
    const same = cat !== 'all' && document.body.dataset.filter === cat;
    set(same ? 'all' : cat);
    if (!same && cat !== 'all') {
      const first = document.querySelector(`.project[data-cat="${cat}"]`) || document.querySelector(`.empty-cat[data-cat="${cat}"]`);
      if (first) smoothScrollTo(first);
    }
  }));
  /* a category is picked: a click anywhere else on the landing (outside the
     three categories, links and buttons) puts it back to the default view */
  const landing = document.querySelector('.landing');
  if (landing) landing.addEventListener('click', e => {
    if (!document.body.dataset.filter) return;
    if (e.target.closest('[data-pick], .band-head, .band, .reel, a, button')) return;
    set('all');
  });
})();

/* Index landing: each category's works list scrolls as a slow vertical
   carousel, in its two columns. Every column loops on its own and is
   repeated as often as needed to fill its window; every list slides down
   and each column starts at a different point. Pointing at a
   work slides it to the middle of its column and highlights it (its preview
   keeps playing, see the hover code below); leaving the panel resumes the
   loop. Runs before the hover-preview code, so the copies get previews too.
   Phones loop the same way (no hover there: a tap just opens the work).
   Reduced motion keeps the static list. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const landing = document.querySelector('.landing');
  if (!landing || landing.classList.contains('no-lists')) return;   /* lists hidden: the reels shuffle instead */
  const canHover = matchMedia('(hover: hover)').matches;
  const SPEED = 16;                                  /* px per second */
  const bands = [], rows = [];

  /* names drifting under a still pointer are not a choice: only accept a
     hover that comes with real pointer movement */
  let mx = -1, my = -1, lastMove = 0;
  addEventListener('mousemove', e => {
    if (e.clientX !== mx || e.clientY !== my) { mx = e.clientX; my = e.clientY; lastMove = performance.now(); }
  }, { passive: true });

  const setFocus = (state, a) => {
    if (state.focus === a) return;
    if (state.focus) {
      state.focus.closest('.entry').classList.remove('focus');
      state.focus.dispatchEvent(new Event('carousel-blur', { bubbles: true }));
    }
    state.focus = a;
    if (a) { a.closest('.entry').classList.add('focus'); a.dispatchEvent(new Event('carousel-focus', { bubbles: true })); }
    state.band.classList.toggle('has-focus', !!a);
  };

  /* repeat a column's works until one loop plus a full window is covered */
  const fill = row => {
    const { track, entries, col } = row;
    const loopLen = () => (row.first ? row.first.offsetTop - entries[0].offsetTop : track.scrollHeight);
    const addCopy = () => entries.forEach((e, i) => {
      const copy = e.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('a').forEach(a => (a.tabIndex = -1));
      track.appendChild(copy);
      if (!row.first && i === 0) row.first = copy;
      row.links.push(copy.querySelector('a'));
    });
    if (!row.first) addCopy();
    row.loop = loopLen();
    let guard = 0;
    while (row.loop > 0 && track.scrollHeight < row.loop * 2 + col.clientHeight && guard++ < 20) addCopy();
  };

  const phoneMq = matchMedia('(max-width: 900px)');
  const phone = phoneMq.matches;
  /* the lists are built for one layout: crossing the phone width rebuilds them */
  phoneMq.addEventListener('change', () => location.reload());
  document.querySelectorAll('.landing .band').forEach((band, b) => {
    let cols = [...band.children].filter(c => c.querySelector('.entry'));
    /* phones: one list down the left half, so the reel shows on the right */
    if (cols.length > 1) {
      cols.slice(1).forEach(c => { c.querySelectorAll('.entry').forEach(e => cols[0].appendChild(e)); c.remove(); });
      cols = [cols[0]];
    }
    if (!cols.length) return;
    const state = { band, key: [...band.classList].find(c => /^b\d$/.test(c)), focus: null };
    bands.push(state);
    band.classList.add('carousel');
    cols.forEach((col, c) => {
      const entries = [...col.querySelectorAll('.entry')];
      const track = document.createElement('div');
      track.className = 'band-track';
      entries.forEach(e => track.appendChild(e));
      col.replaceChildren(track);
      col.classList.add('band-col');
      const row = { state, col, track, entries, first: null, links: entries.map(e => e.querySelector('a')),
                    dir: 1, start: (0.15 + b * 0.3 + c * 0.45) % 1, loop: 0, y: 0, target: null, onLinks: 0 };
      rows.push(row);
    });
  });
  if (!rows.length) return;

  const listen = row => row.links.slice(row.onLinks).forEach(a => {
    const pick = moved => {
      const { state } = row;
      if (state.focus === a || !row.loop) return;
      if (state.focus && !moved && performance.now() - lastMove > 80) return;
      setFocus(state, a);
      const en = a.closest('.entry');
      let t = row.col.clientHeight / 2 - (en.offsetTop + en.offsetHeight / 2);
      t += Math.round((row.y - t) / row.loop) * row.loop;      /* the nearest copy */
      row.target = t;
    };
    a.addEventListener('mouseenter', () => pick(false));
    /* the pointer moving over a name is always a real choice */
    a.addEventListener('mousemove', e => { if (e.movementX || e.movementY) pick(true); });
  });
  const measure = () => rows.forEach(r => { fill(r); listen(r); r.onLinks = r.links.length; });
  measure();
  rows.forEach(r => { r.y = -r.loop * r.start; });
  addEventListener('resize', measure);
  if (document.fonts) document.fonts.ready.then(measure);

  const hovered = key => { if (!canHover) return false; try { return landing.matches(`:has(.${key}:hover)`); } catch (e) { return false; } };
  let last = 0;
  const tick = t => {
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
    last = t;
    bands.forEach(s => { s.hover = hovered(s.key); if (!s.hover && s.focus) setFocus(s, null); });
    rows.forEach(r => {
      if (!r.loop) return;
      if (r.state.hover) {
        if (r.target !== null) r.y += (r.target - r.y) * Math.min(1, dt * 6);   /* ease to the work */
      } else {
        r.target = null;
        r.y += r.dir * SPEED * dt;
      }
      if (r.y > 0) { r.y -= r.loop; if (r.target !== null) r.target -= r.loop; }
      else if (r.y <= -r.loop) { r.y += r.loop; if (r.target !== null) r.target += r.loop; }
      r.track.style.transform = `translate3d(0, ${r.y.toFixed(2)}px, 0)`;
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

/* Index showreels: each category box cross-fades through its visuals,
   all three changing together */
(() => {
  const reels = document.querySelectorAll('.landing .reel');
  if (!reels.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CYCLE = 5000;                                        /* ms per visual */
  /* one shared clock: the three boxes always change at the same moment */
  const ticking = new Set();
  let clock = null;
  const join = f => { ticking.add(f); if (!clock) clock = setInterval(() => ticking.forEach(g => g()), CYCLE); };
  const leave = f => { ticking.delete(f); if (!ticking.size) { clearInterval(clock); clock = null; } };
  reels.forEach((reel, r) => {
    const items = [...reel.children];
    /* each visual is shown whole (contain) over a blurred copy that fills the panel */
    const backs = items.map(el => {
      el.classList.add('fg');
      const bg = document.createElement('img');
      bg.className = 'bg';
      bg.alt = '';
      bg.loading = 'lazy';
      bg.src = el.tagName === 'VIDEO' ? el.poster : el.getAttribute('src');
      reel.insertBefore(bg, el);
      return bg;
    });
    let i = 0, visible = false;
    const show = n => {
      items.forEach((el, k) => {
        const on = k === n;
        el.classList.toggle('on', on);
        backs[k].classList.toggle('on', on);
        if (el.tagName === 'VIDEO') {
          if (on && visible) {
            if (!el.src && el.dataset.src) { el.preload = 'auto'; el.src = el.dataset.src; }
            el.play().catch(() => {});
            /* not ready yet: try again as soon as it can play */
            if (el.readyState < 3) el.addEventListener('canplay', () => { if (el.classList.contains('on')) el.play().catch(() => {}); }, { once: true });
          } else el.pause();
        }
      });
      /* the next visual starts loading while this one plays, so the change never waits */
      const nx = items[(n + 1) % items.length];
      if (visible && nx && nx.tagName === 'VIDEO' && !nx.getAttribute('src') && nx.dataset.src) { nx.preload = 'auto'; nx.src = nx.dataset.src; }
    };
    const advance = () => { i = (i + 1) % items.length; show(i); };
    const start = () => { if (!still) join(advance); };
    const stop = () => leave(advance);
    /* each box opens on a different visual, unless it names its own (data-start) */
    i = (reel.dataset.start !== undefined ? +reel.dataset.start || 0 : r) % items.length;
    show(i);
    /* wait for the curtain to lift: decoding videos under it makes the intro stutter */
    Promise.resolve(window.curtainDone).then(() => new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) { stop(); show(i); return; }
      show(i); start();
    }).observe(reel));
  });
  /* on arrival the three columns open with the same masked slide-up as the work thumbnails
     (styles: .reel.reveal), one just after the other; the classes go once it has played */
  if (!still) {
    reels.forEach((reel, r) => { reel.style.setProperty('--ri', r); reel.classList.add('reveal'); });
    Promise.resolve(window.curtainDone).then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      reels.forEach(reel => reel.classList.add('in'));
      setTimeout(() => reels.forEach(reel => reel.classList.remove('reveal', 'in')), 900);
    })));
  }
  /* a browser that refused to autoplay (iOS Low Power Mode) gets it on the first touch or scroll */
  const kick = () => document.querySelectorAll('.landing .reel video.on').forEach(v => { if (v.paused) v.play().catch(() => {}); });
  /* watchdog: a showreel or preview video showing on screen never stays stopped */
  setInterval(() => {
    if (document.hidden) return;
    document.querySelectorAll('.landing .reel > video.on').forEach(v => {
      if (!v.paused || !v.getAttribute('src')) return;
      const r = v.parentNode.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) v.play().catch(() => {});
    });
  }, 1500);
  ['touchstart', 'scroll', 'pointerdown'].forEach(t => addEventListener(t, kick, { passive: true, once: true }));
})();

/* Work pages: the two text columns (title + description) pin as one unit.
   Both get the height of the taller one, and a shared sticky top: 64px when
   it fits on screen, otherwise negative so it pins once its end is visible. */
(() => {
  const row = document.querySelector('.work-page #work .cols-12');
  if (!row) return;
  const cols = [...row.children].filter(el => el.classList.contains('span-2'));
  if (cols.length < 2) return;
  const NAV = 64, PAD = 20;
  const fit = () => {
    row.style.removeProperty('--pin-h');
    const h = Math.max(...cols.map(c => c.offsetHeight));
    row.style.setProperty('--pin-h', h + 'px');
    row.style.setProperty('--pin-top', Math.min(NAV, innerHeight - h - PAD) + 'px');
  };
  fit();
  addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(cols[1]);
})();

/* Index: masked slide-up reveal for every work image as it scrolls into view */
(() => {
  if (!document.querySelector('.landing')) return;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  /* watch the figure, not the thumb: a fully clipped element never counts as visible */
  /* a video card slides up once its first frame is there (at most 1.5 s), so
     it never arrives empty */
  const ready = v => new Promise(res => {
    if (!v || v.readyState >= 2) return res();
    if (v.preload === 'none') v.preload = 'auto';
    if (v.readyState === 0 && v.networkState !== 2) v.load();
    v.addEventListener('loadeddata', res, { once: true });
    setTimeout(res, 600);
  });
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const t = e.target.querySelector('.thumb');
    ready(t.querySelector('video')).then(() => t.classList.add('in'));
  }), { rootMargin: '0px 0px -3% 0px', threshold: 0.05 });
  document.querySelectorAll('.project .card').forEach(card => {
    card.querySelectorAll('.thumb').forEach((t, i) => {
      t.style.setProperty('--i', i);
      t.classList.add('reveal');
      io.observe(t.parentElement);
    });
  });
})();

/* More Work: a few cards (the ones whose picture is a video frame) play a short,
   silent preview loop (media/NN/mw.mp4, ~100-400 KB) while on screen */
(() => {
  const ANIMATED = ['01', '08', '15', '17'];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const vids = [];
  document.querySelectorAll('.more-work .mw-card').forEach(card => {
    const n = (card.getAttribute('href').match(/(\d+)\.html$/) || [])[1];
    const img = card.querySelector('img');
    if (!img || !ANIMATED.includes(n)) return;
    const v = document.createElement('video');
    v.muted = v.loop = v.playsInline = true;
    v.preload = 'none';
    v.poster = img.getAttribute('src');                       /* same frame as before until it plays */
    v.dataset.src = img.getAttribute('src').replace(/[^/]+$/, 'mw.mp4');
    v.setAttribute('aria-label', img.alt);
    img.replaceWith(v);
    vids.push(v);
  });
  if (!vids.length) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: .2 });
  vids.forEach(v => io.observe(v));
})();

/* Nav: mark (and grey out) the tab for the current section: the name on the
   home page, Works on the works list and single work pages, About on About */
(() => {
  const here = location.pathname.toLowerCase();
  const section = /\/work\/\d+\.html$/.test(here) || /\/works\.html$/.test(here) ? 'works.html'
    : /\/about\.html$/.test(here) ? 'about.html' : 'index.html';
  document.querySelectorAll('.site-nav .menu a, .site-nav .left .name').forEach(a => {
    if (a.getAttribute('href').toLowerCase().endsWith(section)) a.setAttribute('aria-current', 'page');
  });
})();

/* Index: Capabilities lines slide in from the left (masked) when the section
   scrolls into view; lines follow each other, each column a beat later */
(() => {
  const sec = document.querySelector('.capabilities') || document.querySelector('.cap-list')?.closest('section');   /* index, or the About page */
  if (!sec || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  sec.querySelectorAll('.cap-group').forEach((g, gi) => {
    g.querySelectorAll('p').forEach((p, li) => {
      const line = document.createElement('span');
      line.className = 'cap-line';
      while (p.firstChild) line.appendChild(p.firstChild);   /* text + icon move inside the sliding span */
      p.appendChild(line);
      p.classList.add('cap-mask');
      p.style.setProperty('--d', (gi * .15 + li * .07).toFixed(2) + 's');
    });
  });
  if (document.querySelector('.landing')) return;   /* index text no longer animates: only the photos do */
  sec.classList.add('cap-anim');
  Promise.resolve(window.curtainDone).then(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      sec.classList.add('in');
      io.disconnect();
    }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(sec);
  });
})();

/* Custom cursor: a dot that becomes the category icon over a work (hexagon =
   Exhibition, circles = Live Visuals & Stage, square = Design & Experiment), with a
   small label saying what a click will do. Mouse/trackpad only. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const SHAPES = {
    exhibition:   ['ic-hex',    'M-9.1 15.8C-8.3 16 -8.3 15.1 -6.8 15C-5.4 15 -2.4 15.3 -0.3 15.4C1.8 15.5 4.3 15.9 5.8 15.8C7.3 15.8 8 15.8 8.8 15.3C9.7 14.7 10 13.7 10.6 12.5C11.3 11.3 12 9.6 13 8.1C14 6.5 15.7 4.4 16.5 3.1C17.3 1.8 18 1 17.9 0.1C17.8 -0.9 16.7 -1.2 15.9 -2.6C15 -3.9 14 -6.2 13 -8.1C11.9 -9.9 10.2 -12.4 9.5 -13.7C8.7 -14.9 9.1 -15.2 8.5 -15.6C7.9 -16 7.6 -16 6.1 -16C4.6 -16 1.7 -15.6 -0.4 -15.4C-2.5 -15.2 -5.1 -14.9 -6.6 -14.8C-8.1 -14.7 -8.9 -15.1 -9.5 -14.7C-10.2 -14.3 -9.8 -13.6 -10.5 -12.3C-11.2 -11.1 -12.6 -9 -13.7 -7.2C-14.8 -5.5 -16.4 -3.1 -17.1 -1.8C-17.8 -0.5 -18 -0.1 -17.8 0.6C-17.7 1.4 -16.9 1.4 -16.1 2.7C-15.4 3.9 -14.2 6.5 -13.4 8.3C-12.6 10.1 -11.9 12.2 -11.2 13.5C-10.4 14.7 -9.8 15.5 -9.1 15.8ZM-8.9 7.7C-8.9 7.8 -8.8 7.9 -8.8 8C-8.6 8.4 -8.3 8.8 -8.1 9.1C-7.8 9.6 -7.6 10 -7.4 10.5C-7.1 10.9 -7 11.2 -6.6 11.4C-5.8 11.7 -5.3 10.7 -3.8 10.7C-2.2 10.6 1.1 10.9 2.7 11C4.4 11.2 5.2 12 6.1 11.5C6.9 11 7.1 9.5 8 8C8.9 6.5 10.7 3.6 11.5 2.3C12.2 1.1 12.5 1.1 12.4 0.3C12.4 -0.4 11.9 -0.8 11.2 -2.2C10.5 -3.6 9 -6.6 8 -8.1C7.1 -9.6 6.7 -10.7 5.8 -11.2C4.8 -11.8 4.2 -11.3 2.6 -11.4C1 -11.5 -2.4 -11.7 -4 -11.7C-5.6 -11.6 -6.2 -11.7 -6.9 -11.2C-7.6 -10.7 -7.3 -10.1 -8.1 -8.7C-8.9 -7.3 -10.7 -4.3 -11.5 -2.7C-12.4 -1.2 -13.2 -0.3 -13.2 0.7C-13.3 1.8 -12.5 2.3 -11.7 3.7C-11.7 3.7 -11.6 3.8 -11.6 3.8C-11.6 3.8 -11.6 3.9 -11.6 3.9C-11.3 4.3 -10.8 4.9 -10.4 5.2C-9.6 6 -9.3 5.8 -9.1 7.1C-9 7.3 -9 7.5 -8.9 7.7ZM-3.8 6.6C-2.9 7.1 -1.9 5.9 -0.7 5.9C0.5 5.8 2.3 6.6 3.3 6.2C4.3 5.9 4.4 4.6 5.1 3.5C5.7 2.4 7.1 1 7.2 -0.2C7.3 -1.4 6.4 -2.7 5.7 -3.7C5.1 -4.7 4.2 -5.7 3.2 -6C2.2 -6.3 1.1 -5.6 -0 -5.6C-1.2 -5.6 -2.7 -6.6 -3.7 -6.2C-4.7 -5.8 -5.5 -4.2 -6.2 -3.2C-6.8 -2.2 -7.8 -1.2 -7.8 -0.2C-7.8 0.8 -7 1.5 -6.3 2.7C-5.7 3.8 -4.7 6.1 -3.8 6.6Z'],
    live:         ['ic-circle', 'M14.5 -11C14.7 -10.6 15 -10.2 15.3 -9.6C15.8 -8.3 16.2 -6.9 16.6 -5.5C17.1 -3.6 17.5 -1.3 17.5 0.7C17.4 2.7 17 4.6 16.4 6.3C15.9 8.1 15.4 9.7 14.3 11.1C13.3 12.5 11.9 13.6 10.4 14.7C8.8 15.7 6.9 16.7 5.2 17.3C3.5 17.8 1.9 18 0 17.8C-1.8 17.6 -4.3 16.8 -6.1 16.1C-7.9 15.5 -9.2 15 -10.6 14.1C-12 13.2 -13.4 12.2 -14.4 10.7C-15.5 9.3 -16.2 7.2 -16.7 5.3C-17.1 3.4 -17.1 1.2 -17.1 -0.6C-17.2 -2.3 -17.5 -3.7 -17 -5.2C-16.4 -6.7 -15.1 -8.2 -14 -9.7C-12.9 -11.1 -11.5 -12.9 -10.2 -14.1C-8.9 -15.3 -7.7 -16.2 -6 -16.8C-4.4 -17.5 -2.1 -17.8 -0.2 -17.9C1.6 -18 3.2 -17.9 4.9 -17.3C6 -17 7.2 -16.3 8.3 -15.6C8.2 -15.6 8.5 -15.3 8.5 -15.3C9.5 -14.3 9.4 -14.1 9.8 -13C10.1 -12.1 10.9 -12 11.7 -11.9C13.2 -11.9 13.9 -11.8 14.5 -11ZM-11.3 5.8C-11.3 5.8 -11.3 5.7 -11.3 5.7C-12.2 4.1 -12.8 2.3 -12.8 0.3C-12.7 -1.8 -12 -4.6 -10.8 -6.6C-9.6 -8.6 -7.6 -10.5 -5.9 -11.4C-4.1 -12.4 -2.3 -12.4 -0.2 -12.2C1.8 -12 4.7 -11.1 6.6 -10.1C8.5 -9.1 10.1 -7.9 11.1 -6.2C12 -4.6 12.2 -2.2 12.1 -0.1C12 1.9 11.7 4.3 10.6 6C9.5 7.8 7.4 9.1 5.7 10.2C3.9 11.3 2.1 12.8 0 12.8C-0.6 12.8 -1.3 12.6 -2.1 12.4C-3.1 12.1 -4 11.7 -5 11.3C-5.5 11 -6.2 10.7 -6.7 10.4C-7.1 10.1 -7.3 9.9 -7.4 9.3C-7.4 9.2 -7.4 9.1 -7.5 9C-7.5 8.7 -7.6 8.4 -8 8.1C-8 8.1 -8.1 8.1 -8.1 8C-8.8 7.7 -9.7 7.7 -10.4 7.3C-11.1 7 -11 6.3 -11.3 5.8Z|M0 7.4C-1.8 7.2 -4.4 5.8 -5.7 4.5C-6.9 3.3 -7.5 1.4 -7.4 -0.1C-7.4 -1.7 -6.6 -3.6 -5.3 -4.8C-4.1 -6 -1.8 -7.3 0 -7.5C1.9 -7.6 4.4 -7 5.6 -5.7C6.8 -4.4 7 -1.6 7 0.4C7 2.3 6.5 4.7 5.4 5.9C4.2 7.1 1.9 7.7 0 7.4Z'],
    illustration: ['ic-square', 'M-16.9 -16.6C-16.3 -17.3 -15.9 -17.3 -14 -17.3C-12 -17.4 -8.4 -17 -5.3 -16.9C-2.2 -16.8 1.6 -16.4 4.6 -16.5C7.7 -16.5 11.2 -16.9 13.2 -17C15.3 -17.2 16.6 -18 17.2 -17.3C17.7 -16.6 16.5 -15.1 16.5 -12.9C16.4 -10.7 16.9 -7.2 16.9 -4.2C17 -1.2 17 2.2 16.9 5.1C16.8 8.1 16.3 11.4 16.3 13.3C16.2 15.2 17.1 16.1 16.5 16.6C15.9 17.1 14.5 16.3 12.6 16.3C10.6 16.3 7.6 16.7 4.7 16.8C1.8 16.8 -1.8 16.3 -4.9 16.4C-7.9 16.4 -11.5 16.7 -13.6 16.9C-15.6 17.1 -16.5 18 -17.1 17.5C-17.7 17.1 -17.3 16.1 -17.2 14.1C-17.2 12.1 -16.9 8.8 -16.8 5.7C-16.8 2.6 -16.9 -1.4 -17 -4.5C-17.1 -7.6 -17.3 -10.7 -17.3 -12.8C-17.3 -14.8 -17.4 -15.8 -16.9 -16.6ZM-12.9 0.3C-12.9 0.2 -12.9 0.2 -12.9 0.1C-12.9 -2.6 -12.9 -6 -12.9 -8.1C-12.9 -10.2 -13.3 -11.6 -12.7 -12.4C-12.1 -13.2 -11.3 -12.9 -9.2 -13C-7.1 -13 -3.2 -12.8 -0.3 -12.7C2.7 -12.6 6.3 -12.3 8.4 -12.3C10.5 -12.4 11.8 -13.3 12.5 -12.8C13.3 -12.2 12.9 -11.2 12.9 -9C12.8 -8 12.7 -6.6 12.6 -5C12.7 -5 12.4 -4.4 12.3 -4.3C12.1 -3.9 11.7 -3.5 11.6 -3.1C11.4 -2.6 11.5 -2.3 11.7 -2C11.9 -1.6 12 -1.4 12.1 -1.3C12.2 -1 12.3 -0.7 12.4 -0.3C12.5 0.4 12.5 1 12.4 1.7C12.4 1.9 12.4 2.1 12.4 2.3C12.4 3.3 12.4 4.2 12.5 5.2C12.6 6.8 12.7 8.3 12.7 9.3C12.7 11.4 13.4 12.2 12.7 12.8C11.9 13.4 10.4 12.7 8.2 12.6C6.1 12.6 2.6 12.6 -0.3 12.5C-3.2 12.4 -7.2 12.2 -9.3 12.3C-11.4 12.3 -12.4 13.3 -12.9 12.6C-13.5 12 -12.6 10.5 -12.6 8.4C-12.6 7.6 -12.6 6.6 -12.7 5.5C-12.7 5.1 -12.6 4.8 -12.5 4.5C-12.1 3.4 -11.3 3.1 -12.1 2C-12.3 1.8 -12.4 1.7 -12.4 1.6C-12.8 1.1 -13 0.7 -12.9 0.3ZM-6.8 -6.5C-5.8 -7.7 -2.6 -6.8 -0.4 -6.8C1.9 -6.8 5.3 -7.8 6.5 -6.7C7.6 -5.5 6.4 -2 6.5 0.2C6.5 2.4 7.6 5.6 6.6 6.7C5.5 7.7 2.3 6.5 0 6.6C-2.2 6.6 -5.8 7.9 -6.9 6.9C-8.1 5.9 -6.8 2.6 -6.7 0.4C-6.7 -1.9 -7.9 -5.3 -6.8 -6.5Z'],
  };
  const tr = s => (window.tr ? window.tr(s) : s);
  /* the animated category logos (exhibition / live / digital), relative to this script */
  const ICON_FILE = { exhibition: 'exhibition', live: 'live', illustration: 'digital' };
  const ICON_BASE = (document.querySelector('script[src*="site.js"]')?.src || '').replace(/site\.js.*$/, '') + 'media/icons/';

  const cur = document.createElement('div');
  cur.className = 'cursor';
  cur.setAttribute('aria-hidden', 'true');
  cur.dataset.notr = '';
  cur.innerHTML = '<span class="cursor-mark"><span class="cursor-dot"></span>' +
    '<img class="cat-icon" alt=""></span>' +
    '<span class="cursor-label"></span>';
  document.body.appendChild(cur);
  document.documentElement.classList.add('has-cursor');
  const icon = cur.querySelector('img.cat-icon'), label = cur.querySelector('.cursor-label');

  /* work pages: the category comes from the icon in the page heading */
  const kick = document.querySelector('.w-kicker .cat-icon');
  const pageCat = kick ? Object.keys(SHAPES).find(k => kick.classList.contains(SHAPES[k][0])) : null;

  const categoryOf = t => {
    const c = t.closest('[data-cat]');
    if (c) return c.dataset.cat;
    const p = t.closest('[data-pick]');
    if (p && SHAPES[p.dataset.pick]) return p.dataset.pick;
    return pageCat;
  };
  const actionOf = t => {
    const own = t.closest('[data-cursor]');
    if (own) return own.dataset.cursor;
    if (t.closest('.qv-zone.prev')) return 'Previous';
    if (t.closest('.qv-zone.next')) return 'Next';
    if (t.closest('.quick-view')) return 'Close';
    if (t.closest('img.zoomable')) return 'Enlarge';
    if (t.closest('.lang-toggle')) return 'Switch language';
    if (t.closest('.reel.shuffling')) return 'View project';
    if (document.body.dataset.filter && t.closest('.landing') && !t.closest('[data-pick], .band-head, .band, .reel, a, button')) return 'Show all';
    if (t.closest('.reel[data-pick], .pick')) return 'View category';
    const a = t.closest('a[href], button');
    if (!a) return '';
    if (a.closest('.work-nav .prev')) return 'Previous work';
    if (a.closest('.work-nav .next')) return 'Next work';
    if (a.matches('.thumb, .post, .mw-card')) return 'View project';
    if (a.closest('.landing .entry')) return 'Jump to work';
    if (a.closest('.works-filter')) return 'Filter';
    const href = a.getAttribute('href') || '';
    if (href.startsWith('mailto:')) return 'Send email';
    if (/instagram\.com/.test(href)) return 'Instagram';
    if (href === '#' || href === '#top') return 'Back to top';
    if (a.matches('.role')) return 'All works';
    if (a.matches('.name')) return 'Home';
    if (a.target === '_blank') return 'Open link';
    return a.tagName === 'BUTTON' ? 'Select' : 'Open';
  };

  let shownCat = null;
  const update = t => {
    if (!(t instanceof Element)) return;
    const cat = categoryOf(t), act = actionOf(t);
    if (cat !== shownCat) {
      shownCat = cat;
      if (cat) {
        icon.setAttribute('class', 'cat-icon ' + SHAPES[cat][0]);
        icon.src = ICON_BASE + ICON_FILE[cat] + (matchMedia('(prefers-reduced-motion: reduce)').matches ? '.png' : '.webp');
      }
    }
    cur.classList.toggle('is-cat', !!cat);
    cur.classList.toggle('is-action', !!act);
    cur.classList.toggle('is-blob', !!t.closest('.see-more-link'));
    if (act) label.textContent = tr(act);
  };

  let x = -100, y = -100, tx = x, ty = y, moving = false;
  const loop = () => {
    x += (tx - x) * 0.3; y += (ty - y) * 0.3;
    cur.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.1) requestAnimationFrame(loop); else moving = false;
  };
  const kick2 = () => { if (!moving) { moving = true; requestAnimationFrame(loop); } };
  addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    if (!cur.classList.contains('on')) { x = tx; y = ty; cur.classList.add('on'); }
    kick2();
  }, { passive: true });
  document.addEventListener('mouseover', e => update(e.target));
  /* content can move under a still pointer while scrolling */
  addEventListener('scroll', () => { const t = document.elementFromPoint(tx, ty); if (t) update(t); }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => cur.classList.remove('on'));
  addEventListener('mousedown', () => cur.classList.add('down'));
  addEventListener('mouseup', () => cur.classList.remove('down'));
})();

/* About: opening animation for the bio. The name rises out of a mask, then the
   paragraphs rise line by line. The original text nodes are put back when it
   ends, so the TH/EN toggle keeps working on them. */
(() => {
  const bio = document.querySelector('.about-page .bio');
  if (!bio || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const name = bio.querySelector('.bio-name');
  const paras = [...bio.querySelectorAll('p')];
  const saved = paras.map(p => [...p.childNodes]);
  const STEP = 0.07, START = 0.35;            // seconds between lines, first line delay
  let i = 0;
  bio.classList.add('intro-wait');            // hidden until the font is in and lines are measured
  const run = () => {
  bio.classList.add('intro');
  bio.classList.remove('intro-wait');
  if (name) name.style.setProperty('--d', '0s');
  paras.forEach(p => {
    const words = p.textContent.trim().split(/\s+/);
    p.innerHTML = words.map(w => `<span class="w">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
    const lines = [];
    p.querySelectorAll('.w').forEach(w => {
      const top = Math.round(w.offsetTop), last = lines[lines.length - 1];
      if (last && Math.abs(last.top - top) < 3) last.words.push(w.textContent);
      else lines.push({ top, words: [w.textContent] });
    });
    p.innerHTML = '';
    lines.forEach(l => {
      const ln = document.createElement('span'); ln.className = 'ln';
      const inner = document.createElement('span'); inner.className = 'ln-in';
      inner.textContent = l.words.join(' ');
      inner.style.setProperty('--d', (START + STEP * i++).toFixed(2) + 's');
      ln.appendChild(inner); p.appendChild(ln);
    });
  });
  const total = (START + STEP * i + 1.1) * 1000;
  setTimeout(() => {
    paras.forEach((p, k) => p.replaceChildren(...saved[k]));
    bio.classList.remove('intro');
  }, total);
  };
  /* measure lines only with the real font loaded, or they re-wrap afterwards */
  Promise.all([document.fonts ? document.fonts.ready : null, window.curtainDone]).then(() => requestAnimationFrame(run));
})();

/* Index landing: hovering a work name shows that work in its category panel,
   over the cycling showreel. Works with several videos play them one after
   another (each to its end); one video loops; otherwise the main picture.
   With the running lists the preview follows the highlighted work (the
   carousel's carousel-focus / carousel-blur events, on every copy of a name);
   without them, plain hover. Previews play light copies (media/reel/). */
(() => {
  const landing = document.querySelector('.landing');
  if (!landing || !landing.querySelector('.entry a[href^="#project-"]')) return;
  /* where to crop a few dark, wide visuals in the tall desktop reel boxes (the lit subject sits off centre) */
  const FOCUS = { 'media/reel/03-v1.mp4': '37% 50%', 'media/03/06.jpg': '38% 50%' };
  const light = src => {
    const m = (src || '').match(/media\/(?:web\/)?(\d+)[\/-](v\d+)\.mp4$/);
    return m ? `media/reel/${m[1]}-${m[2]}.mp4` : src;
  };
  const build = src => {
    let el;
    if (src.tagName === 'VIDEO') {
      el = document.createElement('video');
      el.muted = true; el.defaultMuted = true; el.playsInline = true; el.preload = 'none';
      el.setAttribute('muted', ''); el.setAttribute('playsinline', '');
      el.poster = src.getAttribute('poster') || '';
      el.dataset.src = light(src.getAttribute('src') || src.dataset.src || '');
    } else {
      el = document.createElement('img');
      el.alt = ''; el.dataset.src = src.currentSrc || src.getAttribute('src');
      if (src.style.objectPosition) el.style.objectPosition = src.style.objectPosition;
    }
    el.className = 'peek-media';
    if (FOCUS[el.dataset.src]) el.style.setProperty('--pos-d', FOCUS[el.dataset.src]);
    return el;
  };
  const cache = new Map();                      /* "cat|#project-n" -> media list, shared by every copy of the name */
  const listFor = (a, cat) => {
    const key = cat + '|' + a.getAttribute('href');
    if (cache.has(key)) return cache.get(key);
    let list;
    if (a.dataset.image) {                      /* one full-frame photo instead (e.g. letterboxed videos) */
      const img = document.createElement('img');
      img.setAttribute('src', a.dataset.image);
      if (a.dataset.pos) img.style.objectPosition = a.dataset.pos;
      list = [build(img)];
    } else if (a.dataset.images || a.dataset.videos) {  /* the work's videos (more than its card shows), then photos */
      const srcs = k => (a.dataset[k] || '').trim().split(/\s+/).filter(Boolean);
      list = [
        ...srcs('videos').map(src => {
          const v = document.createElement('video');
          v.setAttribute('src', src); v.setAttribute('poster', src.replace(/\.mp4$/, '.jpg'));
          return build(v);
        }),
        ...srcs('images').map(src => {
          const img = document.createElement('img');
          img.setAttribute('src', src);
          return build(img);
        })
      ];
    } else {
      const sec = document.querySelector(a.getAttribute('href'));
      const all = sec ? [...sec.querySelectorAll('.thumb img, .thumb video')] : [];
      const vids = all.filter(m => m.tagName === 'VIDEO');
      list = (vids.length ? vids : all.slice(0, 1)).map(build);
    }
    if (list.length === 1 && list[0].tagName === 'VIDEO') list[0].loop = true;
    cache.set(key, list);
    return list;
  };
  const play = el => {
    el.play().catch(() => {});
    /* not loaded yet: start the moment it can play */
    if (el.readyState < 3) el.addEventListener('canplay', () => { if (el.classList.contains('on')) el.play().catch(() => {}); }, { once: true });
  };
  const show = (reel, list, n) => {
    list.forEach((el, m) => {
      if (m !== n) {
        el.classList.remove('on');
        if (el.tagName === 'VIDEO') setTimeout(() => { if (!el.classList.contains('on')) el.pause(); }, 500);
        return;
      }
      if (el.tagName === 'VIDEO') el.preload = 'auto';
      if (!el.getAttribute('src')) el.src = el.dataset.src;
      if (el.parentNode !== reel) reel.appendChild(el);
      void el.offsetWidth;                      /* start from opacity 0 so it fades in */
      el.classList.add('on');
      if (el.tagName === 'VIDEO') {
        if (list.length > 1) el.currentTime = 0;
        play(el);
      }
    });
  };
  const current = new Map();                    /* reel -> { list, k } */
  const target = a => {
    const entry = a && a.closest('.entry');
    const cat = entry && entry.dataset.cat;
    const reel = cat && landing.querySelector(`.reel[data-pick="${cat}"]`);
    return reel ? { reel, list: listFor(a, cat) } : null;
  };
  const open = (a, first = null) => {
    const t = target(a);
    if (!t || !t.list.length) return;
    const { reel, list } = t;
    const was = current.get(reel);
    if (was && was.list === list) {             /* already showing this work: the shuffle may still ask for another shot of it */
      if (first !== null && first !== was.k) { was.k = Math.min(first, list.length - 1); show(reel, list, was.k); }
      return;
    }
    if (was) show(reel, was.list, -1);
    const st = { list, k: 0 };
    current.set(reel, st);
    reel.classList.add('peeking');
    list.forEach((el, m) => {
      el.onended = list.length > 1 ? () => {
        if (current.get(reel) === st && m === st.k) { st.k = (st.k + 1) % list.length; show(reel, list, st.k); }
      } : null;
    });
    st.k = Math.min(first || 0, list.length - 1);
    show(reel, list, st.k);
  };
  const close = a => {
    const t = target(a);
    if (!t) return;
    const was = current.get(t.reel);
    if (!was || was.list !== t.list) return;
    current.delete(t.reel);
    t.reel.classList.remove('peeking');
    show(t.reel, was.list, -1);
  };
  /* computers: once the page has settled, fetch the start of every preview
     (its first video's opening, or its picture) so a hover plays at once */
  if (matchMedia('(hover: hover)').matches) Promise.resolve(window.curtainDone).then(() => setTimeout(() => {
    landing.querySelectorAll('.entry a[href^="#project-"]').forEach(a => {
      const t = target(a);
      const el = t && t.list[0];
      if (!el || el.getAttribute('src')) return;
      if (el.tagName === 'VIDEO') { el.preload = 'metadata'; el.src = el.dataset.src; }
      else new Image().src = el.dataset.src;
    });
  }, 2500));
  if (landing.querySelector('.band.carousel')) {
    landing.addEventListener('carousel-focus', e => open(e.target));
    landing.addEventListener('carousel-blur', e => close(e.target));
  } else {
    const linkOf = n => n && n.closest && n.closest('.entry a[href^="#project-"]');
    landing.addEventListener('mouseover', e => { const a = linkOf(e.target); if (a) open(a); });
    landing.addEventListener('mouseout', e => { const a = linkOf(e.target); if (a && !a.contains(e.relatedTarget)) close(a); });
  }

  /* No lists (.no-lists): pointing at a category plays a short intro (see
     intro below), then shuffles through its works like reels: quick cuts in
     a random order, one clip or picture of each work, its name under the
     category title; a click opens the work on screen. Leaving the column
     goes back to the slow showreel. */
  if (!landing.classList.contains('no-lists') || !matchMedia('(hover: hover)').matches) return;
  const STEP = 2400;                            /* ms per work */
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  const cols = ['b1', 'b2', 'b3'].map(key => {
    const reel = landing.querySelector(`.reel.${key}`);
    const links = [...landing.querySelectorAll(`.band.${key} .entry a[href^="#project-"]`)];
    if (!reel || !links.length) return null;
    const cap = document.createElement('div');
    cap.className = 'reel-cap';
    cap.dataset.notr = '';
    /* the name sits right under the category title */
    (landing.querySelector(`.band-head.${key}`) || reel).appendChild(cap);
    return { key, reel, links, cap, order: [], i: 0, timer: null, now: null };
  }).filter(Boolean);
  const caption = (c, a) => {
    const meta = a.closest('.entry').querySelector('.meta');
    c.cap.innerHTML = '';
    const n = document.createElement('span'); n.className = 'rc-name'; n.textContent = a.textContent.trim();
    const m = document.createElement('span'); m.className = 'rc-meta'; m.textContent = meta ? meta.textContent.trim() : '';
    c.cap.append(n, m);
  };
  /* one round = every clip of every work in the category, once each, in a
     random order with no work twice in a row (nor across two rounds) */
  const round = (c, last) => {
    const pool = shuffle(c.links.flatMap(a => { const t = target(a); return t ? t.list.map((_, k) => ({ a, k })) : []; }));
    /* each cut goes to the work with the most shots still to show (ties at random), never the one just shown,
       so a work with many shots (Early Ripe) comes round often but evenly spread */
    const left = new Map();
    pool.forEach(e => left.set(e.a, (left.get(e.a) || 0) + 1));
    const out = [];
    let prev = last;
    while (pool.length) {
      let j = -1;
      pool.forEach((e, i) => { if (e.a !== prev && (j < 0 || left.get(e.a) > left.get(pool[j].a))) j = i; });
      if (j < 0) j = 0;                         /* only one work left: it repeats, with a different shot */
      const e = pool.splice(j, 1)[0];
      left.set(e.a, left.get(e.a) - 1);
      out.push(e); prev = e.a;
    }
    return out;
  };
  const step = c => {
    if (!c.order.length || c.i >= c.order.length) { c.order = round(c, c.now); c.i = 0; }
    const { a, k } = c.order[c.i++];
    c.now = a;
    open(a, k);
    caption(c, a);
    c.cap.classList.remove('show'); void c.cap.offsetWidth; c.cap.classList.add('show');
  };
  /* entering a category plays an intro first: a panel swipes up, the
     category's name writes itself in the middle, the panel swipes away into
     a fast shuffle of the category's stills, then the normal shuffle */
  const later = (c, fn, ms) => c.waits.push(setTimeout(fn, ms));
  const stillsOf = c => {
    const out = [];
    c.links.forEach(a => {
      const t = target(a);
      (t ? t.list : []).forEach(el => out.push(el.tagName === 'VIDEO' ? el.poster : el.dataset.src));
    });
    c.reel.querySelectorAll(':scope > .fg').forEach(el => out.push(el.tagName === 'VIDEO' ? el.poster : el.getAttribute('src')));
    return shuffle([...new Set(out.filter(Boolean))]);
  };
  cols.forEach(c => {
    c.waits = [];
    c.name = (landing.querySelector(`.band-head.${c.key} .brace`) || {}).textContent || '';
    c.name = '{' + c.name.replace(/\s+/g, ' ').trim() + '}';
    c.wipe = document.createElement('div'); c.wipe.className = 'reel-wipe';
    c.flash = document.createElement('img'); c.flash.className = 'reel-flash'; c.flash.alt = '';
    c.title = document.createElement('div'); c.title.className = 'reel-title'; c.title.dataset.notr = '';
    c.reel.append(c.flash, c.wipe, c.title);
    c.head = landing.querySelector(`.band-head.${c.key}`);
  });
  /* the stills load once the page has settled, so the fast shuffle never waits */
  Promise.resolve(window.curtainDone).then(() => setTimeout(() => cols.forEach(c => { c.stills = stillsOf(c); c.stills.forEach(src => { new Image().src = src; }); }), 3000));
  const reset = c => {
    c.waits.forEach(clearTimeout); c.waits = [];
    clearInterval(c.flashTimer); c.flashTimer = null;
    c.wipe.className = 'reel-wipe';
    c.flash.classList.remove('on', 'leave');
    c.title.className = 'reel-title';
    c.title.textContent = '';
    if (c.head) c.head.classList.remove('intro-on');
  };
  const intro = c => {
    const WIPE = 450, FLASH = 260, CUTS = 9, LIFT = 250;
    /* 0. the category heading at the top goes first */
    if (c.head) c.head.classList.add('intro-on');
    /* 1. swipe up */
    later(c, () => { void c.wipe.offsetWidth; c.wipe.classList.add('in'); }, LIFT);
    /* 2. the name writes itself, letter by letter */
    const chars = [...c.name].map(ch => { const sp = document.createElement('span'); sp.className = 'ch'; sp.textContent = ch; c.title.appendChild(sp); return sp; });
    const per = Math.max(25, Math.min(60, 700 / chars.length));
    chars.forEach((sp, k) => later(c, () => sp.classList.add('on'), LIFT + WIPE * 0.6 + k * per));
    const typed = LIFT + WIPE * 0.6 + chars.length * per + 150;
    /* 3. the panel swipes away into a fast shuffle of stills */
    later(c, () => {
      const stills = c.stills && c.stills.length ? c.stills : stillsOf(c);
      let k = 0;
      const cut = () => { if (k >= stills.length) return; c.flash.src = stills[k++]; c.flash.classList.add('on'); };   /* each still once, then hold */
      cut();
      c.flashTimer = setInterval(cut, FLASH);
      c.wipe.classList.add('out');
    }, typed);
    /* 4. back to the normal shuffle, the name fading away */
    later(c, () => {
      clearInterval(c.flashTimer); c.flashTimer = null;
      /* smooth hand-over: the first work starts underneath while the fast
         shuffle, the name and the grain fade away together */
      step(c);
      c.flash.classList.add('leave');
      c.flash.classList.remove('on');
      c.title.classList.add('gone');
      if (c.head) c.head.classList.remove('intro-on');   /* the heading comes back, the work names under it */
      later(c, () => c.title.classList.add('done'), 900);
      c.timer = setInterval(() => step(c), STEP);
    }, typed + WIPE + Math.min(CUTS, (c.stills || stillsOf(c)).length) * FLASH);
  };
  const start = c => {
    if (c.active) return;
    c.active = true;
    c.reel.classList.add('shuffling');
    c.order = [];
    reset(c);
    intro(c);
  };
  const stop = c => {
    if (!c.active) return;
    c.active = false;
    reset(c);
    clearInterval(c.timer); c.timer = null;
    c.reel.classList.remove('shuffling');
    c.cap.classList.remove('show');
    if (c.now) close(c.now);
    c.now = null;
  };
  const colOf = n => n && n.closest && cols.find(c => n.closest(`.${c.key}`));
  landing.addEventListener('mouseover', e => {
    const c = colOf(e.target);
    cols.forEach(o => { if (o !== c) stop(o); });
    if (c) start(c);
  });
  landing.addEventListener('mouseleave', () => cols.forEach(stop));
  /* a click while shuffling opens the work being shown (its category picked,
     so the work is on the page), instead of only picking the category */
  cols.forEach(c => c.reel.addEventListener('click', e => {
    if (!c.timer || !c.now) return;
    e.stopImmediatePropagation();
    const sec = document.querySelector(c.now.getAttribute('href'));
    const cat = c.reel.dataset.pick;
    if (document.body.dataset.filter !== cat) {
      const pick = landing.querySelector(`.pick[data-pick="${cat}"]`);
      if (pick) pick.click();
    }
    if (sec) requestAnimationFrame(() => smoothScrollTo(sec));
  }, true));
})();

/* Index: before the curtain lifts, load only what shows first: the visual
   each showreel box opens on (the reel code has marked it .on). A video
   counts once it can play through, a picture once it has loaded. Everything
   else (the next visuals, the hover previews) loads after, as it is needed. */
window.whenReelsReady = (() => {
  let ready = null;
  return onProgress => {
    if (ready) return ready;
    const first = [...document.querySelectorAll('.landing .reel > .fg.on')];
    let n = 0;
    const tick = () => { n++; if (onProgress) onProgress(n / first.length); };
    ready = Promise.all(first.map(el => new Promise(res => {
      const ok = () => { tick(); res(); };
      if (el.tagName === 'VIDEO') {
        if (el.readyState >= 4) return ok();
        el.addEventListener('canplaythrough', ok, { once: true });
        el.addEventListener('error', ok, { once: true });
        el.preload = 'auto';
        if (!el.getAttribute('src') && el.dataset.src) el.src = el.dataset.src;
        else el.load();
      } else {
        el.loading = 'eager';
        if (el.complete && el.naturalWidth) return ok();
        el.addEventListener('load', ok, { once: true });
        el.addEventListener('error', ok, { once: true });
      }
    })));
    if (!first.length && onProgress) onProgress(1);
    return ready;
  };
})();

/* Index: "{ See more }" — letter roll on hover: each letter is doubled in a
   one-line window and rolls up on hover. Rebuilt whenever TH / EN swaps the
   source words (kept in .sm-src). Works with or without motion settings. */
(() => {
  const word = document.querySelector('.see-more .sm-word');
  const src = word && word.querySelector('.sm-src');
  if (!src) return;
  const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  const split = s => (seg ? [...seg.segment(s)].map(g => g.segment) : Array.from(s));
  const build = () => {
    const old = word.querySelector('.sm-letters');
    if (old) old.remove();
    const wrap = document.createElement('span');
    wrap.className = 'sm-letters';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.dataset.notr = '';
    split(src.textContent.trim()).forEach((ch, i) => {
      const box = document.createElement('span');
      box.className = 'sm-ch';
      const inner = document.createElement('span');
      inner.textContent = ch;
      inner.dataset.ch = ch;
      inner.style.setProperty('--i', i);
      box.appendChild(inner);
      wrap.appendChild(box);
    });
    word.appendChild(wrap);
    word.classList.add('sm-rolled');
  };
  build();
  new MutationObserver(build).observe(src, { characterData: true, childList: true, subtree: true });
})();

/* Index: "{ See more }" rises into view when the end of the list scrolls in */
(() => {
  const sec = document.querySelector('.see-more');
  if (!sec || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  return;   /* index text no longer animates: only the photos do */
  sec.classList.add('sm-anim');
  Promise.resolve(window.curtainDone).then(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      sec.classList.add('in');
      io.disconnect();
    }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(sec);
  });
})();

/* Every page: text fades and rises into place as it comes into view
   (after the curtain lifts). Blocks that already animate are left alone. */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.body.classList.contains('works-page')) return;   /* the Works grid has no text animation */
  if (document.querySelector('.landing')) return;                /* the index: only its photos animate */
  const SEL = 'main h1, main h2, main h3, main p, main dt, main dd, main li, main .caption, main td, main .tags, main .kind, main .w-kicker, main .post-title, main .post-tag,' +
              'section h2, section h3, section p, section dt, section dd, section .caption, section .tags, footer p, footer li, footer .foot-bottom > *, .works-filter';
  const SKIP = '.site-nav, .site-nav-bottom, .lang-toggle, .landing .band, .band-track, .bio, .cap-list, .see-more, .curtain, .reel, figure figure';
  const els = [];
  document.querySelectorAll(SEL).forEach(el => {          /* document order: outer blocks first */
    if (el.closest(SKIP) || !el.textContent.trim() || el.parentElement.closest('.tx')) return;
    el.classList.add('tx'); els.push(el);
  });
  let batch = [];
  const flush = () => {
    batch.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
         .forEach((el, i) => {
           const d = Math.min(i * 0.06, 0.6);
           el.style.setProperty('--tx-d', d.toFixed(2) + 's');
           el.classList.add('tx-in');
           setTimeout(() => el.classList.add('tx-done'), (d + 1) * 1000);   /* drop the mask once in place */
         });
    batch = [];
  };
  Promise.resolve(window.curtainDone).then(() => {
    const waiting = new Set();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); waiting.delete(e.target); batch.push(e.target); } });
      if (batch.length) flush();
    }, { rootMargin: '0px 0px -6% 0px' });
    /* the last lines of a page (the footer's bottom row) can never rise past
       that margin: once the page is scrolled to its end, show what is on screen */
    const atEnd = () => {
      if (!waiting.size || innerHeight + scrollY < document.documentElement.scrollHeight - 80) return;
      waiting.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) { io.unobserve(el); waiting.delete(el); batch.push(el); }
      });
      if (batch.length) flush();
    };
    addEventListener('scroll', atEnd, { passive: true });
    addEventListener('resize', atEnd);
    /* what is already on screen shows straight away; the rest as it scrolls in */
    const vh = innerHeight * 0.94;
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.height && r.top < vh && r.bottom > 0) batch.push(el); else { waiting.add(el); io.observe(el); }
    });
    if (batch.length) flush();
    atEnd();
  });
})();

/* Phones, landing: on entering the site the three category panels slide up
   into place one after another (after the curtain lifts) */
(() => {
  const landing = document.querySelector('.landing');
  if (!landing || !matchMedia('(max-width: 900px)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  landing.classList.add('m-enter');
  Promise.resolve(window.curtainDone).then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
    landing.classList.add('m-enter-in');
    setTimeout(() => landing.classList.remove('m-enter', 'm-enter-in'), 1100);
  })));
})();

/* Phones, landing: measure the top and bottom bars so the three panels share the rest of the screen */
(() => {
  const landing = document.querySelector('.landing');
  if (!landing) return;
  const set = () => {
    if (!matchMedia('(max-width: 900px)').matches) return;
    const top = landing.getBoundingClientRect().top + scrollY;
    const bar = document.querySelector('.site-nav-bottom');
    const lb = bar ? bar.getBoundingClientRect().height - 12 : 44;   /* the bar's faded top may overlap */
    const vh = window.visualViewport ? visualViewport.height : innerHeight;   /* the part of the screen really visible */
    landing.style.setProperty('--lh', Math.max(0, Math.round(vh - top - lb)) + 'px');
  };
  set();
  /* the address bar showing / hiding while scrolling changes the screen height:
     keep the panels still then (no sudden jump); if the height really changed,
     ease to it once the visitor is back at the very top. Rotating resizes at once. */
  let w = innerWidth, pending = false;
  const ease = () => { landing.classList.add('lh-ease'); set(); };
  const onResize = () => {
    if (innerWidth !== w) { w = innerWidth; pending = false; landing.classList.remove('lh-ease'); set(); return; }
    if (scrollY > 4) { pending = true; return; }
    ease();
  };
  addEventListener('resize', onResize);
  addEventListener('orientationchange', onResize);
  if (window.visualViewport) visualViewport.addEventListener('resize', onResize);
  addEventListener('scroll', () => { if (pending && scrollY <= 4) { pending = false; ease(); } }, { passive: true });
})();

/* Index: live Thai time (Asia/Bangkok time zone) under the location (.who-clock) */
(() => {
  const el = document.querySelector('.who-clock');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const tick = () => { el.textContent = fmt.format(new Date()); setTimeout(tick, 1000 - Date.now() % 1000); };
  tick();
})();

/* Phones, index: three-up cards as rows instead of masonry columns. The first
   picture runs full width; after it, two pictures share a row at one height
   (two 16:9 pictures still pair up, so long works take less scrolling); only
   very wide ones run full width. Shapes come from the files themselves, measured as a card nears
   the screen (styles: .card.three.m-rows, --w, --nr). */
(() => {
  const cards = [...document.querySelectorAll('body:not(.work-page) .project .card.three, body:not(.work-page) .project .card.two')]
    .filter(c => c.querySelectorAll(':scope > figure').length > 2);   /* two-up cards only when they hold more than a pair (Khon) */
  if (!cards.length) return;
  const ratio = m => new Promise(res => {
    if (!m) return res(1.5);
    if (m.tagName === 'IMG' && m.complete && m.naturalWidth) return res(m.naturalWidth / m.naturalHeight);
    const src = m.tagName === 'IMG' ? (m.currentSrc || m.getAttribute('src')) : m.getAttribute('poster');
    if (!src) return res(1.5);
    const im = new Image();
    im.onload = () => res(im.naturalWidth / im.naturalHeight || 1.5);
    im.onerror = () => res(1.5);
    im.src = src;
  });
  const lay = card => {
    const figs = [...card.children].filter(f => f.matches('figure'));   /* Khon's process strip keeps its own smaller rows (styles) */
    const media = figs.map(f => f.querySelector('.thumb img, .thumb video'));
    Promise.all(media.map(ratio)).then(rs => {
      /* a very tall picture (RamaDub's portrait) would fill a whole phone screen:
         it takes the crop it has on desktop (--r), or 4:5 */
      media.forEach((m, k) => {
        if (!m || rs[k] >= .8) return;
        const r = (m.style.getPropertyValue('--r') || '').split('/').map(Number);
        rs[k] = r.length === 2 && r[0] && r[1] ? r[0] / r[1] : .8;
      });
      media.forEach((m, k) => m && m.style.setProperty('--nr', rs[k]));
      let i = card.classList.contains('two') && !figs[0].matches('.full, .lead') ? 0 : 1;   /* a two-up card pairs from the first picture unless that one leads full width */
      while (i < figs.length) {
        if (i + 1 < figs.length && rs[i] + rs[i + 1] <= 3.6) {   /* two 16:9 pictures share a row: long works stay short */
          const s = rs[i] + rs[i + 1];
          figs[i].style.setProperty('--w', `calc((100% - 8px) * ${rs[i] / s})`);
          figs[i + 1].style.setProperty('--w', `calc((100% - 8px) * ${rs[i + 1] / s})`);
          i += 2;
        } else i += 1;
      }
      card.classList.add('m-rows');
    });
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); lay(e.target);
  }), { rootMargin: '150% 0px' });
  cards.forEach(c => io.observe(c));
})();

/* Works page (Design & Experiment): a thumbnail with data-cycle steps slowly through more
   pictures of its work in a random order, with hard cuts (no fade); each one is on its
   own beat so the grid keeps moving. It waits while pointed at, off screen, or until
   the next picture has loaded. */
(() => {
  const thumbs = [...document.querySelectorAll('.works .post-thumb img[data-cycle]')];
  if (!thumbs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const STEP = 2600;
  thumbs.forEach((img, n) => {
    const list = [img.getAttribute('src'), ...img.dataset.cycle.split(/\s+/).filter(Boolean)];
    let k = 0, vis = false, warmed = false;
    new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !warmed) { warmed = true; list.slice(1).forEach(src => { new Image().src = src; }); }
    }, { rootMargin: '200px' }).observe(img);
    setTimeout(() => setInterval(() => {
      if (!vis || document.hidden || img.closest('.post:hover')) return;
      let j = Math.floor(Math.random() * (list.length - 1));
      if (j >= k) j++;                                     /* never the one showing */
      const next = new Image();
      next.onload = () => { k = j; img.src = list[j]; };
      next.src = list[j];
    }, STEP), n * 450);
  });
})();
