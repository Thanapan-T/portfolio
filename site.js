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
  const fill = (text, letters) => {
    const chars = ['{', ...(letters ? [...text] : [text]), '}'];
    line.innerHTML = chars.map(c => `<span class="curtain-ch">${c === ' ' ? '&nbsp;' : c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join('');
    return [...line.children];
  };
  const run = (els, kf, opt, step = 0) => Promise.all(els.map((el, i) =>
    el.animate(kf, { ...opt, delay: (opt.delay || 0) + i * step, fill: 'both' }).finished));

  /* ---- arriving ---- */
  const arrive = async () => {
    const label = read('curtain');
    const first = !read('introSeen');
    store('curtain', null);
    store('introSeen', '1');
    if (still || (!label && !first)) { root.classList.remove('curtain-on'); return; }
    document.body.appendChild(curtain);
    root.classList.remove('curtain-on');
    if (label) {                                   /* continuing a page change: text already in place */
      if (label === '-') line.innerHTML = ''; else fill(tr(label), false);
      await new Promise(r => setTimeout(r, 80));
    } else {                                       /* opening sequence: letters rise in */
      const chars = fill('Thanapan Tiratatri', true);
      if (document.fonts) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 700))]);
      await run(chars, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 600, easing: EASE_OUT, delay: 50 }, 18);
      await new Promise(r => setTimeout(r, 200));
    }
    const chars = [...line.children];
    run(chars, [{ transform: 'none' }, { transform: 'translateY(-110%)' }], { duration: 400, easing: 'cubic-bezier(.55, 0, .75, .2)' }, 10);
    await curtain.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }],
      { duration: 700, easing: EASE_IO, delay: 120, fill: 'both' }).finished;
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
    /* work → work: no curtain, except Previous / Next, which get the plain slide */
    if (isWork(location.pathname) && isWork(url.pathname) && !a.closest('.work-nav')) return;
    const label = labelFor(url);
    if (label === null) return;
    e.preventDefault();
    leaving = true;
    store('curtain', label || '-');                 /* '-' = curtain with no word */
    if (window.lenis) window.lenis.stop();
    const chars = label ? fill(tr(label), false) : (line.innerHTML = '', []);
    chars.forEach(c => (c.style.transform = 'translateY(110%)'));
    document.body.appendChild(curtain);
    curtain.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 550, easing: EASE_IO, fill: 'both' })
      .finished.then(() => run(chars, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 400, easing: EASE_OUT }, 25))
      .then(() => { location.href = a.href; });
    setTimeout(() => { location.href = a.href; }, 1500);   /* safety if animations stall */
  }, true);

  /* back/forward cache: never come back to a closed curtain */
  addEventListener('pageshow', e => {
    if (e.persisted) { leaving = false; curtain.remove(); root.classList.remove('curtain-on'); if (window.lenis) window.lenis.start(); }
  });

  /* safety: whatever happens to the animations, never leave the page covered */
  const safety = new Promise(r => setTimeout(r, 3500));
  return Promise.race([arrive(), safety]).then(() => { curtain.remove(); root.classList.remove('curtain-on'); });
})();

/* Smooth scrolling (Lenis). Skipped when the visitor asks for reduced motion
   or the library did not load; everything below falls back to native scroll. */
const lenis = (() => {
  if (!window.Lenis || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const l = new Lenis({ lerp: 0.1, smoothWheel: true });
  const raf = t => { l.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  /* pause while the quick view (body.no-scroll) is open */
  new MutationObserver(() => document.body.classList.contains('no-scroll') ? l.stop() : l.start())
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  /* in-page links (#project-7, Top) glide instead of jumping */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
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
  /* Work pages: copy the first image/video as a hero shown above the text on phones
     (the original stays in the gallery on desktop and is hidden on phones) */
  const workCols = document.querySelector('#work > .cols-12');
  const first = workCols && workCols.querySelector('.span-8 figure.media');
  if (first) {
    const hero = first.cloneNode(true);
    hero.classList.add('w-hero');
    hero.querySelectorAll('.zoomable').forEach(el => el.classList.remove('zoomable'));
    hero.querySelectorAll('button').forEach(el => el.remove());
    hero.querySelectorAll('figcaption').forEach(el => el.remove());
    hero.querySelectorAll('img[loading]').forEach(el => el.removeAttribute('loading'));
    first.classList.add('hero-src');
    workCols.insertBefore(hero, workCols.firstElementChild);
  }

  /* Nav: live Bangkok clock + location under the role (top right, index page
     only). Time is always Bangkok time, whatever the visitor's time zone. The
     place name re-reads window.tr each tick, so it follows the TH / EN toggle. */
  const role = document.querySelector('.landing') && document.querySelector('.site-nav .right .role');
  if (role) {
    const local = document.createElement('span');
    local.className = 'nav-local';
    local.dataset.notr = '';
    local.innerHTML = '<span class="nav-place"></span><span class="nav-clock"></span>';
    role.after(local);
    const [place, clock] = local.children;
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => {
      place.textContent = window.tr ? window.tr('Bangkok, Thailand') : 'Bangkok, Thailand';
      clock.textContent = fmt.format(new Date());
    };
    tick(); setInterval(tick, 1000);
  }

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

  /* Videos: play only while on screen */
  const vids = document.querySelectorAll('video[data-autoplay]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  vids.forEach(v => io.observe(v));

  /* Sound toggle */
  document.querySelectorAll('.sound-btn').forEach(btn => {
    const v = btn.closest('figure').querySelector('video');
    btn.addEventListener('click', () => {
      v.muted = !v.muted;
      if (!v.muted) { v.currentTime = 0; v.play(); }
      btn.textContent = (window.tr || (x => x))(v.muted ? 'Sound on' : 'Sound off');
    });
  });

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
      posts.forEach(p => { p.hidden = cat !== 'all' && p.dataset.cat !== cat; });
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
  qv.querySelector('.qv-close').addEventListener('click', e => { e.preventDefault(); close(); });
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
})();

/* Index landing (desktop): each category's works list becomes a slow vertical
   carousel. The list is doubled so it loops seamlessly; the middle category
   runs the other way and each starts at a different point. Pointing at a work
   slides it to the middle of the list and highlights it (its preview keeps
   playing, see the hover code below); leaving the panel resumes the loop.
   Runs before the hover-preview code, so the copies get previews too.
   Phones loop the same way (no hover there: a tap just opens the work).
   Reduced motion keeps the static list. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canHover = matchMedia('(hover: hover)').matches;
  const landing = document.querySelector('.landing');
  if (!landing) return;
  const SPEED = 16;                                  /* px per second */
  const rows = [];

  /* names drifting under a still pointer are not a choice: only accept a
     hover that comes with real pointer movement */
  let mx = -1, my = -1, lastMove = 0;
  addEventListener('mousemove', e => {
    if (e.clientX !== mx || e.clientY !== my) { mx = e.clientX; my = e.clientY; lastMove = performance.now(); }
  }, { passive: true });

  const setFocus = (row, a) => {
    if (row.focus === a) return;
    if (row.focus) {
      row.focus.closest('.entry').classList.remove('focus');
      row.focus.dispatchEvent(new Event('carousel-blur'));
    }
    row.focus = a;
    if (a) a.closest('.entry').classList.add('focus');
    row.band.classList.toggle('has-focus', !!a);
  };

  document.querySelectorAll('.landing .band').forEach((band, b) => {
    const entries = [...band.querySelectorAll('.entry')];
    if (entries.length < 2) return;
    const track = document.createElement('div');
    track.className = 'band-track';
    entries.forEach(e => track.appendChild(e));
    entries.forEach(e => {
      const copy = e.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('a').forEach(a => (a.tabIndex = -1));
      track.appendChild(copy);
    });
    band.replaceChildren(track);
    band.classList.add('carousel');
    const row = { band, track, key: [...band.classList].find(c => /^b\d$/.test(c)),
                  dir: b % 2 ? 1 : -1, start: 0.15 + b * 0.3, half: 0, y: 0, target: null, focus: null };
    rows.push(row);
    track.querySelectorAll('.entry > a').forEach(a => a.addEventListener('mouseenter', () => {
      if (row.focus === a || !row.half) return;
      if (row.focus && performance.now() - lastMove > 80) return;
      setFocus(row, a);
      const en = a.closest('.entry');
      let t = band.clientHeight / 2 - (en.offsetTop + en.offsetHeight / 2);
      t += Math.round((row.y - t) / row.half) * row.half;      /* the nearest copy */
      row.target = t;
    }));
  });
  if (!rows.length) return;

  const hovered = key => { if (!canHover) return false; try { return landing.matches(`:has(.${key}:hover)`); } catch (e) { return false; } };
  const measure = () => rows.forEach(r => { r.half = r.track.scrollHeight / 2; });
  measure();
  rows.forEach(r => { r.y = -r.half * r.start; });
  addEventListener('resize', measure);
  if (document.fonts) document.fonts.ready.then(measure);

  let last = 0;
  const tick = t => {
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
    last = t;
    rows.forEach(r => {
      if (!r.half) return;
      if (hovered(r.key)) {
        if (r.target !== null) r.y += (r.target - r.y) * Math.min(1, dt * 6);   /* ease to the work */
      } else {
        if (r.focus) setFocus(r, null);
        r.target = null;
        r.y += r.dir * SPEED * dt;
      }
      if (r.y > 0) { r.y -= r.half; if (r.target !== null) r.target -= r.half; }
      else if (r.y <= -r.half) { r.y += r.half; if (r.target !== null) r.target += r.half; }
      r.track.style.transform = `translate3d(0, ${r.y.toFixed(2)}px, 0)`;
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

/* Index showreels: each category box cross-fades through its visuals */
(() => {
  const reels = document.querySelectorAll('.landing .reel');
  if (!reels.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    let i = 0, timer = null, visible = false;
    const show = n => {
      items.forEach((el, k) => {
        const on = k === n;
        el.classList.toggle('on', on);
        backs[k].classList.toggle('on', on);
        if (el.tagName === 'VIDEO') {
          if (on && visible) {
            if (!el.src && el.dataset.src) el.src = el.dataset.src;
            el.play().catch(() => {});
          } else el.pause();
        }
      });
    };
    const start = () => {
      if (timer || still) return;
      timer = setInterval(() => { i = (i + 1) % items.length; show(i); }, 4000);
    };
    const stop = () => { clearInterval(timer); timer = null; };
    /* stagger the three reels so they don't change at the same moment */
    i = r % items.length;
    show(i);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { show(i); setTimeout(start, r * 1300); } else { stop(); show(i); }
    }).observe(reel);
  });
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
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelector('.thumb').classList.add('in');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  document.querySelectorAll('.project .card').forEach(card => {
    card.querySelectorAll('.thumb').forEach((t, i) => {
      t.style.setProperty('--i', i);
      t.classList.add('reveal');
      io.observe(t.parentElement);
    });
  });
})();

/* Custom cursor: a dot that becomes the category icon over a work (hexagon =
   Exhibition, circles = Live Visuals & Stage, square = Digital Design), with a
   small label saying what a click will do. Mouse/trackpad only. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const SHAPES = {
    exhibition:   ['ic-hex',    'M0-18 15.588-9V9L0 18-15.588 9V-9ZM0-12.934-11.202-6.468V6.468L0 12.934 11.202 6.468V-6.468ZM0-7.38 6.391-3.69V3.69L0 7.38-6.391 3.69V-3.69Z'],
    live:         ['ic-circle', 'M18 0A18 18 0 1 1-18 0 18 18 0 1 1 18 0ZM12.829 0A12.829 12.829 0 1 0-12.829 0 12.829 12.829 0 1 0 12.829 0Z|M6.351 0A6.351 6.351 0 1 1-6.351 0 6.351 6.351 0 1 1 6.351 0Z'],
    illustration: ['ic-square', 'M-18-18H18V18H-18ZM-13.077-13.077V13.077H13.077V-13.077ZM-5.426-5.426H5.426V5.426H-5.426Z'],
  };
  const tr = s => (window.tr ? window.tr(s) : s);

  const cur = document.createElement('div');
  cur.className = 'cursor';
  cur.setAttribute('aria-hidden', 'true');
  cur.dataset.notr = '';
  cur.innerHTML = '<span class="cursor-mark"><span class="cursor-dot"></span>' +
    '<svg class="cat-icon" viewBox="-20 -20 40 40"><path fill-rule="evenodd"/></svg></span>' +
    '<span class="cursor-label"></span>';
  document.body.appendChild(cur);
  document.documentElement.classList.add('has-cursor');
  const icon = cur.querySelector('svg'), label = cur.querySelector('.cursor-label');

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
    if (t.closest('.qv-close')) return 'Close';
    if (t.closest('img.zoomable')) return 'Enlarge';
    if (t.closest('.lang-toggle')) return 'Switch language';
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
    if (/youtube\.com|youtu\.be/.test(href)) return 'YouTube';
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
        const [d, core] = SHAPES[cat][1].split('|');   /* circles: ring + pulsing core */
        icon.innerHTML = `<path fill-rule="evenodd" d="${d}"/>` + (core ? `<path class="core" d="${core}"/>` : '');
      }
    }
    cur.classList.toggle('is-cat', !!cat);
    cur.classList.toggle('is-action', !!act);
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
   another (each to its end); one video loops; otherwise the main picture. */
(() => {
  const entries = document.querySelectorAll('.landing .entry a[href^="#project-"]');
  if (!entries.length) return;
  const cache = new Map();
  const build = src => {
    let el;
    if (src.tagName === 'VIDEO') {
      el = document.createElement('video');
      el.muted = true; el.playsInline = true; el.preload = 'none';
      el.poster = src.getAttribute('poster') || '';
      el.dataset.src = src.getAttribute('src') || src.dataset.src || '';
    } else {
      el = document.createElement('img');
      el.alt = ''; el.dataset.src = src.currentSrc || src.getAttribute('src');
      if (src.style.objectPosition) el.style.objectPosition = src.style.objectPosition;
    }
    el.className = 'peek-media';
    return el;
  };
  const listFor = a => {
    if (cache.has(a)) return cache.get(a);
    /* data-image on the link picks one full-frame photo instead (e.g. letterboxed videos) */
    if (a.dataset.image) {
      const img = document.createElement('img');
      img.setAttribute('src', a.dataset.image);
      if (a.dataset.pos) img.style.objectPosition = a.dataset.pos;
      const list = [build(img)];
      cache.set(a, list);
      return list;
    }
    /* data-videos on the link lists every video of the work (more than its card shows) */
    if (a.dataset.videos) {
      const list = a.dataset.videos.trim().split(/\s+/).map(src => {
        const v = document.createElement('video');
        v.setAttribute('src', src); v.setAttribute('poster', src.replace(/\.mp4$/, '.jpg'));
        return build(v);
      });
      if (list.length === 1) list[0].loop = true;
      cache.set(a, list);
      return list;
    }
    const sec = document.querySelector(a.getAttribute('href'));
    const all = sec ? [...sec.querySelectorAll('.thumb img, .thumb video')] : [];
    const vids = all.filter(m => m.tagName === 'VIDEO');
    const list = (vids.length ? vids : all.slice(0, 1)).map(build);
    if (list.length === 1 && list[0].tagName === 'VIDEO') list[0].loop = true;
    cache.set(a, list);
    return list;
  };
  entries.forEach(a => {
    const cat = a.closest('.entry').dataset.cat;
    const reel = document.querySelector(`.landing .reel[data-pick="${cat}"]`);
    if (!reel) return;
    let k = 0, active = false;
    const show = (list, n) => {
      list.forEach((el, m) => {
        if (m !== n) {
          el.classList.remove('on');
          if (el.tagName === 'VIDEO') setTimeout(() => { if (!el.classList.contains('on')) el.pause(); }, 500);
          return;
        }
        if (!el.src) el.src = el.dataset.src;
        if (!el.parentNode) reel.appendChild(el);
        void el.offsetWidth;                        /* start from opacity 0 so it fades in */
        el.classList.add('on');
        if (el.tagName === 'VIDEO') {
          if (list.length > 1) el.currentTime = 0;
          el.play().catch(() => {});
        }
      });
    };
    /* carousel lists: preview the highlighted (focused) work only, and keep it
       playing while it slides away from the pointer, until focus moves on */
    const entry = a.closest('.entry');
    const inCarousel = () => !!entry.closest('.carousel');
    a.addEventListener('mouseenter', () => {
      if (inCarousel() && !entry.classList.contains('focus')) return;
      const list = listFor(a);
      if (!list.length) return;
      active = true; k = 0;
      reel.querySelectorAll('.peek-media.on').forEach(o => !list.includes(o) && o.classList.remove('on'));
      reel.classList.add('peeking');
      if (list.length > 1) list.forEach((el, m) => {
        el.onended = () => { if (active && m === k) { k = (k + 1) % list.length; show(list, k); } };
      });
      show(list, 0);
    });
    const leave = () => {
      active = false;
      reel.classList.remove('peeking');
      show(cache.get(a) || [], -1);
    };
    a.addEventListener('mouseleave', () => { if (!(inCarousel() && entry.classList.contains('focus'))) leave(); });
    a.addEventListener('carousel-blur', leave);
  });
})();
