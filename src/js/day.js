/* The living day. The first screen shows the light in Suvisaaristo at this minute: the real sun, worked out from the date.
   Pull sideways anywhere on it and the sun goes through its day, the clock with it. Let go, and it finds its way back to now.
   JJ.day({hero, sea, horizon}) -> {open(sweep), place(), pause(on)}. No request, no question about the visitor's own place. */
(function () {
  var JJ = window.JJ = window.JJ || {};
  var LAT = 60.118, LON = 24.72, RAD = Math.PI / 180, H = 3600e3;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var step = function (a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

  /* The sun's height in degrees, good to a fifth of a degree. */
  function altitude(ms) {
    var d = ms / 864e5 + 2440587.5 - 2451545, g = (357.529 + .98560028 * d) * RAD;
    var l = (280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, e = (23.439 - 3.6e-7 * d) * RAD;
    var ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l));
    var ha = (280.46061837 + 360.98564737 * d + LON) * RAD - ra;
    return Math.asin(Math.sin(LAT * RAD) * Math.sin(dec) + Math.cos(LAT * RAD) * Math.cos(dec) * Math.cos(ha)) / RAD;
  }
  /* Highest point nearest to this moment, sunrise and sunset round it. The sun always sets at 60 degrees north. */
  function dayOf(ms) {
    var noon = ms, best = -99, t, a;
    for (t = ms - 12 * H; t <= ms + 12 * H; t += H / 6) if ((a = altitude(t)) > best) { best = a; noon = t; }
    var edge = function (s) { var lo = noon, hi = noon + s * 12 * H, m; for (var i = 0; i < 20; i++) { m = (lo + hi) / 2; if (altitude(m) > -.8) lo = m; else hi = m; } return lo; };
    return { noon: noon, up: edge(-1), down: edge(1), top: best };
  }
  var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

  JJ.day = function (o) {
    var hero = o.hero, sea = o.sea, still = matchMedia('(prefers-reduced-motion:reduce)');
    var day, off = 0, goal = 0, raf = 0, back = 0, sweep = null, paused = false, dark = null, shown = '', eve = '', print = hero.querySelector('.h-pic img'), high = .5, L0 = .1, L1 = .9;

    var clock = JJ.h('div.clock', { role: 'slider', tabindex: '0', 'aria-label': 'Time of day in Suvisaaristo', 'aria-valuemin': 0, 'aria-valuemax': 1439 });
    var place = JJ.h('span', 'Suvisaaristo'), digits = JJ.h('span.t');
    clock.append(place, ' ', digits); hero.append(clock);

    function state(ms) {
      var a = altitude(ms), long = day.down - day.up, m0 = day.noon - 12 * H; ms = m0 + ((ms - m0) % (24 * H) + 24 * H) % (24 * H); var q = (ms - day.up) / long;      /* 0 at sunrise, 1 at sunset */
      var tall = high * (.42 + .58 * clamp(day.top / 45, 0, 1));
      if (innerWidth < 760) tall = high;                                            /* on a phone the sun stands over the photo */
      /* After sunset it passes under the horizon from right to left, so the night keeps a glow and the morning begins where the glow ends. */
      var n = q > 1 ? (ms - day.down) / (24 * H - long) : 1 + (ms - day.up) / (24 * H - long); n = clamp(n % 1, 0, 1);
      var sunny = q > 0 && q < 1, rise = sunny ? tall * Math.pow(Math.sin(Math.PI * q), .8) : -.035 - .075 * Math.min(1, Math.sin(Math.PI * n) * 3);
      return { horizon: o.horizon(), sun: rise, sunX: sunny ? L0 + (L1 - L0) * q : L1 - (L1 - L0) * step(0, 1, n), mist: .1 * (1 - step(-2, -8, a)), night: step(-1.5, -8.5, a), warm: step(11, .5, a) * step(-9, -2.5, a) };
    }
    function draw() {
      var ms = Date.now() + off, s = state(ms), txt = fmt.format(ms);
      if (sea) sea.set(s, 0);
      var d = s.night > .42; if (d !== dark) { dark = d; hero.dataset.dark = d; }
      var n = s.night.toFixed(2); if (n !== eve) { eve = n; if (print) print.style.setProperty('--night', n); }
      if (txt !== shown) { shown = txt; digits.textContent = txt; clock.setAttribute('aria-valuetext', txt); clock.setAttribute('aria-valuenow', +txt.slice(0, 2) * 60 + +txt.slice(3)); }
    }
    function frame(now) {
      raf = 0; if (paused) return;
      if (sweep) {
        var k = clamp((now - sweep.t0) / sweep.ms, 0, 1), e = 1 - Math.pow(1 - k, 3);
        off = sweep.from * (1 - e); if (k === 1) { sweep = null; off = goal = 0; }
      } else {
        off += (goal - off) * .16; if (Math.abs(goal - off) < 2e4) off = goal;
      }
      draw(); if (sweep || off !== goal) wake();
    }
    function wake() { if (!raf && !paused) raf = requestAnimationFrame(frame); }
    function home(ms) { clearTimeout(back); if (!off && !goal) return; if (still.matches) { off = goal = 0; return draw(); } sweep = { from: off, t0: performance.now(), ms: ms }; wake(); }
    function to(v) { sweep = null; goal = v; if (still.matches) off = goal; clearTimeout(back); wake(); }
    function later() { clearTimeout(back); back = setTimeout(function () { home(2600); }, 4500); }

    /* One width of the screen is the day from edge to edge, so the sun stays with the finger. */
    var from = null;
    hero.addEventListener('pointerdown', function (e) { if (from || e.button || e.target.closest('a,button')) return; from = { id: e.pointerId, x: e.clientX, y: e.clientY, off: off, on: false }; });
    addEventListener('pointermove', function (e) {
      if (!from || e.pointerId !== from.id) return;
      var dx = e.clientX - from.x;
      if (!from.on) { if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - from.y)) return; from.on = true; hero.classList.add('pull'); try { hero.setPointerCapture(e.pointerId); } catch (x) {} }
      to(from.off + dx / hero.clientWidth * (day.down - day.up) / (L1 - L0));
    });
    function drop(e) { if (!from || e.pointerId !== from.id) return; if (from.on) { hero.classList.remove('pull'); later(); } from = null; }
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
    clock.addEventListener('keydown', function (e) {
      var k = { ArrowRight: .5, ArrowUp: .5, ArrowLeft: -.5, ArrowDown: -.5, PageUp: 2, PageDown: -2 }[e.key];
      if (k) { e.preventDefault(); to(goal + k * H); later(); } else if (e.key === 'Escape' || e.key === 'Home') { e.preventDefault(); home(1200); }
    });
    clock.addEventListener('blur', function () { if (goal) later(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !paused && !off) draw(); });
    setInterval(function () { if (!off && !document.hidden && !paused) { if (Date.now() > day.noon + 12 * H) day = dayOf(Date.now()); draw(); } }, 15e3);

    function measure() {
      day = dayOf(Date.now());
      var h = hero.getBoundingClientRect(), t = hero.querySelector('.h-top').getBoundingClientRect(), p = hero.querySelector('.h-photo').getBoundingClientRect();
      var wide = innerWidth >= 760; L0 = wide ? .08 : .1; L1 = wide ? (p.left - h.left) / h.width - .05 : .88;   /* beside the photo, never only behind it */
      var line = o.horizon() * h.height, y = innerWidth < 760 ? (t.bottom + p.top) / 2 - h.top : t.bottom - h.top + 30;
      high = clamp((line - y) / h.height * 2, .15, .9);
    }
    measure();
    return {
      place: function () { measure(); draw(); },
      pause: function (on) { paused = on; if (!on) { draw(); wake(); } },
      open: function (ms) {
        if (still.matches || !ms) return draw();
        var now = Date.now(), a = now < day.up || now > day.down + H ? (now < day.up ? day.up - 24 * H + (day.down - day.up) * .7 : day.down - 1.5 * H) : day.up - .6 * H;
        if (now < day.up) a = now - 7 * H;
        off = a - now; goal = 0; sweep = { from: off, t0: performance.now(), ms: ms }; draw(); wake();
      },
      _: { altitude: altitude, dayOf: dayOf, set: function (ms) { sweep = null; clearTimeout(back); off = goal = ms - Date.now(); day = dayOf(ms); measure(); off = goal = ms - Date.now(); draw(); } }
    };
  };
  JJ.day.altitude = altitude; JJ.day.dayOf = dayOf;
})();
