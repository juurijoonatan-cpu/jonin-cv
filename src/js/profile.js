/* The front page. Words come from the locked content and go in as text. */
(function () {
  var JJ = window.JJ = window.JJ || {};
  JJ.PHOTO_HORIZON = .688;                       /* where the sea meets the sky in the sailing photo */
  JJ.ARROW = 'M5 12h14M13 6l6 6-6 6';

  /* h('p.lead', {id:'x'}, 'text', child …) */
  var NS = 'http://www.w3.org/2000/svg';
  var h = JJ.h = function (tag, at) {
    var p = tag.split('.'), e = document.createElement(p[0] || 'div'), i = 1;
    if (p.length > 1) e.className = p.slice(1).join(' ');
    if (at && at.constructor === Object) { i = 2; for (var k in at) if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), at[k]); else if (at[k] != null) e.setAttribute(k, at[k]); }
    for (; i < arguments.length; i++) [].concat(arguments[i]).forEach(function (c) { if (c != null && c !== '') e.append(c); });
    return e;
  };
  var icon = JJ.icon = function (d) {
    var s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.append(p); return s;
  };
  JJ.goBtn = function (text, at, cls, d) {
    return h((at.href ? 'a' : 'button') + '.go' + (cls || ''), Object.assign(at.href ? {} : { type: 'button' }, at), h('span.w', text), h('span.o', icon(d || JJ.ARROW)));
  };
  JJ.logo = function (name, px) {
    var i = JJ.img && JJ.img[name]; if (!i) return null;
    var e = h('span.logo', { 'aria-hidden': 'true' });
    e.style.setProperty('--src', 'url("' + i.src + '")'); e.style.setProperty('--ar', i.ar); if (px) e.style.setProperty('--lh', px + 'px');
    return e;
  };
  /* The same optical weight for every mark: wide words lower, compact marks higher. */
  var LH = { tvo: 34, neste: 17, siemens: 18, fortum: 25, winwind: 26, nokia: 17, posiva: 32, harvard: 32, imd: 26, uhelsinki: 34, essex: 44, valencia: 54 };
  JJ.logoFor = function (n) { return JJ.logo(n, LH[n]); };
  /* The same mark in the company's own colours, on paper */
  function inColour(n) {
    var i = JJ.img && JJ.img[n + '-colour']; if (!i) return JJ.logoFor(n);
    var e = h('img.logo-c', { src: i.src, alt: '', decoding: 'async' }); e.style.setProperty('--lh', LH[n] + 'px'); e.style.setProperty('--ar', i.ar); return e;
  }
  /* A dark stage comes in as a card with round corners and grows until it is the whole screen. It leaves the same way. */
  JJ.grow = function (el) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { el.classList.add('as-card'); return; }
    var was = '', f = function () {
      var r = el.getBoundingClientRect(), H = innerHeight; if (!r.height || r.top > H * 1.2 || r.bottom < -H * .2) return;
      var k = Math.max(0, Math.min(1, Math.max(r.top / H, (H - r.bottom) / H))), m = Math.max(12, Math.min(90, innerWidth * .055)), now = k < .001 ? '' : 'inset(0 ' + (m * k * (2 - k)).toFixed(1) + 'px round ' + (Math.min(1, k * 3.2) * Math.max(28, Math.min(52, innerWidth * .034))).toFixed(1) + 'px)';
      if (now !== was) { was = now; el.style.clipPath = now; }
    };
    addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); f();
  };

  JJ.profile = function (at, data, api) {
    var s = data.site, cv = function () { api.go('cv'); };

    /* First screen */
    var img = h('img', { alt: s.hero.photoAlt, width: 1100, height: 1001, draggable: 'false' });
    load(img, data, s.hero.photo);
    at.hero.append(
      h('div.h-top', h('h1', s.hero.title), h('p', s.hero.lines[0], h('br'), s.hero.lines[1])),
      h('div.h-photo', h('div.h-pic', img), h('span.h-note', s.hero.note)),
      h('p.h-intro', s.hero.intro),
      h('div.notch', JJ.goBtn('The CV', { onclick: cv }))
    );

    /* The job */
    var role = h('section.role', { 'aria-labelledby': 't-role' },
      h('div.role-who', h('h2', { id: 't-role' }, s.role.title), h('p', s.role.company)),
      h('div.role-txt', light(h('p.lead'), s.role.body[0]), h('p', s.role.body[1])));

    /* The years abroad */
    var abroad = h('section.abroad', { 'aria-label': s.abroad.title });
    if (JJ.map) JJ.map(abroad, s.abroad);
    var ai = s.ai && JJ.ai ? h('section.ai', { 'aria-label': s.ai.name }) : null;
    if (ai) JJ.ai(ai, s.ai);

    /* Three lights */
    var cards = h('ul.cards', { 'aria-label': s.priorities.title });
    s.priorities.items.forEach(function (it) {
      cards.append(card(it));
    });
    var pri = h('section.pri', h('h2', s.priorities.title), cards);

    /* Jobs before */
    var track = h('section.track', h('h2', s.track.title), h('ol', s.track.rows.map(function (r) {
      return h('li', h('span.when', r[0]), h('div', h('h3', r[1]), h('p', r[2])), h('span.marks', r[3].map(inColour)));
    })));

    /* The rest of life */
    var pic = null;
    if (s.outside.photo) { pic = h('img', { alt: s.outside.photoAlt || '', loading: 'lazy' }); load(pic, data, s.outside.photo); }
    var out = h('section.out', pic && h('figure.out-pic', pic), h('h2', s.outside.title), h('div.out-g', s.outside.items.map(function (it) {
      return h('article', h('h3', it.title), h('p', it.body), it.tags ? h('p.tags', it.tags.join(', ')) : null);
    })));

    /* Night */
    var c = s.contact, night = h('canvas', { 'aria-hidden': 'true' }), OUT = 'M7 17 17 7M9 7h8v8', COPY = 'M9 9h10v10H9zM5 15V5h10', TICK = 'M5 12.5l4.5 4.5L19 7.5';
    var copy = h('button.way-c', { type: 'button', 'aria-label': 'Copy email', title: 'Copy email', onclick: function () {
      var done = function () { copy.replaceChildren(icon(TICK)); copy.setAttribute('aria-label', 'Copied'); clearTimeout(copy.t); copy.t = setTimeout(function () { copy.replaceChildren(icon(COPY)); copy.setAttribute('aria-label', 'Copy email'); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c.email).then(done, function () {});
    } }, icon(COPY));
    if (!(navigator.clipboard && navigator.clipboard.writeText)) copy = null;
    var touch = h('section.touch', night,
      h('div.touch-in',
        h('div.touch-top', h('h2', c.title), h('p', c.reply)),
        h('ul.ways', { role: 'list' },
          h('li.way.mail', h('a', { href: 'mailto:' + c.email }, h('span', c.email), h('i', icon(JJ.ARROW))), copy),
          h('li.way', h('a', { href: c.linkedin[1], target: '_blank', rel: 'noopener noreferrer' }, h('span', 'LinkedIn'), h('i', icon(OUT)))),
          h('li.way', h('button', { type: 'button', onclick: cv }, h('span', c.cv), h('i', icon(JJ.ARROW))))),
        h('div.touch-end', h('span', c.location), h('span.credit', s.credit))));

    [role, abroad, pri, track, ai, out, touch].forEach(function (n) { if (n) at.rest.append(n); });
    JJ.grow(abroad); if (ai) JJ.grow(ai);

    /* Pictures of light are drawn when they come near; the night sea runs only while it is seen. */
    if (JJ.sea) {
      var draw = function () { if (cards.scrollWidth > cards.clientWidth + 4) cards.tabIndex = 0; else cards.removeAttribute('tabindex'); };
      near(cards, draw, '900px');
      var w = innerWidth; addEventListener('resize', function () { if (innerWidth !== w) { w = innerWidth; clearTimeout(draw.t); draw.t = setTimeout(draw, 250); } });
      /* The page opened with a sunrise. It ends with a sunset, at the pace of the reader's own hand. */
      var n = null, calm = matchMedia('(prefers-reduced-motion:reduce)');
      var setting = function () {
        var r = touch.getBoundingClientRect(); if (!n || !r.height || r.top > innerHeight) return;
        var p = calm.matches ? 1 : Math.min(1, Math.max(0, ((innerHeight - r.top) / Math.min(r.height, innerHeight) - .35) / .65)), t = nightState();
        t.sun = .13 - .23 * p; t.night = .62 + .38 * p; t.warm = 1 - p; n.set(t, 0);
      };
      new IntersectionObserver(function (e) {
        if (e[0].isIntersecting && !n) try { n = JJ.sea.mount(night); setting(); addEventListener('resize', function () { n.resize(); setting(); }); addEventListener('scroll', setting, { passive: true }); } catch (x) { return; }
        if (n) n.pause(!e[0].isIntersecting);
      }, { rootMargin: '120px' }).observe(touch);
    }
  };
  /* A sentence that is said as it is read: each word goes from grey to ink while the reader scrolls past it */
  function light(p, text) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { p.append(text); return p; }
    var w = text.split(' ').map(function (t, i) { var e = h('span', t); if (i) p.append(' '); p.append(e); return e; }), was = [], f = function () {
      var r = p.getBoundingClientRect(), H = innerHeight; if (!r.height || r.top > H * 1.1 || r.bottom < -H * .3) return;
      var k = (H * .86 - r.top) / (H * .34 + r.height) * (w.length + 6);
      w.forEach(function (e, i) { var o = Math.max(0, Math.min(1, (k - i) / 6)).toFixed(2); if (was[i] !== o) { was[i] = o; e.style.opacity = (.17 + .83 * o).toFixed(3); } });
    };
    p.classList.add('lit'); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); setTimeout(f); return p;
  }
  /* A photo that did not arrive comes when the connection is back; until then its place is quiet water, not a broken picture. */
  function load(img, data, name) {
    img.style.visibility = 'hidden';
    data.url(name).then(function (u) { img.src = u; img.style.visibility = ''; }, function () { addEventListener('online', function () { load(img, data, name); }, { once: true }); });
  }
  function nightState() { return { horizon: innerWidth < 760 ? .5 : .56, sun: -.1, sunX: innerWidth < 760 ? .72 : .74, mist: .1, night: 1 }; }
  function near(el, fn, m) {
    var o = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { o.disconnect(); fn(); } }, { rootMargin: m }); o.observe(el);
  }

  /* A priority. `art` names its picture: `shore` a real photo with mist going through it, `flight` a butterfly that throws the shadow
     of an eagle, `coins` one stack that becomes three projects. One light for all three: cool mist, a dark foot, one touch of ember.
     Everything that moves is a transform in profile.css and stands still while the card is out of sight. A tap holds it. */
  function card(it) {
    var pic = function (n, cls) { var i = JJ.img && JJ.img[n]; return i ? h('img' + (cls || ''), { src: i.src, alt: '', decoding: 'async', draggable: 'false' }) : null; };
    var art = h('div.art', { 'aria-hidden': 'true' }, pic(it.art, '.ground'));
    if (it.art === 'shore') { art.textContent = ''; ['far', 'mid', 'near'].forEach(function (d) { art.append(h('div.deep.' + d, pic('shore-' + d), pic('shore-' + d + '-sun', '.sun')), d === 'far' ? h('i.mist') : d === 'mid' ? h('i.mist.b') : ''); }); }
    if (it.art === 'coins') { art.textContent = ''; art.append(coins(pic)); }
    if (it.art === 'flight') art.append(
      h('div.cast', h('div.as-b', pic('wing-shadow', '.l'), pic('wing-shadow', '.r')), h('div.as-e', pic('eagle-wing', '.l'), pic('eagle-wing', '.r'), pic('eagle-body', '.eb'))),
      h('div.fly', h('div.turn', pic('wing', '.l'), pic('wing', '.r'), h('i.bd'))));
    var li = h('li.card.' + it.art, art, h('div.card-t', h('h3', it.title), h('p', it.body)));
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { li.classList.toggle('run', e[e.length - 1].isIntersecting); }, { rootMargin: '60px' }).observe(li);
    li.addEventListener('click', function () { li.classList.toggle('held'); });
    return li;
  }

  /* One stack becomes three projects. The coins and their places come from tools/render/coins.py: [stack, left %, top %], in the order they land */
  function coins(pic) {
    var land = [['l', 11.35, 27.77], ['r', 66.51, 31.21], ['l', 11.01, 26.46], ['f', 37.03, 41.16], ['r', 66.07, 30.02], ['l', 11.41, 25.09], ['r', 66.05, 28.6], ['f', 37.11, 40.07], ['l', 11.44, 23.82]];
    var svg = function (n, a, kids) { var e = document.createElementNS('http://www.w3.org/2000/svg', n); for (var k in a) e.setAttribute(k, a[k]); (kids || []).forEach(function (c) { e.append(c); }); return e; };
    var ways = ['M456 403C451 448 405 467 316 463', 'M456 403C461 464 507 487 591 493', 'M456 403C456 453 436 485 436 537'];
    var lines = svg('svg', { viewBox: '0 0 912 1277' }, ['halo', 'line', 'spark'].map(function (c) { return svg('g', { 'class': c }, ways.map(function (d) { return svg('path', { d: d, pathLength: 1 }); })); }));
    return h('div.table', pic('coins'), pic('coins-after', '.after'), lines, h('div.fall', land.map(function (c, i) {
      var e = pic('coin', '.' + c[0] + '.c' + i); if (e) { e.style.left = c[1] + '%'; e.style.top = c[2] + '%'; } return e;
    })));
  }
})();
