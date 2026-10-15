/* =========================================================
   main.js — nav, theme, reveal, counters, cursor, magnetic,
   toasts, confetti, copy-cards, form, links, timeline, misc
   ========================================================= */

window.__revealOK = true; /* confirms scripts booted (see head anti-flash script) */

window.App = (function () {
  'use strict';

  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var $ = function (sel, root) { return (root || doc).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); };

  /* =========================================================
     TOASTS
  ========================================================= */
  function toast(title, msg, type) {
    var host = $('#toasts');
    if (!host) return;
    var el = doc.createElement('div');
    el.className = 'toast' + (type === 'warn' ? ' is-warn' : '');
    el.setAttribute('role', 'status');

    var ico = doc.createElement('span');
    ico.className = 'toast-ico';
    ico.innerHTML = '<svg class="ico"><use href="#i-' + (type === 'warn' ? 'close' : 'check') + '"/></svg>';

    var txt = doc.createElement('span');
    txt.className = 'toast-txt';
    var strong = doc.createElement('strong');
    strong.textContent = title;
    var span = doc.createElement('span');
    span.textContent = msg || '';
    txt.appendChild(strong);
    txt.appendChild(span);

    el.appendChild(ico);
    el.appendChild(txt);
    host.appendChild(el);

    setTimeout(function () {
      el.classList.add('is-out');
      setTimeout(function () { el.remove(); }, 320);
    }, 3600);
  }

  /* =========================================================
     CONFETTI (canvas burst — CV download / easter eggs)
  ========================================================= */
  var confetti = (function () {
    var canvas, ctx, parts = [], raf = null, running = false;
    var COLORS = ['#7c5cff', '#3b82f6', '#22d3ee', '#ff8a3d', '#a3e635', '#ff4d8d', '#ffffff'];

    function ensure() {
      if (canvas) return;
      canvas = $('#confetti');
      if (!canvas) return;
      ctx = canvas.getContext('2d');
      resize();
      window.addEventListener('resize', resize);
    }

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function burst(n) {
      if (reduce) return;
      ensure();
      if (!ctx) return;
      n = n || 90;
      var cx = canvas.width / 2, cy = canvas.height * 0.42;
      for (var i = 0; i < n; i++) {
        var a = Math.random() * Math.PI * 2;
        var sp = 4 + Math.random() * 9;
        parts.push({
          x: cx, y: cy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 4,
          g: .22 + Math.random() * .12,
          s: 5 + Math.random() * 6,
          c: COLORS[(Math.random() * COLORS.length) | 0],
          r: Math.random() * Math.PI,
          vr: (Math.random() - .5) * .3,
          life: 1
        });
      }
      if (!running) { running = true; raf = requestAnimationFrame(tick); }
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.vy += p.g;
        p.vx *= .99;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        p.life -= .007;
        if (p.life <= 0 || p.y > canvas.height + 40) { parts.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .62);
        ctx.restore();
      }
      if (parts.length) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    return { burst: burst };
  })();

  /* =========================================================
     THEME
  ========================================================= */
  var themeBtn = $('#themeToggle');

  function setTheme(theme, announce) {
    doc.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('amir-theme', theme); } catch (e) { /* noop */ }
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f7fd' : '#070914');
    if (announce) {
      toast(I18N.t('toast.theme.t'),
            I18N.t('toast.theme.m', I18N.t(theme === 'light' ? 'toast.themeLight' : 'toast.themeDark')));
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = doc.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      setTheme(next, true);
    });
  }

  /* =========================================================
     NAV — hide on scroll, active link, mobile menu
  ========================================================= */
  var nav = $('.nav');
  var lastY = 0;
  var progress = $('#progressBar');
  var tlProgress = $('#tlProgress');
  var timeline = $('#timeline');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || 0;
      var max = doc.documentElement.scrollHeight - window.innerHeight;

      /* progress bar */
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';

      /* hide nav when scrolling down (mobile-safe) */
      if (nav) {
        if (y > 140 && y > lastY + 6) nav.classList.add('is-hidden');
        else if (y < lastY - 6 || y < 140) nav.classList.remove('is-hidden');
      }
      lastY = y;

      /* timeline line draws itself on scroll */
      if (tlProgress && timeline && !reduce) {
        var r = timeline.getBoundingClientRect();
        var vh = window.innerHeight;
        var p = (vh * 0.75 - r.top) / (r.height + vh * 0.25);
        tlProgress.style.transform = 'scaleY(' + Math.max(0, Math.min(p, 1)) + ')';
      }

      /* parallax on aurora blobs */
      if (!reduce) {
        var blobs = doc.querySelectorAll('.blob');
        for (var i = 0; i < blobs.length; i++) {
          blobs[i].style.marginTop = (y * (0.03 + i * 0.015)) + 'px';
        }
      }

      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* active section highlighting */
  var navAnchors = $$('#navLinks a');
  if ('IntersectionObserver' in window && navAnchors.length) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = '#' + en.target.id;
        navAnchors.forEach(function (a) {
          a.classList.toggle('is-current', a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main .section, main .stack').forEach(function (s) { secObs.observe(s); });
  }

  /* mobile menu */
  var menuBtn = $('#menuToggle');
  var mobileMenu = $('#mobileMenu');

  function closeMenu() {
    if (!mobileMenu || mobileMenu.hidden) return;
    mobileMenu.classList.remove('is-open');
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    setTimeout(function () { mobileMenu.hidden = true; }, 300);
    doc.body.style.overflow = '';
  }

  function openMenu() {
    mobileMenu.hidden = false;
    requestAnimationFrame(function () { mobileMenu.classList.add('is-open'); });
    menuBtn.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    doc.body.style.overflow = 'hidden';
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      mobileMenu.hidden ? openMenu() : closeMenu();
    });
    $$('#mobileMenu a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  /* back to top */
  var toTop = $('#toTop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* =========================================================
     REVEAL ON SCROLL (with stagger) + COUNTERS
  ========================================================= */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce) { el.textContent = target; return; }
    var start = performance.now();
    var dur = 1100;
    function step(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      $$('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        $$('[data-count]', en.target).forEach(animateCounter);
        if (en.target.hasAttribute('data-count')) animateCounter(en.target);
        obs.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    els.forEach(function (el) { obs.observe(el); });
    /* stats sit inside a .reveal container */
    $$('.stats').forEach(function (el) { obs.observe(el); });
  }

  /* =========================================================
     CUSTOM CURSOR (desktop only)
  ========================================================= */
  function initCursor() {
    if (!finePointer || reduce) return;
    var dot = $('.cursor-dot');
    var ring = $('.cursor-ring');
    if (!dot || !ring) return;

    doc.body.classList.add('has-cursor');
    var mx = -100, my = -100, rx = -100, ry = -100, visible = false, raf = null;

    doc.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!visible) {
        visible = true;
        rx = mx; ry = my;
        doc.body.classList.add('has-cursor');
        if (!raf) raf = requestAnimationFrame(loop);
      }
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%)';
    }, { passive: true });

    doc.addEventListener('mouseleave', function () {
      doc.body.classList.remove('has-cursor');
      visible = false;
    });

    function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    doc.addEventListener('mouseover', function (e) {
      var hot = e.target.closest('a, button, input, textarea, .node, .pod, [data-copy]');
      ring.classList.toggle('is-active', !!hot);
    });

    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
      else if (!doc.hidden && !raf && visible) raf = requestAnimationFrame(loop);
    });
  }

  /* =========================================================
     MAGNETIC BUTTONS
  ========================================================= */
  function initMagnetic() {
    if (!finePointer || reduce) return;
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        el.style.transform = 'translate(' + x * 0.22 + 'px,' + y * 0.3 + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* =========================================================
     COPY CARDS (email / phone)
  ========================================================= */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = doc.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      doc.body.appendChild(ta);
      ta.select();
      try { doc.execCommand('copy') ? resolve() : reject(); }
      catch (e) { reject(e); }
      finally { ta.remove(); }
    });
  }

  function initCopyCards() {
    $$('[data-copy]').forEach(function (el) {
      el.addEventListener('click', function () {
        var v = el.getAttribute('data-copy');
        copyText(v).then(function () {
          toast(I18N.t('toast.copied.t'), I18N.t('toast.copied.m', v));
        }).catch(function () {
          toast(I18N.t('toast.copyFail.t'), I18N.t('toast.copyFail.m', v), 'warn');
        });
      });
    });
  }

  /* =========================================================
     SOCIAL / PROJECT LINKS (hidden when unconfigured)
  ========================================================= */
  function initLinks() {
    var cfg = window.CONFIG;
    var anySocial = false;

    $$('[data-social]').forEach(function (a) {
      var url = cfg[a.getAttribute('data-social')];
      if (cfg.isReady(url)) {
        a.href = url;
        a.hidden = false;
        anySocial = true;
      }
    });

    var heroSocial = $('#heroSocial');
    if (heroSocial) heroSocial.hidden = !anySocial;
    var contactSocial = $('#contactSocial');
    if (contactSocial) contactSocial.hidden = !anySocial;

    /* project repo buttons */
    $$('.proj-code').forEach(function (a) {
      var url = cfg.projects[a.getAttribute('data-project')];
      if (cfg.isReady(url)) { a.href = url; a.hidden = false; }
    });
  }

  /* =========================================================
     CV DOWNLOAD (confetti + toast + graceful 404 handling)
  ========================================================= */
  function initCv() {
    var cfg = window.CONFIG;
    var available = true; /* optimistic on file:// (can't probe) */

    if (location.protocol !== 'file:' && window.fetch) {
      fetch(cfg.cv, { method: 'HEAD' })
        .then(function (r) { available = r.ok; })
        .catch(function () { available = false; });
    }

    $$('a[href="' + cfg.cv + '"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!available) {
          e.preventDefault();
          toast(I18N.t('toast.cvMissing.t'), I18N.t('toast.cvMissing.m'), 'warn');
          return;
        }
        confetti.burst(110);
        toast(I18N.t('toast.cv.t'), I18N.t('toast.cv.m'));
      });
    });
  }

  /* =========================================================
     CONTACT FORM → mailto (no backend)
  ========================================================= */
  function initForm() {
    var form = $('#contactForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#cfName').value.trim();
      var email = $('#cfEmail').value.trim();
      var msg = $('#cfMsg').value.trim();

      if (!name || !email || !msg || email.indexOf('@') < 1) {
        toast(I18N.t('toast.formMissing.t'), I18N.t('toast.formMissing.m'), 'warn');
        return;
      }

      var subject = 'Portfolio contact — ' + name;
      var body = msg + '\n\n— ' + name + ' (' + email + ')';
      window.location.href = 'mailto:' + CONFIG.email +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      toast(I18N.t('toast.form.t'), I18N.t('toast.form.m'));
    });
  }

  /* =========================================================
     FILTERS — skills namespaces + projects by tech
  ========================================================= */
  function initNsFilter() {
    var tabs = $$('.ns-tab');
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var ns = tab.getAttribute('data-ns');
        tabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        $$('.ns-group').forEach(function (g) {
          g.classList.toggle('is-hidden', !(ns === 'all' || g.getAttribute('data-group') === ns));
        });
      });
    });
  }

  function initProjFilter() {
    var btns = $$('.proj-filters .chip-btn');
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        btns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        $$('.proj-card').forEach(function (card) {
          var techs = (card.getAttribute('data-tech') || '').split(/\s+/);
          card.classList.toggle('is-hidden', !(f === 'all' || techs.indexOf(f) > -1));
        });
      });
    });
  }

  /* =========================================================
     DECORATIVE CONTRIBUTION GRAPH
  ========================================================= */
  function initContrib() {
    var host = $('#contrib');
    if (!host) return;
    var frag = doc.createDocumentFragment();
    for (var i = 0; i < 90; i++) {
      var cell = doc.createElement('i');
      var r = Math.random();
      var lv = r > .82 ? 4 : r > .62 ? 3 : r > .42 ? 2 : r > .24 ? 1 : 0;
      if (lv) cell.className = 'lv' + lv;
      frag.appendChild(cell);
    }
    host.appendChild(frag);
  }

  /* =========================================================
     KONAMI EASTER EGG → same celebration as `sudo hire amir`
  ========================================================= */
  function initKonami() {
    var seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    var idx = 0;
    doc.addEventListener('keydown', function (e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === seq[idx]) {
        idx++;
        if (idx === seq.length) {
          idx = 0;
          confetti.burst(140);
          toast(I18N.t('toast.hire.t'), I18N.t('toast.hire.m'));
        }
      } else {
        idx = k === seq[0] ? 1 : 0;
      }
    });
  }

  /* =========================================================
     BOOT
  ========================================================= */
  function init() {
    setTheme(doc.documentElement.getAttribute('data-theme') || 'dark', false);

    /* pause CSS loops while the tab is hidden (60fps budget elsewhere) */
    doc.addEventListener('visibilitychange', function () {
      doc.documentElement.classList.toggle('tab-hidden', doc.hidden);
    });

    initReveal();
    initCursor();
    initMagnetic();
    initCopyCards();
    initLinks();
    initCv();
    initForm();
    initNsFilter();
    initProjFilter();
    initContrib();
    initKonami();
    onScroll();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();

  return {
    toast: toast,
    confetti: confetti,
    copy: copyText,
    setTheme: setTheme,
    reduce: reduce,
    finePointer: finePointer
  };
})();
