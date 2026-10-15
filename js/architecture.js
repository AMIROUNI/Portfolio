/* =========================================================
   architecture.js — live SVG diagram:
   ambient packets, node tooltips + edge highlighting,
   "Send request" sequence with mini log
   ========================================================= */

(function () {
  'use strict';

  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  function boot() {
    var svg = $('#archSvg');
    var wrap = $('#archWrap');
    var tip = $('#archTip');
    var tipTitle = $('#archTipTitle');
    var tipBody = $('#archTipBody');
    var log = $('#archLog');
    var sendBtn = $('#sendReq');
    if (!svg || !wrap) return;

    var edges = $$('.edge', svg);
    var nodes = $$('.node', svg);
    var packetAmbient = $('.packet', svg);
    var packetReq = $('.packet-req', svg);

    /* ---------------------------------------------------------
       i18n: aria labels for nodes (re-applied on language change)
    --------------------------------------------------------- */
    function labelNodes() {
      nodes.forEach(function (n) {
        var id = n.getAttribute('data-node');
        var title = I18N.t('arch.nodes.' + id + '.title');
        var body = I18N.t('arch.nodes.' + id + '.body');
        n.setAttribute('aria-label', title + ' — ' + body);
      });
      svg.setAttribute('aria-labelledby', 'archSvgTitle');
      var titleEl = $('#archSvgTitle');
      if (titleEl) titleEl.textContent = I18N.t('arch.svgTitle');
    }
    labelNodes();
    I18N.onChange(labelNodes);

    /* ---------------------------------------------------------
       Tooltip + edge highlighting
    --------------------------------------------------------- */
    var activeNode = null;

    function edgesOf(id) {
      return edges.filter(function (e) {
        return e.getAttribute('data-a') === id || e.getAttribute('data-b') === id;
      });
    }

    function clearHot() {
      edges.forEach(function (e) { e.classList.remove('is-hot'); });
      nodes.forEach(function (n) { n.classList.remove('is-hot'); });
      if (tip) tip.hidden = true;
      activeNode = null;
    }

    function showTip(node) {
      var id = node.getAttribute('data-node');
      activeNode = id;

      nodes.forEach(function (n) { n.classList.toggle('is-hot', n === node); });
      edgesOf(id).forEach(function (e) { e.classList.add('is-hot'); });

      if (!tip) return;
      tipTitle.textContent = I18N.t('arch.nodes.' + id + '.title');
      tipBody.textContent = I18N.t('arch.nodes.' + id + '.body');
      tip.hidden = false;

      var nr = node.getBoundingClientRect();
      var wr = wrap.getBoundingClientRect();
      tip.style.left = (nr.left - wr.left + wrap.scrollLeft + nr.width / 2) + 'px';
      tip.style.top = (nr.top - wr.top + wrap.scrollTop) + 'px';
    }

    nodes.forEach(function (n) {
      n.addEventListener('mouseenter', function () { showTip(n); });
      n.addEventListener('mouseleave', clearHot);
      n.addEventListener('focus', function () { showTip(n); });
      n.addEventListener('blur', clearHot);
      n.addEventListener('click', function () { activeNode === n.getAttribute('data-node') ? clearHot() : showTip(n); });
    });

    /* ---------------------------------------------------------
       Packet animation helpers (getPointAtLength based)
    --------------------------------------------------------- */
    function findEdge(a, b) {
      return edges.filter(function (e) {
        var ea = e.getAttribute('data-a'), eb = e.getAttribute('data-b');
        return (ea === a && eb === b) || (ea === b && eb === a);
      })[0];
    }

    /* move `circle` along `edge` from progress p0→p1 over `dur` ms */
    function animateAlong(circle, edge, dur, onDone) {
      var len = edge.getTotalLength();
      var start = performance.now();

      function frame(now) {
        if (!running) { requestAnimationFrame(frame); return; }
        var p = Math.min((now - start) / dur, 1);
        var pt = edge.getPointAtLength(len * p);
        circle.setAttribute('cx', pt.x);
        circle.setAttribute('cy', pt.y);
        if (p < 1) requestAnimationFrame(frame);
        else if (onDone) onDone();
      }
      requestAnimationFrame(frame);
    }

    /* ---------------------------------------------------------
       Ambient packets (idle traffic on random request edges)
    --------------------------------------------------------- */
    var requestEdges = [
      findEdge('client', 'istio'),
      findEdge('istio', 'fission'),
      findEdge('fission', 'svc1'),
      findEdge('fission', 'svc2'),
      findEdge('svc1', 'postgres'),
      findEdge('svc1', 'redis'),
      findEdge('svc2', 'kafka'),
      findEdge('istio', 'keycloak')
    ].filter(Boolean);

    var packets = [packetAmbient];
    for (var i = 0; i < 2; i++) {
      var extra = doc.createElementNS('http://www.w3.org/2000/svg', 'circle');
      extra.setAttribute('class', 'packet');
      extra.setAttribute('r', '4.5');
      extra.setAttribute('cx', '-20');
      extra.setAttribute('cy', '-20');
      svg.appendChild(extra);
      packets.push(extra);
    }

    var running = true; /* paused when off-screen / tab hidden */
    var busy = false;   /* true while a "Send request" flight runs */

    function ambientTrip(idx) {
      if (reduce || !running) return;
      var edge = requestEdges[(Math.random() * requestEdges.length) | 0];
      var c = packets[idx % packets.length];
      animateAlong(c, edge, 1400 + Math.random() * 900, function () {
        c.setAttribute('cx', '-20');
        setTimeout(function () { ambientTrip(idx); }, 400 + Math.random() * 2200);
      });
    }

    if (!reduce) {
      [0, 1, 2].forEach(function (n, idx) {
        setTimeout(function () { ambientTrip(idx); }, 600 + idx * 900);
      });
    }

    /* pause when tab hidden / diagram off-screen */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        running = en[0].isIntersecting && !doc.hidden;
      }, { threshold: 0.05 }).observe(svg);
    }
    doc.addEventListener('visibilitychange', function () {
      running = !doc.hidden;
    });

    /* ---------------------------------------------------------
       "Send request" — full chain with log
    --------------------------------------------------------- */
    function logLine(html) {
      if (!log) return;
      var line = doc.createElement('div');
      line.innerHTML = html;
      log.appendChild(line);
      log.scrollTop = log.scrollHeight;
    }

    function sendRequest() {
      if (busy) return;

      /* reduced motion: show the full log instantly, no flight */
      if (reduce) {
        log.innerHTML = '';
        logLine('<span class="req">' + I18N.t('arch.r1') + '</span>');
        ['arch.r2', 'arch.r3', 'arch.r4', 'arch.r5'].forEach(function (k) {
          logLine('<span class="ok">' + I18N.t(k) + '</span>');
        });
        logLine('<span class="info">' + I18N.t('arch.r6') + '</span>');
        return;
      }

      busy = true;
      sendBtn.disabled = true;
      log.innerHTML = '';
      logLine('<span class="req">' + I18N.t('arch.r1') + '</span>');

      var chain = [
        { e: findEdge('client', 'istio'), done: 'arch.r2' },
        { e: findEdge('istio', 'fission'), done: 'arch.r4' },
        { e: findEdge('fission', 'svc1'), done: 'arch.r5' },
        { e: findEdge('svc1', 'postgres'), done: null }
      ].filter(function (s) { return s.e; });

      if (!chain.length) { busy = false; sendBtn.disabled = false; return; }

      /* highlight the whole route while the packet flies */
      chain.forEach(function (s) { s.e.classList.add('is-hot'); });

      var kcEdge = findEdge('istio', 'keycloak');
      if (kcEdge) kcEdge.classList.add('is-hot');

      var idx = 0;
      function next() {
        if (idx >= chain.length) {
          logLine('<span class="info">' + I18N.t('arch.r6') + '</span>');
          setTimeout(function () {
            edges.forEach(function (e) { e.classList.remove('is-hot'); });
            if (kcEdge) kcEdge.classList.remove('is-hot');
            packetReq.setAttribute('cx', '-20');
            packetReq.setAttribute('cy', '-20');
            busy = false;
            sendBtn.disabled = false;
          }, 700);
          return;
        }
        var seg = chain[idx];
        /* auth happens right after the gateway hop */
        if (idx === 1) logLine('<span class="ok">' + I18N.t('arch.r3') + '</span>');
        animateAlong(packetReq, seg.e, 850, function () {
          if (seg.done) logLine('<span class="ok">' + I18N.t(seg.done) + '</span>');
          idx++;
          next();
        });
      }
      next();
    }

    if (sendBtn) sendBtn.addEventListener('click', sendRequest);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
