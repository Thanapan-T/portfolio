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

  /* Clock (24h, padded) */
  const clock = document.getElementById('clock');
  const pad = n => String(n).padStart(2, '0');
  const tick = () => { const d = new Date(); clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
  if (clock) { tick(); setInterval(tick, 1000); }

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
      if (first) first.scrollIntoView({ behavior: 'smooth' });
    }
  }));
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
