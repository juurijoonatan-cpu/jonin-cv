/* Some phones and apps make all web text larger (a third larger in Joonatan's), sometimes only after the page has come, and the page is not told.
   A hidden word is measured: against the same word on a canvas, which nobody enlarges, and by how long an em has become. What was added is taken back:
   first by text-size-adjust, and where the browser does not listen, by --tz, which every font size is multiplied with. The word is watched, so a later change is seen too.
   Pinching still zooms. */
(function(){
  var JJ = window.JJ = window.JJ || {}, root = document.documentElement, word = null, left = 1, busy = false; JJ.text = 1;
  function measure(){
    var c = document.createElement('canvas').getContext('2d'); c.font = '400 40px monospace';
    var em = parseFloat(getComputedStyle(word).paddingLeft), a = word.getBoundingClientRect().width - em, b = c.measureText(word.textContent).width; return a > 0 && b ? Math.max(a / b, em / 40) : 1;
  }
  function adjust(v){ [root, document.body].forEach(function(e){ e.style.setProperty('-webkit-text-size-adjust', v, 'important'); e.style.setProperty('text-size-adjust', v, 'important'); }); }
  function fit(){
    var asked = parseFloat(JJ.asked || 100); adjust(asked + '%'); root.style.removeProperty('--tz'); var f = measure(); left = f; JJ.text = f;
    if (Math.abs(f - 1) < .03) return;
    adjust((asked / f).toFixed(2) + '%'); left = measure(); if (Math.abs(left - 1) < .04) return;
    adjust(asked + '%'); left = measure(); root.style.setProperty('--tz', ((innerWidth < 760 ? .92 : 1) / left).toFixed(3));      // .92 as in phone.css
  }
  function look(){ if (busy || Math.abs(measure() - left) < .02) return; busy = true; fit(); busy = false; dispatchEvent(new Event('textsize')); dispatchEvent(new Event('resize')); }
  function start(){
    if (window.__NOFIT || !matchMedia('(pointer:coarse)').matches) return;
    word = document.createElement('span'); word.textContent = 'MMMMMMMMMM'; word.setAttribute('aria-hidden', 'true');
    word.style.cssText = 'position:absolute;top:0;left:0;visibility:hidden;pointer-events:none;white-space:nowrap;letter-spacing:0;padding-left:1em;font:400 40px monospace;max-width:none;contain:layout'; document.body.appendChild(word);
    fit(); if (window.ResizeObserver) new ResizeObserver(look).observe(word, { box: 'border-box' });
    addEventListener('pageshow', look); addEventListener('orientationchange', function(){ setTimeout(look, 300); }); document.addEventListener('visibilitychange', function(){ if (!document.hidden) look(); }); setTimeout(look, 1500);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
