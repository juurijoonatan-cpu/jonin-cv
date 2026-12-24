/* A drop falls on the paper, and the paper answers with rings. JJ.drop() → an element; it plays only while it is seen.
   The rings are light and shade on a small field: how steep the paper is at each distance from the middle, seen from the light's side. */
(function(){
  var JJ = window.JJ = window.JJ || {};
  var W = 300, H = 200, X = 150, Y = 134, FLAT = .36, FAR = 146, LOOP = 5.2, FALL = .62, HOP = .66;

  JJ.drop = function(){
    var box = JJ.h('div.drop', { 'aria-hidden': 'true' }), cv = JJ.h('canvas', { width: W * 2, height: H * 2 }), g = cv.getContext('2d'); box.append(cv);
    var low = document.createElement('canvas'), f = low.getContext('2d'); low.width = W; low.height = H;
    var img = f.createImageData(W, H), px = img.data, R = new Uint8Array(W * H), L = new Float32Array(W * H), S = new Float32Array(FAR + 2), E = new Float32Array(FAR + 2);
    for (var y = 0, k = 0; y < H; y++) for (var x = 0; x < W; x++, k++) {
      var dx = x - X, dy = (y - Y) / FLAT, r = Math.sqrt(dx * dx + dy * dy), e = Math.max(0, 1 - r / FAR);
      R[k] = Math.min(FAR + 1, r); L[k] = r < .5 ? 0 : (dx * .5 + dy * .87) / r * e * e * (3 - 2 * e);
    }
    function wave(r, t, a){ if (t <= 0) return 0; var d = r - 58 * t, w = 17 + 15 * t; return a * Math.cos(d * (.27 - .025 * Math.min(2, t))) * Math.exp(-d * d / (w * w)) * Math.exp(-t * .62) * Math.min(1, t * 9); }
    function ball(x, y, r, long, a){
      var c = g.createRadialGradient(x - r * .35, y - r * .5, r * .1, x, y, r * long * 1.1); c.addColorStop(0, '#ffd3a6'); c.addColorStop(.35, '#ff8a35'); c.addColorStop(1, '#d9520a');
      g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.moveTo(x, y - r * (2 * long - 1)); g.bezierCurveTo(x + r * .55, y - r * (.9 * long), x + r, y - r * .5, x + r, y); g.arc(x, y, r, 0, Math.PI); g.bezierCurveTo(x - r, y - r * .5, x - r * .55, y - r * (.9 * long), x, y - r * (2 * long - 1)); g.fill(); g.globalAlpha = 1;
    }
    function shade(k, r){ g.save(); g.translate(X, Y); g.scale(1, FLAT); var c = g.createRadialGradient(0, 0, 0, 0, 0, r * 1.7); c.addColorStop(0, 'rgba(96,52,28,' + .42 * k + ')'); c.addColorStop(1, 'rgba(96,52,28,0)'); g.fillStyle = c; g.fillRect(-40, -40, 80, 80); g.restore(); }
    function draw(t){
      var c = t % LOOP, a = c - FALL, b = a - HOP;
      for (var r = 0; r < FAR + 2; r++) { S[r] = wave(r, a, 1) + wave(r, b, .5); E[r] = a > 0 ? Math.exp(-r / (16 + 30 * a)) * Math.exp(-a * 1.1) : 0; }
      for (var i = 0, p = 0; i < L.length; i++, p += 4) {
        var q = R[i], s = S[q] * L[i], w = E[q];
        if (s > 0) { px[p] = 52 + 203 * w; px[p + 1] = 78 + 44 * w; px[p + 2] = 92 - 61 * w; px[p + 3] = Math.min(170, s * (165 + 60 * w)); }
        else { px[p] = px[p + 1] = px[p + 2] = 255; px[p + 3] = Math.min(255, -s * 420); }
      }
      f.putImageData(img, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W * 2, H * 2); g.imageSmoothingQuality = 'high'; g.drawImage(low, 0, 0, W * 2, H * 2); g.setTransform(2, 0, 0, 2, 0, 0);
      if (a < 0) { var u = c / FALL, h = (Y - 6) * (1 - u * u); shade(u * u, 15 - 6 * u); ball(X, Y - 6 - h, 7.4, 1 + .24 * u, Math.min(1, u * 5)); }
      else if (b < 0) { var v = a / HOP, j = 4 * v * (1 - v); shade(.75, 4 + 2 * (1 - j)); ball(X, Y - 2 - 44 * j, 3.9, 1 + .16 * Math.abs(1 - 2 * v), 1); }
    }
    var t = 0, last = 0, id = 0, odd = 0, held = false, still = matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window);
    function tick(now){ t += last ? Math.min(.05, (now - last) / 1000) : 0; last = now; if (!(odd++ % 2) && !held) draw(t); id = requestAnimationFrame(tick); }
    draw(still ? 1.75 : 0);
    if (!still) new IntersectionObserver(function(e){ cancelAnimationFrame(id); last = 0; if (e[e.length - 1].isIntersecting) id = requestAnimationFrame(tick); }).observe(box);
    box.at = function(t){ held = true; draw(t); }; return box;
  };
})();
