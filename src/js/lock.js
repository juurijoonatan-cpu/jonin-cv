/* The first thing anybody sees: the sea in mist, a name, one sheet of glass and a sun behind it.
   JJ.lock.show(el, {sea, onReady(data), onOpen(data)}): ready when the code was right, open when the page is to be shown. The sun sinks while the code is typed, comes back when it is wrong, rises when it opens.
   JJ.lock.notify(site, name): tells Joni that somebody signed in. */
(function () {
  var JJ = window.JJ = window.JJ || {};
  var NS = 'http://www.w3.org/2000/svg', MAIL = 'joni@juuri.me';
  var LENGTH = 12;                                   // letters in a code, only for how far the sun has sunk

  function h(tag, cls, at) {
    var e = document.createElement(tag), i = 3;
    if (cls) e.className = cls;
    for (var k in at || {}) e.setAttribute(k, at[k]);
    for (; i < arguments.length; i++) e.append(arguments[i]);
    return e;
  }
  function field(id, text, at) {
    var input = h('input', '', Object.assign({ id: id, name: id, placeholder: ' ', required: '', spellcheck: 'false', autocorrect: 'off' }, at));
    return { box: h('div', 'lk-field', null, input, h('label', '', { 'for': id }, text)), input: input };
  }
  function button() {
    var svg = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); p.setAttribute('d', 'M5 12h14M13 6l6 6-6 6'); svg.append(p);
    return h('button', 'go', { type: 'submit' }, h('span', 'w', null, 'Sign in'), h('span', 'o', null, svg, h('i', 'lk-turn')));
  }

  function show(el, opt) {
    var sea = opt.sea, busy = false, done = false, sunk = 0;
    var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    var name = field('name', 'Your name', { type: 'text', autocomplete: 'name', autocapitalize: 'words', enterkeyhint: 'next', maxlength: '80' });
    var code = field('password', 'Password', { type: 'password', autocomplete: 'current-password', autocapitalize: 'none', enterkeyhint: 'go', maxlength: '80', 'aria-describedby': 'lk-wrong' });
    var wrong = h('p', 'lk-wrong', { id: 'lk-wrong', 'aria-live': 'assertive' });
    var go = button(), sky = h('div', 'lk-sky', { 'aria-hidden': 'true' }, h('i', 'lk-sun'), h('i', 'lk-water'));
    code.box.append(wrong);
    var form = h('form', 'lk-card', { novalidate: '' }, name.box, code.box, go,
      h('p', 'lk-help', null, 'Enter the password you were sent. To request access, write to ', h('a', 'link', { href: 'mailto:' + MAIL }, MAIL), '.'));
    var root = h('div', 'lk' + (sea ? '' : ' alone'), null, sky,
      h('div', 'lk-top', null, h('h1', '', null, 'Joni Juuri.'), h('p', '', null, 'Access by invitation.')), form);
    el.replaceChildren(root);

    /* Where the sun stands: half behind the edge of the glass, with room to sink to a horizon that runs behind it. */
    var at = { x: .5, line: .6, rise: .34 };
    function place(ms) {
      var c = form.getBoundingClientRect(), W = innerWidth, H = (sea && el.offsetHeight) || innerHeight, r = .15 * Math.min(W, H);
      var wide = W >= 760, low = c.top + c.height * (wide ? .56 : .34), high = wide ? c.top + r * .2 : c.top - r * .3;
      at.line = Math.min(.8, Math.max(.3, low / H));
      at.x = (wide ? c.left + 2 : c.right - r * 1.55) / W;
      at.rise = (at.line - high / H) * 2;                    // sea.js: 1 is half a canvas above the horizon
      root.style.setProperty('--r', r.toFixed(1) + 'px');
      light(ms);
    }
    /* sunk 0: whole above the water. sunk 1: only its upper edge is left. */
    function light(ms) {
      var up = done ? at.rise + .3 : at.rise * (1 - sunk) - .06 * sunk;
      if (sea) sea.set({ horizon: at.line, sun: up, sunX: at.x, mist: done ? .4 : 1 - .2 * sunk, night: 0 }, still ? 0 : ms);
      root.style.setProperty('--line', at.line.toFixed(4)); root.style.setProperty('--x', at.x.toFixed(4)); root.style.setProperty('--up', up.toFixed(3));
      root.style.setProperty('--ms', (still ? 0 : ms) + 'ms');
    }

    /* A phone keyboard covers the page and does not tell the layout. Keep the card in what is left. */
    var vv = window.visualViewport, full = innerHeight;
    function fit() {
      if (done) return;
      full = Math.max(innerHeight, full * (vv && vv.width === fit.w ? 1 : 0)); fit.w = vv && vv.width;
      var typing = !!vv && vv.scale < 1.05 && full - vv.height > 140 && root.contains(document.activeElement);
      root.classList.toggle('typing', typing);
      root.classList.toggle('tight', typing && vv.height < 340);
      root.style.setProperty('--h', typing ? vv.height + 'px' : '');
      root.style.setProperty('--y', typing ? vv.offsetTop + 'px' : '');
      place(600);
      // With reduced motion base.css gives everything a .01 ms transition, so the layout is a frame late.
      if (still) setTimeout(function () { if (!done) place(0); }, 60);
    }
    var stop = new AbortController(), on = { signal: stop.signal };
    if (vv) { vv.addEventListener('resize', fit, on); vv.addEventListener('scroll', fit, on); }
    addEventListener('resize', fit, on);

    function say(text) {
      wrong.textContent = text;
      if (text) code.input.setAttribute('aria-invalid', 'true'); else code.input.removeAttribute('aria-invalid');
    }
    function working(yes) { busy = yes; go.classList.toggle('busy', yes); form.setAttribute('aria-busy', yes); code.input.readOnly = name.input.readOnly = yes; }

    code.input.addEventListener('input', function () {
      if (wrong.textContent) say('');
      sunk = Math.min(1, code.input.value.replace(/[\s-]/g, '').length / LENGTH);
      light(900);
    });

    function tryCode(left) {
      return JJ.vault.open(code.input.value, true).catch(function (e) {
        // No connection is not a wrong code: keep working on it for a while before giving the button back.
        if (e.message !== 'net' || !left) throw e;
        return new Promise(function (ok) { setTimeout(ok, 2000); }).then(function () { return tryCode(left - 1); });
      });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy || done) return;
      var who = name.input.value.trim();
      if (!who) return name.input.focus();
      if (!code.input.value.trim()) return code.input.focus();
      say(''); working(true);
      // One painted frame first: the button answers at once, however slow the phone is.
      requestAnimationFrame(function () { setTimeout(function () {
        tryCode(8).then(function (data) { opened(data, who); }, function (err) {
          working(false); sunk = 0; light(1400);
          say(err.message === 'code' ? 'Incorrect password.' : 'No connection. Try again.');
          code.input.focus(); code.input.select();
        });
      }); });
    });

    function opened(data, who) {
      done = true; stop.abort();
      if (document.activeElement) document.activeElement.blur();
      notify(data.site, who);
      form.inert = true;
      if (opt.onReady) opt.onReady(data);
      light(2200); root.classList.add('gone');
      setTimeout(function () { opt.onOpen(data); }, still ? 0 : 650);
      setTimeout(function () { root.remove(); }, still ? 0 : 1800);
    }

    if (JJ.vault.warm) JJ.vault.warm();
    fit(); place(0);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!done) place(0); });
  }

  /* Same mail as before the redesign. Only from the real address: never from a test, a file or a preview. */
  function notify(site, who) {
    if (!/^(www\.)?juuri\.me$/.test(location.hostname) || window.JJ_PREVIEW || !site || !site.mailKey) return;
    who = String(who).replace(/\s+/g, ' ').trim().slice(0, 80);
    try {
      var when = new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Helsinki' });
      fetch('https://api.web3forms.com/submit', {
        method: 'POST', keepalive: true, credentials: 'omit',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.mailKey, subject: '[juuri.me] Sign-in: ' + who, from_name: 'juuri.me sign-in',
          name: who, message: who + ' signed in at ' + when + ' (Helsinki time).'
        })
      }).catch(function () {});
    } catch (e) {}
  }

  JJ.lock = { show: show, notify: notify };
})();
