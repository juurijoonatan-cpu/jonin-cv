/* A dot falls on the paper, and the paper answers with rings. Only where there is room beside the text: null on a phone. JJ.drop() → an element; it plays only while it is seen.
   The rings are light and shade on a small field: how steep the paper is at each distance from the middle, seen from the light's side. */
(function(){
  var JJ = window.JJ = window.JJ || {};
  var W = 300, H = 200, X = 150, Y = 134, FLAT = .36, FAR = 146, LOOP = 5.2, FALL = .62;

  JJ.drop = function(){
    if (innerWidth < 960) return null;
    var box = JJ.h('div.drop', { 'aria-hidden': 'true' }), cv = JJ.h('canvas', { width: W * 2, height: H * 2 }), g = cv.getContext('2d'); box.append(cv);
    var low = document.createElement('canvas'), f = low.getContext('2d'); low.width = W; low.height = H;
    var img = f.createImageData(W, H), px = img.data, R = new Uint8Array(W * H), L = new Float32Array(W * H), S = new Float32Array(FAR + 2);
    for (var y = 0, k = 0; y < H; y++) for (var x = 0; x < W; x++, k++) {
      var dx = x - X, dy = (y - Y) / FLAT, r = Math.sqrt(dx * dx + dy * dy), e = Math.max(0, 1 - r / FAR);
      R[k] = Math.min(FAR + 1, r); L[k] = r < .5 ? 0 : (dx * .5 + dy * .87) / r * e * e * (3 - 2 * e);
    }
    function wave(r, t, a){ if (t <= 0) return 0; var d = r - 58 * t, w = 17 + 15 * t; return a * Math.cos(d * (.27 - .025 * Math.min(2, t))) * Math.exp(-d * d / (w * w)) * Math.exp(-t * .62) * Math.min(1, t * 9); }
    function dot(y, a){ g.globalAlpha = a; g.fillStyle = '#ff7a1f'; g.beginPath(); g.arc(X, y, 5, 0, 7); g.fill(); g.globalAlpha = 1; }
    function draw(t){
      var c = t % LOOP, a = c - FALL;
      for (var r = 0; r < FAR + 2; r++) { S[r] = wave(r, a, 1); }
      for (var i = 0, p = 0; i < L.length; i++, p += 4) {
        var q = R[i], s = S[q] * L[i];
        if (s > 0) { px[p] = 52; px[p + 1] = 78; px[p + 2] = 92; px[p + 3] = Math.min(150, s * 165); }
        else { px[p] = px[p + 1] = px[p + 2] = 255; px[p + 3] = Math.min(255, -s * 420); }
      }
      f.putImageData(img, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W * 2, H * 2); g.imageSmoothingQuality = 'high'; g.drawImage(low, 0, 0, W * 2, H * 2); g.setTransform(2, 0, 0, 2, 0, 0);
      if (a < 0) { var u = c / FALL; dot(Y - (Y - 8) * (1 - u * u), Math.min(1, u * 5)); } else if (a < .09) dot(Y, 1 - a / .09);
    }
    var t = 0, last = 0, id = 0, odd = 0, held = false, still = matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window);
    function tick(now){ t += last ? Math.min(.05, (now - last) / 1000) : 0; last = now; if (!(odd++ % 2) && !held) draw(t); id = requestAnimationFrame(tick); }
    draw(still ? 1.75 : 0);
    if (!still) new IntersectionObserver(function(e){ cancelAnimationFrame(id); last = 0; if (e[e.length - 1].isIntersecting) id = requestAnimationFrame(tick); }).observe(box);
    box.at = function(t){ held = true; draw(t); }; return box;
  };
})();
