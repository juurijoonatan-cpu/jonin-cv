/* One sentence on one line, far wider than the screen. The reader's scroll carries it past, and its letters go from mist to ink one after another.
   JJ.line(el, text, {pics}) → {destroy()}. The first sentence of `text` rides; what follows it stands under the stage as an ordinary paragraph, so nothing is said twice.
   `pics` are names in JJ.img: small cards that ride between the words. With reduced motion or on paper the sentence is large, whole and dark, and nothing is held. */
(function(){
  var JJ = window.JJ = window.JJ || {};
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }

  /* the letters' way from mist to ink, in a few steps: a letter is written only when its step changes */
  var STEPS = 14, INK = [];
  (function(){ var a = [201, 211, 216], b = [16, 24, 29]; for (var i = 0; i <= STEPS; i++) INK.push('rgb(' + a.map(function(v, k){ return Math.round(v + (b[k] - v) * i / STEPS); }).join(',') + ')'); })();
  var LEAN = [-7, 6, -5], LIFT = [-.05, .06, -.03];             /* each card's own tilt (degrees) and height (of the letters) */

  JJ.line = function(el, text, opt){
    var h = JJ.h, m = /^(.+?[.!?])\s+(\S[\s\S]*)$/.exec(text), say = m ? m[1] : text, rest = m ? m[2] : '';
    var words = say.split(' '), names = (opt && opt.pics || []).filter(function(n){ return JJ.img && JJ.img[n]; }).slice(0, Math.max(0, words.length - 1));
    var letters = [], cards = [], still = matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window);
    el.classList.add('line');
    var below = rest && h('div.line-rest', JJ.drop ? JJ.drop() : null, h('p.lead', rest));
    if (still) { el.classList.add('plain'); el.append(h('p.line-say', say), below || ''); return { destroy: function(){} }; }

    var run = h('span.line-run', { 'aria-hidden': 'true' });
    words.forEach(function(w, i){
      run.append(h('span.line-w', w.split('').map(function(c){ var e = h('span', c); letters.push({ e: e, x: 0, s: -1 }); return e; })));
      var k = names.length ? names.map(function(_, j){ return Math.round((j + 1) * words.length / (names.length + 1)) - 1; }).indexOf(i) : -1;
      if (k >= 0) { var img = h('img', { src: JJ.img[names[k]].src, alt: '', decoding: 'async', draggable: 'false' }), c = h('span.line-pic', h('span', img)); c.style.setProperty('--ar', JJ.img[names[k]].ar); run.append(' ', c); cards.push({ e: c, img: img, x: 0, k: k, on: true }); }
      if (i < words.length - 1) run.append(' ');
    });
    var forms = [0, 1, 2].map(function(){ return h('i'); }), stage = h('div.line-stage', h('div.line-card', forms, h('p.line-say', h('span.unseen', say), run)));
    el.append(h('div.line-hold', stage), below || '');
    var hold = el.firstChild;

    /* in screens of scroll: held for LONG; the line is already moving while its stage comes in, and still moving when it leaves */
    var LONG = 1.2, IN = -.6, OUT = .45, S = 11;
    var END = 1, fit = 1, tail = 0, home = 0, W = 0, V = 0, edge = 0, from = 0, to = 0, soft = 1, pos = IN, want = IN, vel = 0, frame = 0, before = 0, near = false, dead = false, first = true;

    function measure(){
      if (dead || !stage.clientHeight) return;
      V = stage.clientWidth; LONG = V < 700 ? 1.5 : 1.2; END = LONG - (V < 700 ? .5 : .12); IN = V < 700 ? -.2 : -.6; hold.style.setProperty('--long', LONG);
      var fs = parseFloat(getComputedStyle(run).fontSize), last = run.lastChild.offsetWidth, gut = Math.max(28, V * .06, (V - last) / 2);
      W = run.offsetWidth; soft = fs * 1.5; fit = Math.min(1, (V - (V < 700 ? 64 : 48)) / last); tail = run.lastChild.offsetLeft; home = (V - last * fit) / 2 - tail * fit;
      letters.forEach(function(l){ l.x = l.e.offsetLeft + l.e.offsetWidth / 2; });
      cards.forEach(function(c){ c.x = c.e.offsetLeft + c.e.offsetWidth / 2; c.fs = fs; });
      edge = stage.firstChild.offsetLeft; from = V * .9; to = Math.min(gut, V - gut - W);
      read(); if (first) { first = false; pos = want; } draw(); wake();
    }
    function draw(){
      if (!W) return;
      /* even until the last word stands whole on the screen, then it only drifts: d is how far past that point the reader is */
      var p = (pos - IN) / (LONG + OUT - IN), end = END, d = Math.max(0, pos - end), x = from + (to - from) * (Math.min(pos, end) - IN) / (end - IN) - V * .025 * (1 - Math.exp(-d * 5));
      /* the light: it waits near the left edge for the first letter, walks across the screen faster than the line goes, and is past the last one when the line has come */
      var q = clamp((pos + .12) / (end + .16), 0, 1), f = V * .2 + (W + soft + to - V * .2) * q - x;
      /* where the last word is wider than the screen, the reader steps back until all of it is there */
      var e = fit < 1 ? clamp((pos - end) / (LONG - (V < 700 ? .2 : .06) - end), 0, 1) : 0; e = e * e * (3 - 2 * e);
      run.style.transform = 'translate3d(' + (x + (home - x) * e - edge).toFixed(1) + 'px,0,0)' + (e ? ' scale(' + (1 + (fit - 1) * e).toFixed(4) + ')' : '');
      for (var i = 0; i < letters.length; i++) { var l = letters[i], s = Math.round(clamp((f - l.x) / soft, 0, 1) * STEPS); if (s !== l.s) { l.s = s; l.e.style.color = INK[s]; } }
      cards.forEach(function(c){
        var u = (x + c.x) / V - .5, on = u > -.9 && u < .9; if (!on && !c.on) return; c.on = on;
        c.e.style.transform = 'translate3d(' + (u * c.fs * .16).toFixed(1) + 'px,' + ((LIFT[c.k % 3] + u * .10 * (c.k % 2 ? -1 : 1)) * c.fs).toFixed(1) + 'px,0) rotate(' + (LEAN[c.k % 3] + u * 7).toFixed(2) + 'deg)';
        c.img.style.transform = 'translate3d(' + (-u * 9).toFixed(2) + '%,0,0)';
      });
      forms.forEach(function(e, k){ e.style.transform = 'translate3d(' + ((.5 - p) * (2 + 3 * k)).toFixed(2) + 'vw,0,0)'; });
    }
    function wake(){ if (!frame && near && !dead) { before = 0; frame = requestAnimationFrame(tick); } }
    function tick(t){
      frame = 0; if (dead || !near) return;
      var dt = before ? clamp((t - before) / 1000, 0, .05) : .016; before = t;
      vel += (S * S * (want - pos) - 2 * S * vel) * dt; pos += vel * dt;
      if (Math.abs(want - pos) > .0004 || Math.abs(vel) > .001) frame = requestAnimationFrame(tick); else { pos = want; vel = 0; }
      draw();
    }
    function read(){ var H = stage.clientHeight; if (H) want = clamp(-hold.getBoundingClientRect().top / H, IN, LONG + OUT); }
    function scroll(){ if (!near || dead) return; read(); wake(); }

    var eye = new IntersectionObserver(function(e){ near = e[e.length - 1].isIntersecting; if (near) { if (!W || V !== stage.clientWidth) measure(); scroll(); } }, { rootMargin: '30% 0px' }); eye.observe(hold);
    addEventListener('scroll', scroll, { passive: true }); addEventListener('resize', measure);
    var size = window.ResizeObserver && new ResizeObserver(measure); if (size) size.observe(run);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    JJ.line.at = function(){ return { pos: pos, want: want, long: LONG, lit: letters.filter(function(l){ return l.s === STEPS; }).length, all: letters.length, running: !!frame }; };
    return { destroy: function(){ dead = true; cancelAnimationFrame(frame); eye.disconnect(); if (size) size.disconnect(); removeEventListener('scroll', scroll); removeEventListener('resize', measure); } };
  };
})();
