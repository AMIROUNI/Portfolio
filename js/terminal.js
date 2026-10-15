/* =========================================================
   terminal.js — kubectl-style mini terminal (bilingual,
   command history, tab-completion, easter egg)
   ========================================================= */

(function () {
  'use strict';

  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };

  var COMMANDS = [
    'help', 'whoami', 'get skills', 'get pods',
    'describe experience', 'cat contact', 'neofetch',
    'sudo hire amir', 'clear'
  ];

  function boot() {
    var body = $('#termBody');
    var form = $('#termForm');
    var input = $('#termInput');
    var clearBtn = $('#termClear');
    if (!body || !form || !input) return;

    /* history of display entries: {cmd} or {out, cls} */
    var history = [];        /* rendered entries (re-rendered on lang change) */
    var cmdHistory = [];     /* typed commands for ↑/↓ recall */
    var cmdIndex = -1;

    /* ---------------------------------------------------------
       OUTPUT RENDERERS
       Each returns an array of {text, cls} lines.
    --------------------------------------------------------- */
    var renderers = {
      'term.help': function () { return [{ text: I18N.t('term.help'), cls: 't-out' }]; },
      'term.whoami': function () { return [{ text: I18N.t('term.whoami'), cls: 't-out' }]; },
      'term.skills': function () { return [{ text: I18N.t('term.skills'), cls: 't-out' }]; },
      'term.pods': function () { return [{ text: I18N.t('term.pods'), cls: 't-ok' }]; },
      'term.experience': function () { return [{ text: I18N.t('term.experience'), cls: 't-out' }]; },
      'term.contact': function () { return [{ text: I18N.t('term.contact'), cls: 't-info' }]; },
      'term.neofetch': function () { return [{ text: I18N.t('term.neofetch'), cls: 't-info' }]; },
      'term.hire': function () { return [{ text: I18N.t('term.hire'), cls: 't-ok' }]; },
      'term.welcome': function () { return [{ text: I18N.t('term.welcome'), cls: 't-info' }]; },
      'term.unknown': function (arg) { return [{ text: I18N.t('term.unknown', arg), cls: 't-err' }]; }
    };

    /* ---------------------------------------------------------
       RENDERING
    --------------------------------------------------------- */
    function line(text, cls) {
      var d = doc.createElement('div');
      d.className = cls || '';
      d.textContent = text;
      return d;
    }

    function render() {
      body.innerHTML = '';
      history.forEach(function (h) {
        if (h.cmd !== undefined) {
          var row = doc.createElement('div');
          row.className = 't-cmd';
          var pr = doc.createElement('span');
          pr.className = 't-prompt';
          pr.textContent = 'amir@portfolio:~$ ';
          row.appendChild(pr);
          row.appendChild(doc.createTextNode(h.cmd));
          body.appendChild(row);
        } else {
          var lines = renderers[h.out](h.arg);
          lines.forEach(function (l) { body.appendChild(line(l.text, l.cls)); });
        }
      });
      body.scrollTop = body.scrollHeight;
    }

    /* ---------------------------------------------------------
       COMMAND EXECUTION
    --------------------------------------------------------- */
    function execute(raw) {
      var cmd = raw.trim();
      if (!cmd) return;

      history.push({ cmd: cmd });
      cmdHistory.push(cmd);
      cmdIndex = cmdHistory.length;

      var lower = cmd.toLowerCase();

      if (lower === 'clear') {
        history = [];
        cmdHistory = [];
        cmdIndex = -1;
        render();
        return;
      }

      if (lower === 'help') history.push({ out: 'term.help' });
      else if (lower === 'whoami') history.push({ out: 'term.whoami' });
      else if (lower === 'get skills') history.push({ out: 'term.skills' });
      else if (lower === 'get pods') history.push({ out: 'term.pods' });
      else if (lower === 'describe experience') history.push({ out: 'term.experience' });
      else if (lower === 'cat contact') history.push({ out: 'term.contact' });
      else if (lower === 'neofetch') history.push({ out: 'term.neofetch' });
      else if (lower === 'sudo hire amir') {
        history.push({ out: 'term.hire' });
        render();
        window.App.confetti.burst(130);
        window.App.toast(I18N.t('toast.hire.t'), I18N.t('toast.hire.m'));
        setTimeout(function () {
          var c = $('#contact');
          if (c) c.scrollIntoView({ behavior: window.App.reduce ? 'auto' : 'smooth' });
        }, 600);
        return;
      }
      else history.push({ out: 'term.unknown', arg: cmd });

      render();
    }

    /* ---------------------------------------------------------
       INPUT
    --------------------------------------------------------- */
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      execute(input.value);
      input.value = '';
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!cmdHistory.length) return;
        cmdIndex = Math.max(0, cmdIndex - 1);
        input.value = cmdHistory[cmdIndex] || '';
        requestAnimationFrame(function () { input.setSelectionRange(input.value.length, input.value.length); });
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!cmdHistory.length) return;
        cmdIndex = Math.min(cmdHistory.length, cmdIndex + 1);
        input.value = cmdIndex >= cmdHistory.length ? '' : cmdHistory[cmdIndex];
      } else if (e.key === 'Tab') {
        e.preventDefault();
        var v = input.value.toLowerCase();
        if (!v) return;
        var match = COMMANDS.filter(function (c) { return c.indexOf(v) === 0; });
        if (match.length === 1) input.value = match[0];
        else if (match.length > 1) {
          history.push({ cmd: input.value });
          var row = doc.createElement('div');
          row.className = 't-info';
          row.textContent = match.join('   ');
          body.appendChild(row);
          body.scrollTop = body.scrollHeight;
        }
      } else if (e.key === 'l' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        history = [];
        render();
      }
    });

    /* click anywhere in the output focuses the input */
    body.addEventListener('click', function () { input.focus(); });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        history = [];
        cmdHistory = [];
        cmdIndex = -1;
        render();
        input.focus();
      });
    }

    /* ---------------------------------------------------------
       BILINGUAL: re-render on language change
    --------------------------------------------------------- */
    history.push({ out: 'term.welcome' });
    render();
    I18N.onChange(render);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
