/* =========================================================
   hero.js — intro loader, typing roles, code-editor typing
   ========================================================= */

(function () {
  'use strict';

  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  /* =========================================================
     1. INTRO LOADER — docker build → kubectl apply → pods
     Skippable, once per session, disabled with reduced motion.
  ========================================================= */
  function initLoader() {
    var el = $('#loader');
    if (!el) return;

    var done = false;
    try { done = sessionStorage.getItem('amir-loader') === '1'; } catch (e) { /* noop */ }

    function finish() {
      if (done) return;
      done = true;
      try { sessionStorage.setItem('amir-loader', '1'); } catch (e) { /* noop */ }
      el.classList.add('is-done');
      setTimeout(function () { el.hidden = true; }, 750);
      doc.removeEventListener('keydown', skip);
      el.removeEventListener('click', skip);
    }

    function skip() { finish(); }

    /* already shown this session, or user prefers reduced motion */
    if (done || reduce) {
      el.hidden = true;
      return;
    }

    el.hidden = false;
    doc.body.style.overflow = 'hidden';

    var log = $('#loaderLog');
    var bar = $('#loaderBar');
    var lines = [
      { html: '<span class="cmd">$ docker build -t amir/portfolio:latest .</span>', ms: 550 },
      { html: '<span class="ok">✓ step 12/12 — image pushed</span>', ms: 620 },
      { html: '<span class="cmd">$ kubectl apply -f deployment.yaml</span>', ms: 550 },
      { html: '<span class="ok">✓ deployment "portfolio" configured</span>', ms: 620 },
      { html: '<span class="ok">pods 3/3 · Running</span>', ms: 500 }
    ];

    var i = 0;
    var timer = null;

    function step() {
      if (done) return;
      if (i >= lines.length) {
        if (bar) bar.style.width = '100%';
        doc.body.style.overflow = '';
        setTimeout(finish, 380);
        return;
      }
      if (log) log.insertAdjacentHTML('beforeend', lines[i].html + '\n');
      if (bar) bar.style.width = Math.round(((i + 1) / lines.length) * 100) + '%';
      var wait = lines[i].ms;
      i++;
      timer = setTimeout(step, wait);
    }

    timer = setTimeout(step, 250);

    doc.addEventListener('keydown', skip);
    el.addEventListener('click', skip);
    /* absolute safety: never trap the user */
    setTimeout(function () { clearTimeout(timer); doc.body.style.overflow = ''; finish(); }, 7000);
  }

  /* =========================================================
     2. TYPING ROLES (bilingual, restarts on language change)
  ========================================================= */
  function initTyping() {
    var el = $('#typedRole');
    if (!el) return;
    var roles = [];
    var ri = 0, ci = 0, deleting = false, timer = null;

    function stop() { if (timer) { clearTimeout(timer); timer = null; } }

    function tick() {
      if (!roles.length) return;
      var word = roles[ri];
      ci += deleting ? -1 : 1;
      el.textContent = word.slice(0, ci);

      var wait = deleting ? 40 : 78;
      if (!deleting && ci === word.length) { wait = 1700; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; wait = 320; }

      timer = setTimeout(tick, wait);
    }

    function start() {
      stop();
      roles = I18N.tArr('roles');
      ri = 0; ci = 0; deleting = false;

      if (reduce) {
        el.textContent = roles.join(' · ');
        el.style.whiteSpace = 'normal';
        return;
      }
      el.textContent = '';
      tick();
    }

    start();
    I18N.onChange(start);

    /* pause the loop when the tab is hidden */
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) stop();
      else if (!reduce) start();
    });
  }

  /* =========================================================
     3. CODE EDITOR — types a real Spring Boot controller and a
        Kubernetes manifest, loops between the two tabs.
  ========================================================= */
  var SAMPLES = {
    java:
      '@RestController\n' +
      '@RequestMapping("/api/users")\n' +
      '@RequiredArgsConstructor\n' +
      'public class UserController {\n\n' +
      '    private final UserService userService;\n\n' +
      '    @GetMapping("/{id}")\n' +
      '    public ResponseEntity<UserDTO> findById(\n' +
      '            @PathVariable Long id) {\n' +
      '        return ResponseEntity.ok(userService.findById(id));\n' +
      '    }\n\n' +
      '    @PostMapping\n' +
      '    @PreAuthorize("hasRole(\'HR\')")\n' +
      '    public UserDTO create(@RequestBody @Valid CreateUserDTO dto) {\n' +
      '        return userService.create(dto);\n' +
      '    }\n' +
      '}',
    yaml:
      'apiVersion: apps/v1\n' +
      'kind: Deployment\n' +
      'metadata:\n' +
      '  name: user-service\n' +
      '  namespace: faas-prod\n' +
      'spec:\n' +
      '  replicas: 3\n' +
      '  selector:\n' +
      '    matchLabels:\n' +
      '      app: user-service\n' +
      '  template:\n' +
      '    metadata:\n' +
      '      labels:\n' +
      '        app: user-service\n' +
      '    spec:\n' +
      '      containers:\n' +
      '        - name: user-service\n' +
      '          image: user-service:1.4.2\n' +
      '          ports:\n' +
      '            - containerPort: 8080'
  };

  /* --- tokenizers: source → [{c: cssClass|null, t: text}] --- */
  var JAVA_RE = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(@\w+)|\b(public|private|protected|class|interface|extends|implements|void|return|new|final|static|import|package|if|else|for|while|throws|throw|try|catch|this|null|true|false|int|long|double|boolean)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b(\d+)\b/g;

  function tokenizeJava(src) {
    var out = [], last = 0, m;
    JAVA_RE.lastIndex = 0;
    while ((m = JAVA_RE.exec(src))) {
      if (m.index > last) out.push({ c: null, t: src.slice(last, m.index) });
      var cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'y' : m[4] ? 'k' : m[5] ? 't' : 'n';
      out.push({ c: cls, t: m[0] });
      last = m.index + m[0].length;
    }
    if (last < src.length) out.push({ c: null, t: src.slice(last) });
    return out;
  }

  function tokenizeYaml(src) {
    var out = [];
    var lines = src.split('\n');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (i > 0) out.push({ c: null, t: '\n' });
      if (!line) continue;

      var hash = line.indexOf(' #');
      var body = hash >= 0 ? line.slice(0, hash) : line;
      var comment = hash >= 0 ? line.slice(hash) : '';

      var cm = body.match(/^([\s-]*)([\w.-]+)(:)(.*)$/);
      if (cm) {
        if (cm[1]) out.push({ c: null, t: cm[1] });
        out.push({ c: 't', t: cm[2] });
        out.push({ c: null, t: cm[3] });
        var val = cm[4];
        if (val) {
          var vm = val.match(/^(\s*)(.*)$/);
          out.push({ c: null, t: vm[1] });
          out.push({ c: /^\d+$/.test(vm[2]) ? 'n' : 's', t: vm[2] });
        }
      } else {
        var dm = body.match(/^(\s*-)(\s*)(.*)$/);
        if (dm) {
          out.push({ c: 'k', t: dm[1] });
          out.push({ c: null, t: dm[2] });
          out.push({ c: 's', t: dm[3] });
        } else {
          out.push({ c: null, t: body });
        }
      }
      if (comment) out.push({ c: 'c', t: comment });
    }
    return out;
  }

  function initEditor() {
    var codeEl = $('#editorCode');
    var editor = $('#editor');
    if (!codeEl || !editor) return;

    var tabs = $$('.etab');
    var order = ['java', 'yaml'];
    var current = 0;
    var tokens = [], ti = 0, charInToken = 0;
    var currentSpan = null;
    var raf = null, acc = 0, last = 0;
    var waitUntil = 0;
    var holdUntil = 0;
    var visible = true;
    var running = false;
    var CPS = 430; /* characters per second */

    function tokenize(key) {
      return key === 'java' ? tokenizeJava(SAMPLES.java) : tokenizeYaml(SAMPLES.yaml);
    }

    function reset() {
      codeEl.innerHTML = '';
      tokens = tokenize(order[current]);
      ti = 0; charInToken = 0; currentSpan = null; acc = 0; waitUntil = performance.now() + 350; holdUntil = 0;
    }

    function setTab(idx) {
      current = idx;
      tabs.forEach(function (t, i) { t.classList.toggle('is-active', i === idx); });
      reset();
    }

    function finishAll() {
      codeEl.textContent = tokens.map(function (t) { return t.t; }).join('');
      ti = tokens.length; charInToken = 0; currentSpan = null;
    }

    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (!running) { last = now; return; }

      var dt = (now - last) / 1000;
      last = now;
      if (now < waitUntil) return;

      acc += dt * CPS;
      var budget = Math.floor(acc);
      if (budget <= 0) return;
      acc -= budget;

      while (budget > 0 && ti < tokens.length) {
        var tok = tokens[ti];
        if (!currentSpan) {
          currentSpan = tok.c ? doc.createElement('span') : null;
          if (currentSpan) {
            currentSpan.className = tok.c;
            codeEl.appendChild(currentSpan);
          }
        }
        var remaining = tok.t.length - charInToken;
        var take = Math.min(remaining, budget);
        var chunk = tok.t.substr(charInToken, take);

        if (currentSpan) currentSpan.textContent += chunk;
        else codeEl.appendChild(doc.createTextNode(chunk));

        charInToken += take;
        budget -= take;

        if (charInToken >= tok.t.length) {
          ti++; charInToken = 0; currentSpan = null;
          /* small rhythm pause at end of line */
          if (tok.t.indexOf('\n') > -1) waitUntil = now + 130;
        }
      }

      if (ti >= tokens.length) {
        /* finished this file — hold it on screen, then clear + switch */
        if (!holdUntil) holdUntil = now + 3200;
        if (now < holdUntil) return;
        holdUntil = 0;
        codeEl.innerHTML = '';
        ti = 0; charInToken = 0; currentSpan = null;
        tokens = tokenize(order[(current + 1) % order.length]);
        current = (current + 1) % order.length;
        tabs.forEach(function (t, i) { t.classList.toggle('is-active', i === current); });
      }
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { setTab(i); });
    });

    if (reduce) {
      /* static: full file, no loop */
      setTab(0);
      finishAll();
      return;
    }

    setTab(0);
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);

    /* pause when off-screen or tab hidden */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        running = visible && !doc.hidden;
      }, { threshold: 0.05 }).observe(editor);
    }
    doc.addEventListener('visibilitychange', function () {
      running = visible && !doc.hidden;
      last = performance.now();
    });
  }

  /* =========================================================
     BOOT
  ========================================================= */
  function boot() {
    initLoader();
    initTyping();
    initEditor();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
