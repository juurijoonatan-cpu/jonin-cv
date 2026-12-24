/* Some phones and apps make all web text larger (a third larger in Joonatan's), without the page being told. JJ.text measures it: a word on the page against
   the same word on a canvas, which nobody enlarges, and how long an em has become. A little of it is kept, the rest is taken back, or the big lines run off the screen. Pinching still zooms. */
(function(){
  var JJ = window.JJ = window.JJ || {}, root = document.documentElement, KEEP = 1.08;
  function scale(){
    var e = document.createElement('span'), c = document.createElement('canvas').getContext('2d'); e.textContent = 'MMMMMMMMMM';
    e.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;letter-spacing:0;padding-left:1em;font:400 40px monospace'; root.appendChild(e); c.font = '400 40px monospace';
    var em = parseFloat(getComputedStyle(e).paddingLeft), a = e.getBoundingClientRect().width - em, b = c.measureText(e.textContent).width; e.remove(); return a && b ? Math.max(a / b, em / 40) : 1;
  }
  function adjust(v){ root.style.setProperty('-webkit-text-size-adjust', v); root.style.setProperty('text-size-adjust', v); }
  function fit(){
    if (!matchMedia('(pointer:coarse)').matches) return 1;
    adjust(JJ.asked || '100%'); root.style.removeProperty('--tz'); var f = scale(), want = Math.min(f, KEEP); if (f < KEEP + .02) return f;
    adjust((parseFloat(JJ.asked || 100) * want / f).toFixed(2) + '%');
    if (Math.abs(scale() - want) > .05) { adjust(JJ.asked || '100%'); root.style.setProperty('--tz', (want / f).toFixed(3)); }      // this browser does not listen: the sizes themselves give way
    return f;
  }
  if (window.__NOFIT) return; JJ.text = fit(); addEventListener('pageshow', function(){ JJ.text = fit(); }); document.addEventListener('visibilitychange', function(){ if (document.hidden) return; var was = JJ.text; JJ.text = fit(); if (Math.abs(was - JJ.text) > .02) dispatchEvent(new Event('resize')); });
})();
