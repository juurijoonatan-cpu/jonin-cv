/* AI: a robot hand holds a small sun. The reader's scroll opens it, and the sun rises.
   JJ.ai(el, data) → {destroy()}. The frames are JJ.hand (made by tools/render/hand_film.py), drawn on one canvas; two neighbours are mixed while it moves, one sharp frame stands when it rests.
   The words are ordinary elements: with reduced motion or on paper they stand under one another beside the open hand. */
(function(){
  var JJ = window.JJ = window.JJ || {};
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }

  JJ.ai = function(el, data){
    var h = JJ.h, still = matchMedia('(prefers-reduced-motion:reduce)'), F = JJ.hand || [], n = F.length;
    var cv = h('canvas.ai-hand', { width: innerWidth < 700 ? 1040 : 1300, height: innerWidth < 700 ? 720 : 900, 'aria-hidden': 'true' }), g = cv.getContext('2d'), fig = null;
    var beats = data.beats.map(function(b, i){
      var big = null;
      if (b.count) { fig = h('span', { 'aria-hidden': 'true' }, String(b.count[1])); big = h('p.ai-fig', h('span.unseen', b.count[0] + ' to ' + b.count[1] + '%'), fig, h('span.ai-pc', { 'aria-hidden': 'true' }, '%')); }
      return h('div.ai-p' + (big ? '.is-fig' : ''), big, b.h && h(i ? 'h3' : 'h2', b.h), b.p && h('p.ai-more', b.p));
    });
    var stage = h('div.ai-stage', cv, h('div.ai-shade'), h('div.ai-words', beats));
    el.classList.add('ai'); el.append(stage);

    /* how far the scroll is, in screens: the words change at these points, the hand opens between OPEN[0] and OPEN[1] */
    var k = innerWidth < 700 ? .84 : 1, CUTS = [.5 * k, 1.3 * k, 1.95 * k], LONG = 2.5 * k, OPEN = [.25 * k, 1.85 * k];      // a phone's screens are taller: a little less of them
    el.style.setProperty('--long', LONG);
    var pics = [], pos = 0, want = 0, vel = 0, frame = 0, before = 0, near = false, dead = false, asked = false, shown = -1, said = -1, last = '';

    function pic(i){ for (var d = 0; d < n; d++) { if (pics[i - d] && pics[i - d].ok) return pics[i - d]; if (pics[i + d] && pics[i + d].ok) return pics[i + d]; } return null; }
    function draw(){
      if (!n) return;
      var t = clamp((pos - OPEN[0]) / (OPEN[1] - OPEN[0]), 0, 1) * (n - 1), go = Math.abs(vel) > .06, a = go ? Math.floor(t) : Math.round(t), f = go ? clamp((t - a - .35) / .3, 0, 1) : 0, A = pic(a), B = f > 0 && a + 1 < n ? pic(a + 1) : null;
      if (!A) return; var key = pics.indexOf(A) + '/' + pics.indexOf(B) + '/' + (B && B !== A ? f.toFixed(2) : 0);
      if (key !== last) { last = key; g.globalAlpha = 1; g.drawImage(A.p, 0, 0, cv.width, cv.height); if (B && B !== A) { g.globalAlpha = f; g.drawImage(B.p, 0, 0, cv.width, cv.height); } cv.classList.add('seen'); }
      var b = 0; CUTS.forEach(function(c){ if (pos > c) b++; }); b = Math.min(b, beats.length - 1);
      if (b !== shown) { shown = b; beats.forEach(function(e, i){ e.classList.toggle('on', i === b); e.classList.toggle('gone', i < b); }); }
      if (fig) { var c = Math.round(100 * clamp((pos - CUTS[0] - .05) / (.55 * k), 0, 1)); if (c !== said) { said = c; fig.textContent = c; } }
    }
    function wake(){ if (!frame && near && !dead) { before = 0; frame = requestAnimationFrame(tick); } }
    function tick(t){
      frame = 0; if (dead || !near) return;
      var dt = before ? clamp((t - before) / 1000, 0, .05) : .016, S = 10; before = t;
      vel += (S * S * (want - pos) - 2 * S * vel) * dt; pos += vel * dt; draw();
      if (Math.abs(want - pos) > .0006 || Math.abs(vel) > .001) frame = requestAnimationFrame(tick); else { pos = want; vel = 0; draw(); }
    }
    var tall = 0; function size(){ tall = stage.clientHeight; }
    function scroll(top, h, H){ if (dead) return; want = clamp(-top / (tall || H), 0, LONG); wake(); }
    /* the frames come coarse first: the ends, the middle, then what lies between. A phone takes every second one */
    /* a phone keeps the frames at the size it shows them: a third of the memory */
    function small(im){ return innerWidth < 700 && window.createImageBitmap ? createImageBitmap(im, { resizeWidth: cv.width, resizeHeight: cv.height, resizeQuality: 'high' }).catch(function(){ return im; }) : im; }
    function load(){
      if (asked) return; asked = true; var step = innerWidth < 700 ? 2 : 1, order = [], s, i;
      for (s = 16; s >= step; s /= 2) for (i = 0; i < n; i += s) if (order.indexOf(i) < 0) order.push(i);
      if (order.indexOf(n - 1) < 0) order.splice(1, 0, n - 1);
      var next = function(){ var k = order.shift(); if (k == null || dead) return; var im = new Image(); im.decoding = 'async'; im.src = F[k].src; (im.decode ? im.decode() : Promise.resolve()).then(function(){ return small(im); }).then(function(q){ pics[k] = { p: q, ok: true }; last = ''; wake(); }, function(){}).then(next); };
      for (i = 0; i < 4; i++) next();
    }
    function plain(){ dead = true; el.classList.add('plain'); if (n) { var im = new Image(); im.onload = function(){ g.drawImage(im, 0, 0, cv.width, cv.height); cv.classList.add('seen'); }; im.src = F[n - 1].src; } }

    var eye;
    if (still.matches || !n || !('IntersectionObserver' in window)) plain();
    else {
      eye = new IntersectionObserver(function(e){ near = e[e.length - 1].isIntersecting; if (near) { load(); wake(); } }, { rootMargin: '150% 0px' }); eye.observe(el);
      size(); addEventListener('resize', size); JJ.track(el, scroll); draw();
    }
    JJ.ai.at = function(){ return { pos: pos, want: want, cuts: CUTS, long: LONG, loaded: pics.filter(Boolean).length, all: n, beat: shown }; };
    return { destroy: function(){ dead = true; if (eye) eye.disconnect(); removeEventListener('resize', size); } };
  };
})();
