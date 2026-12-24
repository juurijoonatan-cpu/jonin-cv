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
  /* Everything that follows the scroll goes through here, so a frame has one read of the page and then only writes.
     JJ.track(el, fn): fn(top, height, H, W) once a frame while el is in the window or a fifth of a screen from it. top is where el stands in the window.
     Places are measured when something changes size, never while the page moves. Do not track an element that is itself moved by a transform. */
  var kept = [], stale = true, due = 0, H = 0, W = 0, sizes = null, thumb = matchMedia('(pointer:coarse)');
  function ask() { if (!due) due = requestAnimationFrame(follow); }
  function again() { stale = true; ask(); }
  function follow() {
    due = 0; var y = scrollY;
    if (stale) {
      /* a phone's bar that folds away while the page moves is not a new window */
      var h1 = innerHeight, w1 = innerWidth; H = thumb.matches && w1 === W && Math.abs(h1 - H) < 160 ? Math.max(h1, H) : h1; W = w1; stale = false;
      kept.forEach(function (o) { var r = o.el.getBoundingClientRect(); o.top = r.top + y; o.h = r.height; });
    }
    for (var i = 0; i < kept.length; i++) { var o = kept[i], t = o.top - y; if (o.h && t < H * 1.2 && t + o.h > H * -.2) o.fn(t, o.h, H, W); }
  }
  JJ.track = function (el, fn) {
    if (!sizes) {
      addEventListener('scroll', ask, { passive: true }); addEventListener('resize', again);
      sizes = 'ResizeObserver' in window ? new ResizeObserver(again) : { observe: function () {} }; sizes.observe(document.body);
    }
    kept.push({ el: el, fn: fn, top: 0, h: 0 }); sizes.observe(el); again();
  };

  /* A dark stage comes in as a card with round corners and grows until it is the whole screen. It leaves the same way.
     The stage itself is never cut: paper lies over its sides and corners and is moved away, which costs a phone nothing. */
  JJ.grow = function (el) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { el.classList.add('as-card'); return; }
    var p = ['l', 'r', 'tl', 'tr', 'bl', 'br'].map(function (n) { return h('i.' + n); }), box = h('div.sides', { 'aria-hidden': 'true' }, p), was = '';
    el.append(box);
    JJ.track(el, function (top, high, H, W) {
      var k = Math.max(0, Math.min(1, Math.max(top / H, (H - top - high) / H))), m = (W < 700 ? 11 : Math.min(90, W * .055)) * k * (2 - k), r = Math.min(1, k * 3.2) * Math.max(28, Math.min(52, W * .034));
      var now = k < .001 ? '' : m.toFixed(1) + ' ' + r.toFixed(1); if (now === was) return;
      if (!now !== !was) box.style.visibility = now ? 'visible' : 'hidden'; was = now; if (!now) return;
      p.forEach(function (e, i) { e.style.transform = i < 2 ? 'scaleX(' + (m / 100).toFixed(4) + ')' : 'translate3d(' + (i % 2 ? -m : m).toFixed(1) + 'px,0,0) scale(' + (r / 52).toFixed(4) + ')'; });
    });
  };

  JJ.profile = function (at, data, api) {
    var s = data.site, cv = function () { api.go('cv'); };

    /* First screen */
    var img = h('img', { alt: s.hero.photoAlt, width: 1100, height: 1001, draggable: 'false' });
    load(img, data, s.hero.photo);
    at.hero.append(
      h('div.h-top', h('h1', s.hero.title), h('p', s.hero.lines[0], h('br'), s.hero.lines[1].replace(' and ', ' and\u00a0'))),
      h('div.h-photo', h('div.h-pic', img), h('span.h-note', s.hero.note)),
      h('p.h-intro', s.hero.intro),
      h('div.notch', JJ.goBtn('The CV', { onclick: cv }))
    );

    /* The job */
    var role = h('section.role', { 'aria-labelledby': 't-role' },
      h('div.role-who', h('h2', { id: 't-role' }, s.role.title), h('p', s.role.company)),
      h('div.role-txt', light(h('p.lead'), s.role.body[0]), JJ.line ? null : h('p', s.role.body[1])));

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

    /* One sentence of the job, as long as its horizon. The rest of its paragraph stands under it */
    var line = JJ.line ? h('section') : null;
    if (line) JJ.line(line, s.role.body[1], { pics: ['line-forest', 'line-reef'] });
    /* Jobs before */
    var track = h('section.track', h('h2', s.track.title), h('ol', s.track.rows.map(function (r) {
      return h('li', h('span.when', r[0]), h('div', h('h3', r[1]), h('p', r[2])), h('span.marks', r[3].map(inColour)));
    })));

    /* The rest of life */
    var pic = null;
    if (s.outside.photo) { pic = h('img', { alt: s.outside.photoAlt || '' }); near(pic, function () { load(pic, data, s.outside.photo); }, '1600px'); }
    var out = h('section.out', pic && h('figure.out-pic', pic), h('h2', s.outside.title), h('div.out-g', s.outside.items.map(function (it) {
      return h('article', h('h3', it.title), it.hide ? hidden(it, data) : h('p', it.body), it.tags ? h('p.tags', it.tags.join(', ')) : null);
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

    [role, abroad, pri, line, track, ai, out, touch].forEach(function (n) { if (n) at.rest.append(n); });
    JJ.grow(abroad); if (ai) JJ.grow(ai);

    /* Pictures of light are drawn when they come near; the night sea runs only while it is seen. */
    if (JJ.sea) {
      var draw = function () { if (cards.scrollWidth > cards.clientWidth + 4) cards.tabIndex = 0; else cards.removeAttribute('tabindex'); };
      near(cards, draw, '900px');
      var w = innerWidth; addEventListener('resize', function () { if (innerWidth !== w) { w = innerWidth; clearTimeout(draw.t); draw.t = setTimeout(draw, 250); } });
      /* The page opened with a sunrise. It ends with a sunset, at the pace of the reader's own hand. */
      var n = null, calm = matchMedia('(prefers-reduced-motion:reduce)');
      var setting = function (top, high, H, W) {
        if (!n || top > H) return;
        var p = calm.matches ? 1 : Math.min(1, Math.max(0, ((H - top) / Math.min(high, H) - .35) / .65)), t = nightState(W);
        t.sun = .13 - (innerWidth < 760 ? .125 : .23) * p; t.night = .62 + .38 * p; t.warm = 1 - p; n.set(t, 0);
      };
      new IntersectionObserver(function (e) {
        if (e[0].isIntersecting && !n) try { n = JJ.sea.mount(night, { lazy: true }); n.set(nightState(innerWidth), 0); JJ.track(touch, setting); addEventListener('resize', n.resize); } catch (x) { return; }
        if (n) n.pause(!e[0].isIntersecting);
      }, { rootMargin: '120px' }).observe(touch);
    }
  };
  /* A sentence that is said as it is read: each word goes from grey to ink while the reader scrolls past it */
  function light(p, text) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { p.append(text); return p; }
    var w = text.split(' ').map(function (t, i) { var e = h('span', t); if (i) p.append(' '); p.append(e); return e; }), was = [];
    p.classList.add('lit'); JJ.track(p, function (top, high, H) {
      var k = (innerWidth < 760 ? (H * .92 - top) / (H * .12 + high) : (H * .86 - top) / (H * .34 + high)) * (w.length + 6);
      w.forEach(function (e, i) { var o = Math.round(Math.max(0, Math.min(1, (k - i) / 6)) * 30) / 30; if (was[i] !== o) { was[i] = o; e.style.color = o === 1 ? '' : 'rgba(16,24,29,' + (.17 + .83 * o).toFixed(3) + ')'; } });
    });
    return p;
  }
  /* A photo that did not arrive comes when the connection is back; until then its place is quiet water, not a broken picture. */
  function load(img, data, name) {
    img.style.visibility = 'hidden'; img.decoding = 'async';
    data.url(name).then(function (u) { var show = function () { img.style.visibility = ''; }; img.src = u; if (img.decode) img.decode().then(show, show); else show(); }, function () { addEventListener('online', function () { load(img, data, name); }, { once: true }); });
  }
  function nightState(W) { return { horizon: W < 760 ? .45 : .56, sun: -.1, sunX: W < 760 ? .72 : .74, mist: .1, night: 1 }; }
  function near(el, fn, m) {
    var o = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { o.disconnect(); fn(); } }, { rootMargin: m }); o.observe(el);
  }

  /* Some words of a text that hold a photo: it.hide = {words, photo, alt}. A tap lets it out, another puts it back */
  function hidden(it, data) {
    var a = it.body.split(it.hide.words), img = h('img', { alt: it.hide.alt || '' }), fig = h('div.found', h('div', img)), asked = false;
    var b = h('button.lead-in', { type: 'button', 'aria-expanded': 'false', onclick: function () {
      if (!asked) { asked = true; load(img, data, it.hide.photo); }
      b.setAttribute('aria-expanded', String(fig.classList.toggle('on')));
    } }, it.hide.words);
    return h('div', h('p', a[0], b, a.slice(1).join(it.hide.words)), fig);
  }

  /* A priority. `art` names its picture, all three on the same misty morning: `shore` a real photo with mist going through it, `flight` a butterfly
     whose reflection in the lake becomes an eagle, `coins` three stacks in the snow that grow until the first sun takes the tallest. Everything stands still
     while the card is out of sight, and a tap holds it. */
  function card(it) {
    var pic = function (n, cls) { var i = JJ.img && JJ.img[n]; return i ? h('img' + (cls || ''), { loading: 'lazy', src: i.src, alt: '', decoding: 'async', draggable: 'false' }) : null; };
    var art = h('div.art', { 'aria-hidden': 'true' }), move = null;
    if (it.art === 'shore') ['far', 'mid', 'near'].forEach(function (d) { art.append(h('div.deep.' + d, pic('shore-' + d), pic('shore-' + d + '-sun', '.sun')), d === 'far' ? h('i.mist') : d === 'mid' ? h('i.mist.b') : ''); });
    else { move = it.art === 'coins' ? coins(pic) : flight(pic); art.append(move.el); }
    var li = h('li.card.' + it.art, art, h('div.card-t', h('h3', it.title), h('p', it.body))), seen = false, go = function () { li.classList.toggle('run', seen); if (move) move.play(seen && !li.classList.contains('held')); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; go(); }, { rootMargin: '60px' }).observe(li);
    li.addEventListener('click', function () { li.classList.toggle('held'); go(); });
    return li;
  }
  function ease(t, a, b) { t = (t - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
  /* a clock of its own for a card: draw(seconds). Without movement it draws one moment, `calm`, and stays */
  function clock(el, draw, calm) {
    var t = 0, last = 0, id = 0, still = matchMedia('(prefers-reduced-motion:reduce)');
    function tick(now) { t += Math.min(.05, last ? (now - last) / 1000 : 0); last = now; el.now = t; draw(t); id = requestAnimationFrame(tick); }
    draw(calm); el.at = draw;
    return { el: el, draw: draw, play: function (on) { cancelAnimationFrame(id); id = last = 0; if (on && !still.matches) id = requestAnimationFrame(tick); } };
  }

  /* The reflection is drawn on a small canvas, line by line, each line pushed a little by the water. When the water stirs, the butterfly's becomes the eagle's */
  /* the part of a turned plane that the eye sees: rotateX(x) rotateY(y) rotateZ(z) rotateY(w), as the canvas takes it */
  function turned(x, y, z, w) {
    var R = Math.PI / 180, c = Math.cos, s = Math.sin; x *= R; y *= R; z *= R; w *= R;
    var at = function (v) { var X = v[0], Y = v[1], Z = v[2], t; t = X * c(w) + Z * s(w); Z = Z * c(w) - X * s(w); X = t; t = X * c(z) - Y * s(z); Y = X * s(z) + Y * c(z); X = t; t = X * c(y) + Z * s(y); Z = Z * c(y) - X * s(y); X = t; return [X, Y * c(x) - Z * s(x)]; };
    var a = at([1, 0, 0]), b = at([0, 1, 0]); return [a[0], a[1], b[0], b[1], 0, 0];
  }
  function flight(pic) {
    var cv = h('canvas', { width: 720, height: 324 }), g = cv.getContext('2d'), R = document.createElement('canvas'), q = R.getContext('2d'), W = R.width = 720, H = R.height = 324, X = W * .5, Y = H * .47;
    var l = pic('wing', '.l'), r = pic('wing', '.r'), warm = pic('lake-sun', '.sun'), turn = h('div.turn', l, r, h('i.bd')), fly = h('div.fly', turn), P = {}, odd = 0;
    ['wing-shadow', 'eagle-wing', 'eagle-body'].forEach(function (n) { var i = new Image(); i.onload = function () { P[n] = i; if (me) me.draw(now); }; if (JJ.img && JJ.img[n]) i.src = JJ.img[n].src; });
    var now = 0, me = null;
    function put(i, m, x, y, w, ht) { if (!i) return; q.save(); q.transform.apply(q, m); q.drawImage(i, x, y, w, ht); q.restore(); }
    function draw(t) {
      now = t; var c = t % 16, k = ease(c, 3.2, 5.4) * (1 - ease(c, 13, 14.6)), stir = Math.max(Math.exp(-Math.pow((c - 4) / 1.1, 2)), Math.exp(-Math.pow((c - 13.7) / 1, 2)));
      var b = t % 4.6, beat = b < 2.4 ? .5 - .5 * Math.cos(b / .8 * 6.2832) : 0, a = b < 2.4 ? 14 + 62 * beat : 14 + 14 * Math.sin((b - 2.4) / 2.2 * 3.1416);
      r.style.transform = 'rotateY(' + -a + 'deg)'; l.style.transform = 'rotateY(' + (180 + a) + 'deg)';
      fly.style.transform = 'translate3d(' + (7 * Math.sin(t * .62) + 3 * Math.sin(t * 1.7)) + 'px,' + (6 * Math.sin(t * .83) - 5 * beat) + 'px,0)';
      warm.style.opacity = ease(c, 4.4, 9) * (1 - ease(c, 12.6, 15.6));
      if (odd++ % 2 && me) return;
      q.clearRect(0, 0, W, H);
      if (k < 1) { q.save(); q.globalAlpha = .60 * (1 - k); q.translate(W * .52 + 7 * Math.sin(t * .62), Y - 26 - 6 * Math.sin(t * .83)); q.scale(1, -.92); [180 + a, -a].forEach(function (w) { put(P['wing-shadow'], turned(46, -30, 34, w), 0, -75, 142, 142); }); q.restore(); }
      if (k > 0) {
        var f = Math.sin(t * 1.5) * (.55 + .45 * Math.sin(t * .37)), w = 16 + 15 * f, z = (.40 + .60 * k) * .92, T = [-38 + 3 * Math.sin(t * .4), 14, 163 + 4 * Math.sin(t * .29)];
        q.save(); q.globalAlpha = .74 * ease(k, .1, .9); q.translate(X + 8 * Math.sin(t * .31), Y + 14); q.scale(z, -z * .9);
        put(P['eagle-wing'], turned(T[0], T[1], T[2], 180 + w), 4, -62, 318, 132); put(P['eagle-wing'], turned(T[0], T[1], T[2], -w), 4, -62, 318, 132); put(P['eagle-body'], turned(T[0], T[1], T[2], 0), -73, -92, 146, 158); q.restore();
      }
      g.clearRect(0, 0, W, H);
      for (var y = 0; y < H; y += 2) {
        var d = y / H, p = 26 * Math.log(y + 46), am = (1.2 + 5 * d) * (1 + 3.4 * stir), gap = Math.sin(p * 1.9 - t * 1.1) + .7 * Math.sin(p * 3.7 + t * .8), dx = am * Math.sin(p - t * 1.9) + am * .6 * Math.sin(p * 2.3 + t * 1.3), dy = (1 + 4 * d) * (.8 + 1.8 * stir) * Math.sin(p * 1.4 - t * 1.5);
        g.globalAlpha = Math.max(.2, .80 - .30 * d + .17 * gap); g.drawImage(R, 0, Math.max(0, Math.min(H - 2, y + dy)), W, 2, dx, y, W, 2);
      }
      [3.1, 3.7, 12.7].forEach(function (s) { var e = (c - s) / 3.4; if (e <= 0 || e >= 1) return; g.globalAlpha = .20 * Math.pow(1 - e, 1.4) * Math.min(1, e * 9); g.lineWidth = 1.5 + 3 * e; g.strokeStyle = '#eef3ee'; g.beginPath(); g.ellipse(X, Y, 18 + 330 * e, 5 + 92 * e, 0, 0, 7); g.stroke(); g.strokeStyle = '#1c2628'; g.globalAlpha *= .5; g.beginPath(); g.ellipse(X, Y + 3 + 3 * e, 18 + 330 * e, 5 + 92 * e, 0, 0, 7); g.stroke(); });
    }
    me = clock(h('div.table', pic('lake'), warm, cv, fly), draw, 8.6); return me;
  }

  /* Three stacks. The coins and their places come from tools/render/coins.py: [left %, top %], in the order they land */
  var LAND = [[65.09, 37.15], [38.16, 41.24], [65.35, 35.91], [38.27, 40.01], [65.36, 34.70], [38.61, 38.86], [65.59, 33.44], [65.63, 32.22], [64.84, 31.00], [65.63, 29.80]];
  function coins(pic) {
    var land = LAND.map(function (c) { var e = pic('coin'); e.style.left = c[0] + '%'; e.style.top = c[1] + '%'; return e; });
    var after = pic('coins-after'), warm = pic('coins-sun'), fall = h('div.fall', land), n = land.length;
    /* snow: a flake is [x, y, how near], and its way down is only a sum of the time, so nothing has to be remembered */
    var sky = h('canvas.flakes', { width: 500, height: 700 }), g = sky.getContext('2d'), F = [], odd = 0; for (var i = 0; i < (innerWidth < 700 ? 40 : 74); i++) F.push([(i * .61803) % 1, (i * .7548) % 1, Math.pow((i * .5698) % 1, 2.2)]);
    function snow(t) {
      g.clearRect(0, 0, 500, 700); g.fillStyle = '#fff';
      F.forEach(function (f, i) {
        var z = f[2], y = (f[1] + t * (.030 + .075 * z)) % 1, x = (f[0] + .02 * Math.sin(t * (.5 + z * .5) + i) + t * (.006 + .016 * z)) % 1, r = .9 + 2.5 * z;
        g.globalAlpha = (.80 - .38 * z) * Math.min(1, y * 9) * Math.max(0, Math.min(1, (.74 - y) * 6)); g.beginPath(); g.arc(x * 500, y * 700, r, 0, 7); g.fill();
      });
    }
    return clock(h('div.table', pic('coins'), fall, after, warm, sky), function (t) {
      if (!(odd++ % 2)) snow(t);
      var c = t % 16, end = 1.4 + n * .36 + .5, out = 1 - ease(c, 14.2, 15.8);
      land.forEach(function (e, i) {
        var u = (c - 1.4 - i * .36) / .46, y = u <= 0 ? 1 : u < 1 ? 1 - u * u : u < 1.4 ? .035 * Math.sin((u - 1) / .4 * 3.1416) : 0;
        e.style.opacity = u <= 0 ? 0 : Math.min(1, u * 3) * out; e.style.transform = 'translate3d(0,' + -520 * y + '%,0)';
      });
      after.style.opacity = ease(c, end, end + .5) * out; warm.style.opacity = ease(c, end + .6, end + 4.6) * (1 - ease(c, 12.6, 15.4));
    }, 11);
  }
})();
