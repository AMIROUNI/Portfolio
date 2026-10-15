/* =========================================================
   palette.js — Ctrl/Cmd+K command palette
   (fuzzy search, keyboard navigation, bilingual, actions)
   ========================================================= */

(function () {
  'use strict';

  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  function boot() {
    var overlay = $('#palette');
    var input = $('#palInput');
    var list = $('#palList');
    var empty = $('#palEmpty');
    var hintBtn = $('#paletteHint');
    if (!overlay || !input || !list) return;

    var open = false;
    var active = 0;
    var visible = [];   /* currently rendered items */
    var lastFocus = null;

    /* ---------------------------------------------------------
       COMMAND DEFINITIONS (labels resolved at render time)
    --------------------------------------------------------- */
    var items = [
      /* --- jump to section --- */
      { id: 'go-about', type: 'jump', icon: 'i-layers', key: 'nav.about', target: '#about', hint: '#about' },
      { id: 'go-exp', type: 'jump', icon: 'i-layers', key: 'nav.experience', target: '#experience', hint: '#experience' },
      { id: 'go-arch', type: 'jump', icon: 'i-box', key: 'nav.architecture', target: '#architecture', hint: '#architecture' },
      { id: 'go-proj', type: 'jump', icon: 'i-code', key: 'nav.projects', target: '#projects', hint: '#projects' },
      { id: 'go-skills', type: 'jump', icon: 'i-db', key: 'nav.skills', target: '#skills', hint: '#skills' },
      { id: 'go-term', type: 'jump', icon: 'i-term', key: 'nav.terminal', target: '#terminal', hint: '#terminal' },
      { id: 'go-contact', type: 'jump', icon: 'i-send', key: 'nav.contact', target: '#contact', hint: '#contact' },

      /* --- actions --- */
      { id: 'a-cv', type: 'action', icon: 'i-download', key: 'pal.action.cv', hintKey: 'pal.tag', run: 'cv' },
      { id: 'a-mail', type: 'action', icon: 'i-copy', key: 'pal.action.email', hintKey: 'pal.tag', run: 'mail' },
      { id: 'a-theme', type: 'action', icon: 'i-sun', key: 'pal.action.theme', hintKey: 'pal.tag', run: 'theme' },
      { id: 'a-lang', type: 'action', icon: 'i-globe', key: 'pal.action.lang', hintKey: 'pal.tag', run: 'lang' },
      { id: 'a-top', type: 'action', icon: 'i-rocket', key: 'pal.action.top', hintKey: 'pal.tag', run: 'top' }
    ];

    /* extra searchable synonyms (so "cv", "mail", "fr"… match fast) */
    var SYNONYMS = {
      'a-cv': 'cv resume download pdf',
      'a-mail': 'email mail copy gmail contact',
      'a-theme': 'theme dark light mode toggle',
      'a-lang': 'lang language fr english français switch',
      'a-top': 'top up rocket back',
      'go-about': 'about bento bio moi apropos',
      'go-exp': 'experience work internship stage timeline',
      'go-arch': 'architecture diagram faas istio live',
      'go-proj': 'projects work deephire optiplan bqube',
      'go-skills': 'skills cluster pods kubernetes competences',
      'go-term': 'terminal shell kubectl cli',
      'go-contact': 'contact email phone hire recruiter'
    };

    /* ---------------------------------------------------------
       FUZZY MATCH — subsequence scoring
    --------------------------------------------------------- */
    function score(hay, needle) {
      if (!needle) return 1;
      hay = hay.toLowerCase();
      needle = needle.toLowerCase();
      if (hay.indexOf(needle) > -1) return 100 - hay.indexOf(needle);
      var hi = 0, hits = 0;
      for (var i = 0; i < needle.length; i++) {
        var idx = hay.indexOf(needle[i], hi);
        if (idx === -1) return 0;
        hits++;
        hi = idx + 1;
      }
      return hits / needle.length * 50;
    }

    function filter(q) {
      return items
        .map(function (it) {
          var label = I18N.t(it.key);
          var s = Math.max(
            score(label, q),
            score(it.hint || '', q),
            score(SYNONYMS[it.id] || '', q)
          );
          return { it: it, label: label, s: s };
        })
        .filter(function (r) { return r.s > 0; })
        .sort(function (a, b) { return b.s - a.s; });
    }

    /* ---------------------------------------------------------
       RENDER
    --------------------------------------------------------- */
    function render() {
      var q = input.value.trim();
      visible = filter(q);
      list.innerHTML = '';
      empty.hidden = visible.length > 0;

      if (!visible.length) { active = 0; return; }
      active = Math.min(active, visible.length - 1);

      visible.forEach(function (r, i) {
        var li = doc.createElement('li');
        li.className = 'pal-item' + (i === active ? ' is-active' : '');
        li.id = 'pal-opt-' + i;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', i === active ? 'true' : 'false');

        var svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'ico');
        var use = doc.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttribute('href', '#' + r.it.icon);
        svg.appendChild(use);

        var span = doc.createElement('span');
        span.textContent = r.label;

        var em = doc.createElement('em');
        em.textContent = r.it.hintKey ? I18N.t(r.it.hintKey) : (r.it.hint || '');

        li.appendChild(svg);
        li.appendChild(span);
        li.appendChild(em);

        li.addEventListener('mousemove', function () { setActive(i); });
        li.addEventListener('click', function () { run(r.it); });
        list.appendChild(li);
      });

      input.setAttribute('aria-activedescendant', 'pal-opt-' + active);
    }

    function setActive(i) {
      var kids = list.children;
      if (!kids.length) return;
      active = (i + kids.length) % kids.length;
      for (var j = 0; j < kids.length; j++) {
        kids[j].classList.toggle('is-active', j === active);
        kids[j].setAttribute('aria-selected', j === active ? 'true' : 'false');
        if (j === active) kids[j].scrollIntoView({ block: 'nearest' });
      }
      input.setAttribute('aria-activedescendant', 'pal-opt-' + active);
    }

    /* ---------------------------------------------------------
       RUN
    --------------------------------------------------------- */
    function run(it) {
      close();
      if (it.type === 'jump') {
        var el = doc.querySelector(it.target);
        if (el) el.scrollIntoView({ behavior: window.App.reduce ? 'auto' : 'smooth' });
        return;
      }
      switch (it.run) {
        case 'cv':
          var cv = $('#cvBtn');
          if (cv) cv.click();
          break;
        case 'mail':
          window.App.copy(window.CONFIG.email).then(function () {
            window.App.toast(I18N.t('toast.copied.t'), I18N.t('toast.copied.m', window.CONFIG.email));
          });
          break;
        case 'theme':
          $('#themeToggle').click();
          break;
        case 'lang':
          I18N.setLang(I18N.getLang() === 'en' ? 'fr' : 'en');
          break;
        case 'top':
          window.scrollTo({ top: 0, behavior: window.App.reduce ? 'auto' : 'smooth' });
          break;
      }
    }

    /* ---------------------------------------------------------
       OPEN / CLOSE
    --------------------------------------------------------- */
    function openPalette() {
      if (open) return;
      open = true;
      lastFocus = doc.activeElement;
      overlay.hidden = false;
      requestAnimationFrame(function () { overlay.classList.add('is-open'); });
      input.value = '';
      active = 0;
      render();
      input.focus();
      doc.body.style.overflow = 'hidden';
    }

    function close() {
      if (!open) return;
      open = false;
      overlay.classList.remove('is-open');
      setTimeout(function () { overlay.hidden = true; }, 180);
      doc.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    /* ---------------------------------------------------------
       EVENTS
    --------------------------------------------------------- */
    doc.addEventListener('keydown', function (e) {
      var k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'k') {
        e.preventDefault();
        open ? close() : openPalette();
        return;
      }
      if (!open) return;

      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Home' && input.value === '') { e.preventDefault(); setActive(0); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (visible[active]) run(visible[active].it);
      } else if (e.key === 'Tab') {
        /* keep focus inside the dialog */
        e.preventDefault();
        input.focus();
      }
    });

    input.addEventListener('input', function () { active = 0; render(); });

    overlay.addEventListener('mousedown', function (e) {
      if (e.target === overlay) close();
    });

    if (hintBtn) hintBtn.addEventListener('click', openPalette);

    /* re-render labels on language change */
    I18N.onChange(function () { if (open) render(); });

    /* a11y: announce shortcut on the hint button title */
    if (hintBtn) hintBtn.setAttribute('title', 'Ctrl + K');
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
