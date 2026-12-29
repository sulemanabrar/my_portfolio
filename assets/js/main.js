/* ==========================================================================
   Portfolio: interactions
   Small, independent modules. Each one is a no-op when its markup is missing.
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t = (key, fallback) => (window.i18n ? window.i18n.t(key, fallback) : fallback);

  /* ---------- Sticky nav: background on scroll, hide on scroll down ---------- */
  function initNav() {
    const nav = $('[data-nav]');
    if (!nav) return;
    let lastY = window.scrollY;
    let ticking = false;
    // Phones and tablets: the bar holds the only menu button, so it never hides there
    const desktop = window.matchMedia('(min-width: 960px)');

    const update = () => {
      const y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 24);
      const menuOpen = document.body.classList.contains('menu-open');
      nav.classList.toggle('is-hidden', desktop.matches && !menuOpen && y > 600 && y > lastY + 4);
      if (y < lastY - 4 || y < 600) nav.classList.remove('is-hidden');
      lastY = y;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();

    // Active link highlighting
    const links = $$('.nav__links a');
    const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    if (!('IntersectionObserver' in window) || !sections.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    const burger = $('[data-burger]');
    const menu = $('[data-mobile-menu]');
    if (!burger || !menu) return;

    const setLabel = () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-label', open ? t('menu.close', 'Close menu') : t('menu.open', 'Open menu'));
    };
    document.addEventListener('langchange', setLabel);
    setLabel();

    const setOpen = open => {
      burger.setAttribute('aria-expanded', String(open));
      setLabel();
      document.body.classList.toggle('menu-open', open);
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => menu.classList.add('is-open'));
        const first = $('a', menu);
        first && first.focus({ preventScroll: true });
      } else {
        menu.classList.remove('is-open');
        setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 450);
      }
    };

    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    $$('a', menu).forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setOpen(false); burger.focus(); }
    });
    window.matchMedia('(min-width: 960px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  /* ---------- Split headline into words for the reveal ---------- */
  function splitText(el) {
    let w = 0;
    const walk = node => {
      Array.from(node.childNodes).forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const outer = document.createElement('span');
            outer.className = 'word';
            const inner = document.createElement('span');
            inner.style.setProperty('--w', w++);
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    $$('.word', el).forEach(word => word.setAttribute('aria-hidden', 'true'));
  }

  function initSplitText() {
    $$('[data-split]').forEach(splitText);

    // i18n swaps the headline back to plain markup: split it again and replay the reveal
    document.addEventListener('langchange', () => {
      $$('[data-split]').forEach(el => {
        const wasVisible = el.classList.contains('is-visible');
        el.classList.remove('is-visible');
        splitText(el);
        if (wasVisible || reducedMotion) {
          void el.offsetWidth; // restart the word transition
          el.classList.add('is-visible');
        }
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const items = $$('.reveal, [data-split]');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(el => io.observe(el));
  }

  /* ---------- Subtle hero parallax ---------- */
  function initParallax() {
    const media = $('[data-parallax]');
    const content = $('[data-parallax-content]');
    const hero = $('.hero');
    if (reducedMotion || !media || !hero) return;
    const speed = parseFloat(media.dataset.parallax) || 0.25;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const h = hero.offsetHeight;
      if (y <= h) {
        media.style.transform = `translate3d(0, ${y * speed}px, 0)`;
        if (content) {
          content.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
          content.style.opacity = String(Math.max(0, 1 - y / (h * 0.75)));
        }
      }
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
  }

  /* ---------- Hero video: fade in when playable, fall back gracefully ---------- */
  function initHeroVideo() {
    const video = $('[data-hero-video]');
    if (!video) return;
    const conn = navigator.connection;
    const saveData = conn && (conn.saveData || /2g/.test(conn.effectiveType || ''));
    if (reducedMotion || saveData) { video.remove(); return; }

    const ready = () => video.classList.add('is-ready');
    const fail = () => video.remove(); // canvas + poster remain visible
    video.addEventListener('playing', ready, { once: true });
    const sources = $$('source', video);
    if (sources.length) sources[sources.length - 1].addEventListener('error', fail);
    video.addEventListener('error', fail);
    const p = video.play();
    if (p && p.catch) p.catch(() => { /* autoplay blocked: poster + canvas stay */ });
  }

  /* ---------- Lazy-load below-the-fold videos ---------- */
  function initLazyVideos() {
    const videos = $$('video[data-lazy-video]');
    if (!videos.length || reducedMotion) return;
    const load = video => {
      const sources = $$('source[data-src]', video);
      sources.forEach(s => { s.src = s.dataset.src; s.removeAttribute('data-src'); });
      if (sources.length) sources[sources.length - 1].addEventListener('error', () => video.remove());
      video.addEventListener('playing', () => video.classList.add('is-ready'), { once: true });
      video.load();
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    };
    if (!('IntersectionObserver' in window)) { videos.forEach(load); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { load(entry.target); io.unobserve(entry.target); }
      });
    }, { rootMargin: '300px 0px' });
    videos.forEach(v => io.observe(v));
  }

  /* ---------- Animated flow-field background (video fallback & texture) ---------- */
  function initFlowField() {
    const canvas = $('[data-flowfield]');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, t = 0, raf = null, visible = true;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const LINES = 34;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const step = Math.max(10, w / 90);
      for (let i = 0; i < LINES; i++) {
        const p = i / LINES;
        const baseY = h * (0.15 + p * 0.95);
        const amp = h * (0.05 + 0.07 * Math.sin(p * Math.PI));
        // lines nearer the middle of the stack glow brighter
        const alpha = 0.04 + 0.22 * Math.pow(Math.sin(p * Math.PI), 3);
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const nx = x / w;
          const y = baseY
            + Math.sin(nx * 3.2 + t * 0.6 + p * 4.0) * amp
            + Math.sin(nx * 7.1 - t * 0.35 + p * 9.0) * amp * 0.35
            - nx * h * 0.35;
          x === -step ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(76,196,109, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    let last = 0;
    const loop = now => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30fps is plenty for a slow ambient effect
      last = now;
      t += 0.012;
      draw();
    };

    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; };

    resize();
    draw();
    window.addEventListener('resize', () => { resize(); draw(); }, { passive: true });
    if (reducedMotion) return;

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(canvas);
    }
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  /* ---------- Animated counters ---------- */
  function initCounters() {
    const els = $$('[data-count]');
    if (!els.length || reducedMotion || !('IntersectionObserver' in window)) return;
    const animate = el => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 1600;
      const startT = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - startT) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        const v = target * eased;
        el.textContent = el.dataset.format === 'comma'
          ? Math.round(v).toLocaleString('en-US')
          : v.toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = (0).toFixed(decimals);
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Cursor-follow glow on cards ---------- */
  function initCardGlow() {
    if (!window.matchMedia('(hover: hover)').matches) return;
    $$('.glow-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- FAQ: keep one item open at a time ---------- */
  function initAccordion() {
    const items = $$('.accordion details');
    items.forEach(d => d.addEventListener('toggle', () => {
      if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
    }));
  }

  function initYear() {
    const el = $('[data-year]');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  initSplitText();
  initNav();
  initMobileMenu();
  initReveal();
  initParallax();
  initHeroVideo();
  initLazyVideos();
  initFlowField();
  initCounters();
  initCardGlow();
  initAccordion();
  initYear();
})();
