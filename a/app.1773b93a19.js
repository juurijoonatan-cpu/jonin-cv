(function(){var JJ=window.JJ=window.JJ||{},i=JJ.img={"coin":{"src":"a/coin.930e3af4e6.webp","ar":3.5769},"coins-after":{"src":"a/coins-after.2637704d1c.webp","ar":0.7143},"coins-sun":{"src":"a/coins-sun.640d3d720f.webp","ar":0.7143},"coins":{"src":"a/coins.59df5b551c.webp","ar":0.7143},"eagle-body":{"src":"a/eagle-body.08d51a508a.webp","ar":0.6452},"eagle-wing":{"src":"a/eagle-wing.d0604ce579.webp","ar":2.4},"earth":{"src":"a/earth.239480d976.webp","ar":2},"essex":{"src":"a/essex.c40ec34647.webp","ar":1.925},"europe":{"src":"a/europe.abeb51ce26.webp","ar":1.1429},"flight":{"src":"a/flight.56fa5912e6.webp","ar":0.717},"fortum-colour":{"src":"a/fortum-colour.a505768302.webp","ar":4.2348},"fortum":{"src":"a/fortum.c50c886669.webp","ar":4.2417},"harvard":{"src":"a/harvard.845f7a089d.webp","ar":3.425},"imd":{"src":"a/imd.30f55353b7.webp","ar":2.725},"lake-sun":{"src":"a/lake-sun.c905542bc0.webp","ar":0.7143},"lake":{"src":"a/lake.d4dc5b380e.webp","ar":0.7143},"line-forest":{"src":"a/line-forest.1aac935671.webp","ar":0.8602},"line-reef":{"src":"a/line-reef.b935535c3b.webp","ar":1.2418},"neste-colour":{"src":"a/neste-colour.42b345813e.webp","ar":5.9437},"neste":{"src":"a/neste.73a2a894f4.webp","ar":5.9417},"nokia-colour":{"src":"a/nokia-colour.386611d40a.webp","ar":5.9242},"nokia":{"src":"a/nokia.bebfc601d3.webp","ar":5.925},"posiva":{"src":"a/posiva.554dd60580.webp","ar":2.3333},"shore-far-sun":{"src":"a/shore-far-sun.77ef83ff94.webp","ar":0.7166},"shore-far":{"src":"a/shore-far.3cc79d181f.webp","ar":0.7166},"shore-mid-sun":{"src":"a/shore-mid-sun.570a6223c2.webp","ar":0.7166},"shore-mid":{"src":"a/shore-mid.8fe91be3d1.webp","ar":0.7166},"shore-near-sun":{"src":"a/shore-near-sun.fa2787f58c.webp","ar":0.7166},"shore-near":{"src":"a/shore-near.6e460c5006.webp","ar":0.7166},"siemens-colour":{"src":"a/siemens-colour.b5a4a9b351.webp","ar":6.25},"siemens":{"src":"a/siemens.51fdd75ee8.webp","ar":6.25},"tvo-colour":{"src":"a/tvo-colour.5acc07a957.webp","ar":2.0198},"tvo":{"src":"a/tvo.88ef1ab388.webp","ar":2.0167},"uhelsinki":{"src":"a/uhelsinki.6ef7ef45ca.webp","ar":1.0417},"valencia":{"src":"a/valencia.59494906ef.webp","ar":1},"wing-shadow":{"src":"a/wing-shadow.ae5506cf55.webp","ar":1},"wing":{"src":"a/wing.e2d0940855.webp","ar":1},"winwind-colour":{"src":"a/winwind-colour.f16d25b5e4.webp","ar":3.0703},"winwind":{"src":"a/winwind.145e857b4a.webp","ar":3.0667}};for(var k in i)i[k].src=new URL(i[k].src,document.baseURI).href;JJ.hand=["a/00.91de9e110e.webp","a/01.154cb94bdd.webp","a/02.10c749d45a.webp","a/03.9011cb5a99.webp","a/04.7ea06ac3c0.webp","a/05.e8ee93f388.webp","a/06.8ce8d903eb.webp","a/07.a96f3f1b07.webp","a/08.cce50a0b39.webp","a/09.f8210090ac.webp","a/10.29529c4e56.webp","a/11.9b91bd50f1.webp","a/12.f17620458e.webp","a/13.0d46115182.webp","a/14.79e70add54.webp","a/15.db2bb2b810.webp","a/16.aaa4d15d71.webp","a/17.835312fba9.webp","a/18.3d3b3e8484.webp","a/19.383c87d719.webp","a/20.4b1367fb92.webp","a/21.a7bfa562a7.webp","a/22.2820365f68.webp","a/23.e1381fd7f1.webp","a/24.b2dd0b3762.webp","a/25.c65057d36e.webp","a/26.5602241dd1.webp","a/27.94042614e0.webp","a/28.efeeff84d4.webp","a/29.bff5f85ff5.webp","a/30.4d1f6ba40c.webp","a/31.af7da2cd25.webp","a/32.67dfa5c9ae.webp","a/33.f393885a13.webp","a/34.d15c876b85.webp","a/35.9793aa7afa.webp","a/36.af269a6bff.webp","a/37.4a3e09b077.webp","a/38.d408b1097b.webp","a/39.af217c96fb.webp","a/40.70fdea0cc5.webp","a/41.fdb16d3b48.webp","a/42.09fc307a47.webp","a/43.743ff7d590.webp","a/44.1c574f0360.webp","a/45.c6318f13fe.webp","a/46.a1e4600212.webp","a/47.7e8036afc6.webp","a/48.e935b2aab3.webp"].map(function(s){return{src:new URL(s,document.baseURI).href}})})();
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
/* sea.js: the open sea behind the lock, the hero and the contact section.

   JJ.sea.mount(canvas)        -> { set(state, ms), get(), resize(), pause(on), destroy() }
   JJ.sea.MIST / MORNING / NIGHT are ready states.

   state  horizon 0..1   from the top of the canvas
          sun     -1..1  centre of the sun above the horizon, 1 = half a canvas height up
          sunX    0..1   from the left
          mist    0..1
          night   0..1
          warm    0..1   the low light around sunrise and sunset, ember to cream along the horizon

   Everything is placed from the horizon, so moving it on scroll only pans the picture.
   The water is a real height field (one swell, one small cross swell) met by a short ray march.
   Its colour is one ramp read by how steeply the eye meets the surface: backs of waves take the
   sky, faces show the deep. The strands are one noise texture read at the scale that stays a few
   pixels thick at every distance. */
(function () {
  'use strict';
  var JJ = window.JJ = window.JJ || {};
  var KEYS = ['horizon', 'sun', 'sunX', 'mist', 'night', 'warm'];

  var MIST = { horizon: 0.62, sun: 0.34, sunX: 0.5, mist: 1, night: 0, warm: 0 };
  var MORNING = { horizon: 0.58, sun: 0.09, sunX: 0.68, mist: 0, night: 0, warm: 0 };
  var NIGHT = { horizon: 0.42, sun: -0.05, sunX: 0.62, mist: 0, night: 1, warm: 0 };

  /* ---------- colour ---------- */

  function hex(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  }

  function look(o) {
    ['high', 'mid', 'low', 'far', 'near', 'deep', 'fog', 'sun', 'rim', 'glow'].forEach(function (k) { o[k] = hex(o[k]); });
    return o;
  }

  /* high, mid, low: sky from top to horizon. far, near, deep: the water ramp.
     band: how fast the sky leaves the horizon. r: sun radius in shorter sides, soft: its edge.
     haze: fog in the distance. path: reflection. swell: wave height. */
  var L_MORNING = look({
    high: '#c9d8df', mid: '#dbe5ea', low: '#eff3f4', far: '#a5b8c1', near: '#556d78', deep: '#3a545f',
    fog: '#e6edf0', sun: '#ff9d5a', rim: '#ffbd90', glow: '#ffe6cf',
    band: 0.16, reach: 0.75, r: 0.024, soft: 0.11, melt: 0.2, halo: 0.26, haze: 0.003, path: 0.5,
    glowAmt: 0.6, glowW: 0.42, glowH: 0.12, swell: 0.36, strand: 1, grain: 0.02
  });
  var L_MIST = look({
    high: '#d6e0e4', mid: '#e2e9ec', low: '#eaeff0', far: '#cbd6db', near: '#9aabb3', deep: '#667c86',
    fog: '#e8edef', sun: '#ff7f2a', rim: '#ffc79c', glow: '#ffe0c8',
    band: 0.3, reach: 0.75, r: 0.15, soft: 0.42, melt: 1, halo: 0.30, haze: 0.15, path: 0.1,
    glowAmt: 0.25, glowW: 0.6, glowH: 0.5, swell: 0.5, strand: 0.8, grain: 0.022
  });
  var L_NIGHT = look({
    high: '#0a151b', mid: '#0e1b22', low: '#17272f', far: '#1a2c35', near: '#0f1d24', deep: '#08121a',
    fog: '#14232a', sun: '#ff7a1f', rim: '#ff7a1f', glow: '#d9561a',
    band: 0.14, reach: 0.75, r: 0.03, soft: 0.12, melt: 0, halo: 0.4, haze: 0.003, path: 0.4,
    glowAmt: 0.85, glowW: 0.34, glowH: 0.045, swell: 0.36, strand: 0.9, grain: 0.018
  });

  /* Halfway to night, and the same three hours with warm light. They are keys of their own because
     a straight mix of a pale and a dark sky, or of ember and blue, goes through grey-brown. */
  var L_BLUE = look({
    high: '#426072', mid: '#6d8b9a', low: '#b3c5cb', far: '#7795a2', near: '#38525f', deep: '#223944',
    fog: '#a9bcc3', sun: '#ff8f45', rim: '#ff9a58', glow: '#f3b08a',
    band: 0.15, reach: 0.7, r: 0.026, soft: 0.11, melt: 0.1, halo: 0.32, haze: 0.003, path: 0.45,
    glowAmt: 0.6, glowW: 0.4, glowH: 0.08, swell: 0.36, strand: 1, grain: 0.02
  });
  var L_WARM_DAY = look({
    high: '#b3c7d2', mid: '#ecdfd3', low: '#ffc596', far: '#c9a593', near: '#546d7b', deep: '#38515f',
    fog: '#f3cdb0', sun: '#fff0d6', rim: '#ffab66', glow: '#ffb679',
    band: 0.075, reach: 0.5, r: 0.03, soft: 0.16, melt: 0, halo: 0.6, haze: 0.003, path: 0.6,
    glowAmt: 0.6, glowW: 0.5, glowH: 0.07, swell: 0.36, strand: 1, grain: 0.022
  });
  var L_WARM_BLUE = look({
    high: '#3d5c70', mid: '#c98d80', low: '#ffa566', far: '#a8705f', near: '#2f4857', deep: '#1c323f',
    fog: '#f0a274', sun: '#ffe3ba', rim: '#ff934a', glow: '#ff8d47',
    band: 0.085, reach: 0.42, r: 0.032, soft: 0.16, melt: 0, halo: 0.6, haze: 0.003, path: 0.6,
    glowAmt: 0.65, glowW: 0.5, glowH: 0.06, swell: 0.36, strand: 1, grain: 0.022
  });
  var L_WARM_NIGHT = look({
    high: '#0b1922', mid: '#6b2a26', low: '#e2683a', far: '#6e3630', near: '#14252f', deep: '#0a171f',
    fog: '#c0603c', sun: '#ffb06a', rim: '#ff7a1f', glow: '#ff7a30',
    band: 0.06, reach: 0.34, r: 0.032, soft: 0.14, melt: 0, halo: 0.5, haze: 0.003, path: 0.5,
    glowAmt: 0.7, glowW: 0.45, glowH: 0.05, swell: 0.36, strand: 0.95, grain: 0.022
  });
  /* what a high sun does to any of them: small, pale, no ember left */
  var HIGH = { sun: hex('#fffefa'), rim: hex('#fff1df'), glow: hex('#fbf6ee') };

  function mixLook(a, b, k) {
    var o = {}, key;
    for (key in a) {
      o[key] = typeof a[key] === 'number'
        ? a[key] + (b[key] - a[key]) * k
        : [0, 1, 2].map(function (i) { return a[key][i] + (b[key][i] - a[key][i]) * k; });
    }
    return o;
  }

  function lookFor(s) {
    var w = s.warm || 0, n = s.night, m = s.mist;
    // warmth starts at the horizon and climbs, and the disc turns hot before the sky does:
    // otherwise half warm is brown and the disc drowns in a sky of its own colour
    function hour(cold, warm) {
      if (w <= 0) return cold;
      var o = mixLook(cold, warm, w);
      o.mid = lerp3(cold.mid, warm.mid, w * w);
      o.sun = lerp3(cold.sun, warm.sun, 1 - (1 - w) * (1 - w) * (1 - w));
      return o;
    }
    function day() {
      var d = hour(L_MORNING, L_WARM_DAY);
      return m > 0 ? mixLook(d, L_MIST, m) : d;
    }
    function dim() {
      var d = hour(L_BLUE, L_WARM_BLUE);
      return m > 0 ? mixLook(d, L_MIST, m * 0.5) : d;
    }
    var l = n <= 0 ? day() : n < 0.5 ? mixLook(day(), dim(), n * 2)
      : n < 1 ? mixLook(dim(), hour(L_NIGHT, L_WARM_NIGHT), n * 2 - 1) : hour(L_NIGHT, L_WARM_NIGHT);
    var k = Math.max(0, Math.min(1, (s.sun - 0.1) / 0.36));
    k = k * k * (3 - 2 * k) * (1 - m) * (1 - n);
    if (k > 0) {
      l = mixLook(l, l, 0);
      l.sun = lerp3(l.sun, HIGH.sun, 1 - (1 - k) * (1 - k) * (1 - k) * (1 - k));
      l.rim = lerp3(l.rim, HIGH.rim, k);
      l.glow = lerp3(l.glow, HIGH.glow, k);
      l.halo += (0.5 - l.halo) * k;
      l.soft += (0.3 - l.soft) * k;
      l.path += (0.3 - l.path) * k;
      l.melt *= 1 - k;
    }
    return l;
  }

  /* ---------- the shader ---------- */

  var VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

  var FRAG = [
    'precision highp float;',
    'uniform sampler2D tex;',
    'uniform vec2 res;',
    'uniform float hz,reach;',         // horizon from the top, how far up the sky keeps changing
    'uniform vec4 sun;',        // x (heights from centre), y from top, radius, edge (heights)
    'uniform vec3 high,mid,low,far,near,deep,fog,sunC,rim,glow;',
    'uniform vec4 A;',          // band, haze, path, glow
    'uniform vec4 B;',          // glow width, glow height, swell, strands
    'uniform vec4 T;',          // phases 0..2pi: swell, envelope, cross swell, bend
    'uniform vec4 D;',          // drifts 0..1, how far mist eats the disc
    'uniform vec4 G;',          // grain amount, grain offset, halo

    'vec4 smoothTex(vec2 u){',  // magnified noise without the diamond look of linear filtering
    '  u=u*256.+.5;vec2 i=floor(u),f=u-i;f=f*f*(3.-2.*f);',
    '  return texture2D(tex,(i+f-.5)/256.);}',

    'vec3 sky(float e,float x){',          // the clouds stay in the lower sky, words stand above
    '  float n=smoothTex(vec2(x*.0045+D.x,e*.03+.21)).r+.5*smoothTex(vec2(x*.011-D.x,e*.085+.63)).g-.75;',
    '  float u=max(0.,e+n*.09*smoothstep(0.,.25,e)*smoothstep(.12,.36,hz-e));',
    '  vec3 c=mix(low,mid,1.-exp(-u/A.x));',
    '  return mix(c,high,smoothstep(0.,reach,u));}',

    'vec3 light(vec3 c,float x,float y,float e){',
    '  float dx=x-sun.x;',
    '  float g=exp(-length(vec2(dx/B.x,e/B.y)))*A.w;',
    '  c=mix(c,glow,g);',
    '  float r=length(vec2(dx,y-sun.y));',
    '  c=mix(c,rim,G.w*exp(-max(0.,r-sun.z*(1.-D.w*.5))/(sun.z*1.1+.004)));',
    '  float d=1.-smoothstep(sun.z-sun.w,sun.z+sun.w,r);',
    '  float v=clamp((y-sun.y)/sun.z*.5+.5,0.,1.);',          // mist eats the disc from below
    '  d*=1.-D.w*(.12+.75*v*v);',
    '  return mix(c,mix(sunC,rim,mix(smoothstep(0.,sun.z,r)*.6,v,D.w)),d);}',

    'float wave(vec2 w){',
    '  w.x*=clamp(res.y/res.x,1.,1.8);',   // a tall frame sees a narrow strip: give it as much shape
    '  float p=w.y*1.18+w.x*.42+.55*sin(w.x*.55+T.w)+T.x;',
    '  float s=.5+.5*sin(p+.6*cos(p));',
    '  float a=.62+.38*sin(w.x*.62-w.y*.21+T.y);',
    '  float f=1./(1.+w.y*w.y*.012);',
    '  return B.z*f*(a*s*s+.07*sin(w.y*2.7-w.x*.8+T.z));}',

    'void main(){',
    '  vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);',
    '  float H=res.y,x=(p.x-.5*res.x)/H,y=p.y/H,dn=y-hz,px=1./H;',
    '  vec3 c;',
    '  float edge=clamp(dn/px+.5,0.,1.);',
    '  vec3 s=vec3(0.);',
    '  if(edge<1.||A.y>.02) s=light(sky(max(0.,-dn),x),x,y,max(0.,-dn));',
    '  c=s;',
    '  if(edge>0.){',
    // the ray is scattered inside its pixel, so crests dissolve in grain instead of stairs
    '    float q=max(dn+(texture2D(tex,p/256.+G.zy).r-.5)*px*1.5*smoothstep(0.,.05,dn),px*.5);',
    // march between the highest and the lowest the water can be
    '    float m=B.z*1.1,z=1./q,z0=(1.-m)/q,z1=(1.+m*.12)/q;',
    '    if(q>.012){',
    '      float st=(z1-z0)/9.,za=z0,ga=1.-za*q-wave(vec2(x*za,za)),zb=za,gb=ga;',
    '      for(int i=0;i<9;i++){zb=za+st;gb=1.-zb*q-wave(vec2(x*zb,zb));if(gb<0.)break;za=zb;ga=gb;}',
    '      z=mix(za,zb,clamp(ga/(ga-gb),0.,1.));',
    '      float gm=1.-z*q-wave(vec2(x*z,z));',
    '      if(gm>0.){za=z;ga=gm;}else{zb=z;gb=gm;}',
    '      z=mix(za,zb,clamp(ga/(ga-gb+1e-6),0.,1.));',
    '    }',
    '    vec2 w=vec2(x*z,z);',
    '    float h0=wave(w),sl=(wave(w+vec2(0.,.03))-h0)/.03,sx=(wave(w+vec2(.03,0.))-h0)/.03;',
    // strands: pick the octave that stays a few pixels thick here
    '    float thick=mix(1.6,5.5,clamp(q*2.2,0.,1.))*max(1.,H/1100.);',
    '    float l=log2(z*z*px*thick),li=floor(l),lf=l-li;',
    '    float zz=z+.10*z*(smoothTex(vec2(x*.006+D.y,.37+li*0.)).b-.5);',
    '    float f1=exp2(-li)/256.,f2=f1*.5;',
    '    float u=x*.0125;',
    '    vec4 n1=texture2D(tex,vec2(u+D.y+li*.173,zz*f1+li*.317));',
    '    vec4 n2=texture2D(tex,vec2(u+D.y+(li+1.)*.173,zz*f2+(li+1.)*.317));',
    '    float fine=mix(n1.r,n2.r,lf)-.5;',
    '    vec4 b1=smoothTex(vec2(u*.55-D.z,zz*f1*.16+li*.091));',
    '    vec4 b2=smoothTex(vec2(u*.55-D.z,zz*f2*.16+(li+1.)*.091));',
    '    float broad=mix(b1.g,b2.g,lf)-.5;',
    '    float st=(fine*.55+broad*.75)*B.w;',
    // colour by the angle between the eye and the water
    '    float g=q+(sl*.62+sx*.10)*(1.-.7*smoothstep(.14,.3,q));',
    '    g=.5*(g+sqrt(g*g+.014));',
    '    g*=1.+st*.55;',
    '    float t=1.-exp(-g/.26);',
    '    vec3 sea=mix(far,near,smoothstep(0.,.78,t));',
    '    sea=mix(sea,deep,smoothstep(.7,1.,t));',
    // the path of the sun
    '    float pw=sun.z*(.75+.9*fine)+q*.15*(1.+1.6*broad);',
    '    float dx=x-sun.x-sx*q*.4+(fine*.5+broad)*(sun.z*.5+q*.16);',
    '    float path=exp(-dx*dx/(pw*pw))*exp(-q*4.2-q*q*8.);',
    '    path*=smoothstep(-.22,.38,st-sl*.35+.10*exp(-q*30.));',
    '    sea=mix(sea,mix(rim,glow,smoothstep(0.,.16,q)*(1.-smoothstep(.35,.65,glow.b))),clamp(path*A.z,0.,1.));',
    '    sea=mix(sea,glow,A.w*.42*exp(-length(vec2((x-sun.x)/B.x,q/(B.y*1.4)))));',
    // distance
    '    float k=(1.-exp(-z*A.y))*smoothstep(0.,.12,A.y+.02);',
    '    vec3 far2=A.y>.02?mix(fog,s,clamp(A.y*5.,0.,1.)):fog;',
    '    sea=mix(sea,far2,k);',
    '    c=mix(s,sea,edge<1.&&A.y<=.02?edge:1.);',
    '  }',
    '  vec2 gp=gl_FragCoord.xy/256.;',
    '  float gr=texture2D(tex,gp+G.yz).a-texture2D(tex,gp*vec2(1.,-1.)+floor(gp)*.37109375+G.zy).b;',
    '  c+=gr*G.x;',
    '  gl_FragColor=vec4(c,1.);',
    '}'
  ].join('\n');

  var UNI = ['tex', 'res', 'hz', 'reach', 'sun', 'high', 'mid', 'low', 'far', 'near', 'deep', 'fog', 'sunC', 'rim', 'glow', 'A', 'B', 'T', 'D', 'G'];

  var noise = null;
  function noisePixels() {
    if (noise) return noise;
    noise = new Uint8Array(256 * 256 * 4);
    var s = 20261;
    for (var i = 0; i < noise.length; i++) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      noise[i] = s >>> 24;
    }
    return noise;
  }

  function context(canvas) {
    var o = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' };
    try { return canvas.getContext('webgl', o) || canvas.getContext('experimental-webgl', o); } catch (e) { return null; }
  }

  function build(gl) {
    function sh(type, src) {
      var x = gl.createShader(type);
      gl.shaderSource(x, src);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) || 'shader');
      return x;
    }
    var p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.bindAttribLocation(p, 0, 'a');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, noisePixels());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    var u = {};
    UNI.forEach(function (n) { u[n] = gl.getUniformLocation(p, n); });
    gl.uniform1i(u.tex, 0);
    return u;
  }

  var TAU = Math.PI * 2;
  function wrap(v, m) { v %= m; return v < 0 ? v + m : v; }

  function sunGeo(s, l, w, h) {
    var S = Math.min(w, h) / h;
    return { x: (s.sunX - 0.5) * w / h, y: s.horizon - s.sun * 0.5, r: l.r * S, e: Math.max(l.r * S * l.soft, 1 / h) };
  }

  /* glow belongs to a sun near the horizon */
  function glowOf(s, l) { return l.glowAmt * Math.exp(-Math.pow(s.sun / (s.sun < 0 ? 0.2 : 0.55), 2)); }

  /* and no reflection from a sun that is well under it */
  function pathOf(s, l) { return s.sun < 0 ? l.path * Math.exp(-Math.pow(s.sun / 0.13, 2)) : l.path; }

  function paint(gl, u, w, h, s, l, t, frame) {
    var g = sunGeo(s, l, w, h);
    gl.viewport(0, 0, w, h);
    gl.uniform2f(u.res, w, h);
    gl.uniform1f(u.hz, s.horizon);
    gl.uniform1f(u.reach, l.reach);
    gl.uniform4f(u.sun, g.x, g.y, g.r, g.e);
    ['high', 'mid', 'low', 'far', 'near', 'deep', 'fog', 'rim', 'glow'].forEach(function (k) { gl.uniform3fv(u[k], l[k]); });
    gl.uniform3fv(u.sunC, l.sun);
    gl.uniform4f(u.A, l.band, l.haze, pathOf(s, l), glowOf(s, l));
    gl.uniform4f(u.B, l.glowW * (0.35 + 0.65 * Math.min(1, w / h)), l.glowH, l.swell, l.strand);
    gl.uniform4f(u.T, wrap(t * TAU / 58, TAU), wrap(t * TAU / 89, TAU), wrap(t * TAU / 37, TAU), wrap(t * TAU / 121, TAU));
    gl.uniform4f(u.D, wrap(t * 0.00006, 1), wrap(t * 0.00009, 1), wrap(t * 0.00013, 1), l.melt);
    gl.uniform4f(u.G, l.grain, (frame * 97 % 256) / 256, (frame * 57 % 256) / 256, l.halo);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* ---------- the same picture without WebGL: gradients, one swell, strands ---------- */

  function css(c, a) {
    return 'rgba(' + c.map(function (v) { return Math.round(v * 255); }).join(',') + ',' + (a === undefined ? 1 : a) + ')';
  }
  function lerp3(a, b, k) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * k; }); }
  function step01(a, b, v) { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }

  function skyAt(l, e) {
    return lerp3(lerp3(l.low, l.mid, 1 - Math.exp(-e / l.band)), l.high, step01(0, l.reach, e));
  }
  function seaAt(l, q, tilt) {
    var t = 1 - Math.exp(-Math.max(0.02, q + (tilt || 0)) / 0.26);
    var c = lerp3(lerp3(l.far, l.near, step01(0, 0.78, t)), l.deep, step01(0.7, 1, t));
    return lerp3(c, l.fog, (1 - Math.exp(-l.haze / Math.max(q, 0.002))) * step01(0, 0.12, l.haze + 0.02));
  }

  function flat(ctx, w, h, s, l) {
    var y = s.horizon * h, g = sunGeo(s, l, w, h), sx = s.sunX * w, sy = g.y * h, r = g.r * h, glow = glowOf(s, l), path = pathOf(s, l);
    var i, k, gr, n = noisePixels();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    function sun() {
      gr = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 5);
      for (i = 0; i <= 8; i++) gr.addColorStop(i / 8, css(l.rim, l.halo * Math.exp(-Math.max(0, i / 8 * 5 - 1 + l.melt * 0.5) / 1.1) * (1 - i / 8)));
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, w, h);
      var out = r + g.e * h;
      gr = ctx.createRadialGradient(sx, sy, 0, sx, sy, out);
      gr.addColorStop(0, css(l.sun, 1 - l.melt * 0.3));
      gr.addColorStop(Math.max(0, (r - g.e * h) / out), css(lerp3(l.sun, l.rim, 0.45), 1 - l.melt * 0.35));
      gr.addColorStop(1, css(l.rim, 0));
      ctx.fillStyle = gr;
      ctx.fillRect(sx - out, sy - out, out * 2, out * 2);
    }

    if (y > 0) {
      gr = ctx.createLinearGradient(0, y, 0, y - h);
      for (i = 0; i <= 16; i++) { k = i / 16; k *= k; gr.addColorStop(k, css(skyAt(l, k))); }
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, w, Math.ceil(y));
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, y);
      ctx.clip();
      ctx.save();
      ctx.translate(sx, y);
      ctx.scale(l.glowW * Math.min(1, 0.35 + 0.65 * w / h) / l.glowH, 1);
      gr = ctx.createRadialGradient(0, 0, 0, 0, 0, l.glowH * h * 4);
      for (i = 0; i <= 8; i++) gr.addColorStop(i / 8, css(l.glow, glow * Math.exp(-i / 2) * (1 - i / 8)));
      ctx.fillStyle = gr;
      ctx.fillRect(-w * 2, -h, w * 4, h);
      ctx.restore();
      sun();
      ctx.restore();
    }

    if (y < h) {
      gr = ctx.createLinearGradient(0, y, 0, y + h);
      for (i = 0; i <= 16; i++) { k = i / 16; k *= k; gr.addColorStop(k, css(seaAt(l, k))); }
      ctx.fillStyle = gr;
      ctx.fillRect(0, y, w, h - y);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, y, w, h - y);
      ctx.clip();
      if (l.melt > 0.5) sun();
      // the swells: a light back, then a face that falls into the deep
      [[0.07, 0.01, 0.3], [0.15, 0.022, 0.42]].forEach(function (b, j) {
        var top = y + b[0] * h, a = b[1] * h, dir = j ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(0, top + a * dir);
        ctx.bezierCurveTo(w * 0.3, top - a * 1.2, w * 0.55, top - a * 0.6, w, top + a * 0.7 * -dir);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        gr = ctx.createLinearGradient(0, top - a, 0, top + a * 12);
        gr.addColorStop(0, css(seaAt(l, b[0], -0.12), b[2]));
        gr.addColorStop(0.3, css(seaAt(l, b[0], 0.22), b[2]));
        gr.addColorStop(1, css(seaAt(l, b[0], 0.22), 0));
        ctx.fillStyle = gr;
        ctx.fill();
      });
      for (i = 0; i < 150; i++) {
        var d = Math.pow(n[i * 4] / 255, 1.9), sy2 = y + 1 + d * (h - y), len = w * (0.25 + n[i * 4 + 1] / 255 * 0.8);
        var x0 = n[i * 4 + 2] / 255 * (w + len) - len, on = 0.05 + n[i * 4 + 3] / 255 * 0.09;
        var c = seaAt(l, d * (h - y) / h, i % 2 ? 0.25 : -0.2);
        gr = ctx.createLinearGradient(x0, 0, x0 + len, 0);
        gr.addColorStop(0, css(c, 0));
        gr.addColorStop(0.5, css(c, on * 2.4));
        gr.addColorStop(1, css(c, 0));
        ctx.fillStyle = gr;
        ctx.fillRect(x0, sy2, len, 1 + d * h * 0.006);
      }
      for (i = 0; i < 22 && path > 0.12; i++) {
        var q = Math.pow((i + n[i * 4 + 902] / 255 * 1.6) / 24, 1.7) * 0.4, pw = (g.r * 1.5 + q * 0.3) * h * (0.6 + n[i * 4 + 900] / 255 * 0.7);
        var px = sx + (n[i * 4 + 901] / 255 - 0.5) * pw * 0.5;
        gr = ctx.createLinearGradient(px - pw, 0, px + pw, 0);
        gr.addColorStop(0, css(l.rim, 0));
        gr.addColorStop(0.5, css(l.rim, path * (0.25 + n[i * 4 + 903] / 255 * 0.65) * Math.exp(-q * 6)));
        gr.addColorStop(1, css(l.rim, 0));
        ctx.fillStyle = gr;
        ctx.fillRect(px - pw, y + 2 + q * h, pw * 2, 1 + q * h * 0.045 * n[i * 4 + 904] / 255);
      }
      ctx.restore();
    }

    // grain
    var tile = document.createElement('canvas'), tc = tile.getContext('2d'), id = tc.createImageData(128, 128);
    for (i = 0; i < 128 * 128; i++) {
      k = n[i * 4] - n[i * 4 + 1];
      id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = k > 0 ? 255 : 0;
      id.data[i * 4 + 3] = Math.abs(k) * l.grain;
    }
    tc.putImageData(id, 0, 0);
    tile = tile.width ? ctx.createPattern(tile, 'repeat') : null;
    if (tile) { ctx.fillStyle = tile; ctx.fillRect(0, 0, w, h); }
  }

  /* last resort, when a canvas has already been given to a WebGL that then fails */
  function backdrop(canvas, s) {
    var l = lookFor(s), y = s.horizon * 100, p = function (v) { return Math.max(0, Math.min(100, v)).toFixed(1) + '%'; };
    canvas.style.background = 'linear-gradient(' + [
      css(skyAt(l, s.horizon)) + ' 0%', css(skyAt(l, 0.1)) + ' ' + p(y - 10), css(l.low) + ' ' + p(y),
      css(seaAt(l, 0.001)) + ' ' + p(y), css(seaAt(l, 0.2)) + ' ' + p(y + 20), css(seaAt(l, 0.45)) + ' ' + p(y + 45)
    ].join(',') + ')';
  }

  /* ---------- the living sea ----------
     opts.lazy: a state that follows the scroll is drawn at most 30 times a second. */

  var START = 22;                       // a moment with a well placed swell; every still uses it
  var STEPS = [1, 0.8, 0.62, 0.5];      // resolution, taken down when frames are slow
  var moved = -1e4;                     // when the page last moved: while it does, the water leaves the graphics chip to it
  addEventListener('scroll', function () { moved = performance.now(); }, { passive: true });

  function mount(canvas, opts) {
    opts = opts || {};
    var cur = copy(MIST), tweens = {};
    var time = opts.time === undefined ? START : opts.time;
    var gl = context(canvas), u = null, ctx = null;
    var w = 0, h = 0, level = 0, slow = opts.time !== undefined;
    var raf = 0, queued = false, dirty = true, paused = false, seen = true, dead = false;
    var lastTick = 0, lastDraw = -1e4, tint = null, before = 0, stuck = false, rolled = false, GAP = opts.lazy ? 29 : 12, deltas = [], sum = 0, skip = 0, settle = performance.now() + 1200, strikes = 0;
    var calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

    if (gl) { try { u = build(gl); } catch (e) { u = null; if (window.console) console.warn('sea', e.message); } }
    else { try { ctx = canvas.getContext('2d'); } catch (e) { ctx = null; } }

    function live() { return u && !slow && !calm.matches; }
    function moving() { for (var k in tweens) return true; return false; }

    function size(force) {
      var cw = canvas.clientWidth, ch = canvas.clientHeight;
      if (!cw || !ch) return false;
      var small = Math.min(cw, ch) < 600;
      var d = Math.min(window.devicePixelRatio || 1, u ? (small ? 2 : 1.5) : 1) * (u ? STEPS[level] : 1);
      d = Math.min(d, Math.sqrt(2.8e6 / (cw * ch)));
      var nw = Math.max(2, Math.round(cw * d)), nh = Math.max(2, Math.round(ch * d));
      if (!force && nw === w && nh === h) return true;
      canvas.width = w = nw;
      canvas.height = h = nh;
      dirty = true;
      return true;
    }

    function advance(now) {
      for (var k in tweens) {
        var a = tweens[k], q = (now - a.t0) / a.ms;
        if (q >= 1) { cur[k] = a.to; delete tweens[k]; }
        else {
          q = Math.max(0, q);
          var q2 = q * q, q3 = q2 * q;
          var v = (2 * q3 - 3 * q2 + 1) * a.from + (q3 - 2 * q2 + q) * a.v * a.ms + (3 * q2 - 2 * q3) * a.to;
          a.now = ((6 * q2 - 6 * q) * (a.from - a.to) + (3 * q2 - 4 * q + 1) * a.v * a.ms) / a.ms;
          cur[k] = clampKey(k, v);
        }
        dirty = true;
      }
    }

    function draw(now) {
      if (dead || (!w && !size())) return;
      if (dirty || !tint) tint = lookFor(cur);
      dirty = false;
      lastDraw = now;
      if (u) paint(gl, u, w, h, cur, tint, time, Math.floor(time * 10));
      else if (ctx) flat(ctx, w, h, cur, tint);
      else backdrop(canvas, cur);
    }

    /* 24 frames, or the 8 that a slow machine manages in 0.7 s, are enough to know: the mean without the few worst.
       The first second does not count, and while the page moves only a very slow picture does. Water that costs the page its 50 frames a second gets a step
       smaller; when that did not help, the screen itself is slow (a phone saving power) and the step is taken back.
       The picture only stops when it is far too slow, after two bad rounds at the bottom. */
    function measure(dt) {
      if (skip > 0 || performance.now() < settle ) { skip--; return; }
      if (performance.now() - moved < 300) rolled = true;
      deltas.push(dt);
      sum += dt;
      if (deltas.length < 24 && (deltas.length < 8 || sum < 700)) return;
      var n = Math.ceil(deltas.length * 0.85), m = deltas.sort(function (a, b) { return a - b; }).slice(0, n).reduce(function (a, b) { return a + b; }, 0) / n, was = before, calmly = !rolled;
      rolled = false;
      deltas = [];
      sum = 0;
      before = 0;
      if (m < 42) {
        strikes = 0;
        if (stuck || m < 21 || !calmly) return;
        if (was && m > was * 0.88) { stuck = true; level--; }
        else if (level < STEPS.length - 1) { before = m; level++; }
        else return;
        skip = 4;
        size();
        return;
      }
      if (level < STEPS.length - 1) { level = Math.min(STEPS.length - 1, level + (m > 80 ? 2 : 1)); skip = 4; size(); }
      else if (++strikes > 1) slow = true;
    }

    function tick(now) {
      raf = 0;
      if (dead || paused || !seen) return;
      var dt = lastTick ? now - lastTick : 0;
      lastTick = now;
      advance(performance.now());
      if (live()) {
        time += Math.min(dt, 100) / 1000;
        if (dt > 0 && dt < 1000) measure(dt);
      }
      var due = now - lastDraw;
      if (dirty ? due > (u ? GAP : 70) : live() && due > (now - moved < 160 ? 62 : 29)) draw(now);
      wake();
    }

    function wake() {
      if (raf || dead || paused || !seen) return;
      if (live() || moving() || dirty) raf = requestAnimationFrame(tick);
      else lastTick = 0;
    }

    /* in the same frame as the call, once however many calls there were */
    function soon() {
      if (queued) return;
      queued = true;
      Promise.resolve().then(function () {
        queued = false;
        if (dead || paused || !seen || !dirty) return;
        var now = performance.now();
        if (!w || now - lastDraw > GAP) draw(now);
        wake();
      });
    }

    function set(state, ms) {
      var now = performance.now(), jump = !(ms > 0) || calm.matches;
      advance(now);
      KEYS.forEach(function (k) {
        var v = state ? state[k] : undefined;
        if (typeof v !== 'number' || v !== v) return;
        v = clampKey(k, v);
        var old = tweens[k];
        if (jump) {
          delete tweens[k];
          if (cur[k] !== v) { cur[k] = v; dirty = true; }
        } else if (old || cur[k] !== v) {
          tweens[k] = { from: cur[k], to: v, v: old ? old.now || 0 : 0, t0: now, ms: ms };
        }
      });
      if (dirty && jump) soon();
      wake();
    }

    function resize() {
      if (size() && dirty) { if (!paused && seen) draw(performance.now()); wake(); }
    }

    function pause(on) {
      paused = !!on;
      if (paused) { cancelAnimationFrame(raf); raf = 0; lastTick = 0; deltas = []; sum = 0; }
      else { size(); dirty = true; soon(); wake(); }
    }

    function lost(e) {
      e.preventDefault();
      u = null;
      cancelAnimationFrame(raf);
      raf = 0;
      backdrop(canvas, cur);
    }
    function restored() {
      try { u = build(gl); } catch (e) { u = null; }
      if (u) canvas.style.background = '';
      lastTick = 0;
      size(true);
      soon();
      wake();
    }
    function calmed() {
      for (var k in tweens) { cur[k] = tweens[k].to; }
      tweens = {};
      dirty = true;
      soon();
      wake();
    }

    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    if (calm.addEventListener) calm.addEventListener('change', calmed);
    var eye = null;
    if (window.IntersectionObserver) {
      eye = new IntersectionObserver(function (list) {
        var on = list[list.length - 1].isIntersecting;
        if (on === seen) return;
        seen = on;
        lastTick = 0;
        deltas = [];
        sum = 0;
        if (on) { size(); dirty = true; soon(); }
        wake();
      });
      eye.observe(canvas);
    }

    size();
    soon();
    wake();

    return {
      set: set,
      get: function () { advance(performance.now()); return copy(cur); },
      resize: resize,
      pause: pause,
      destroy: function () {
        dead = true;
        cancelAnimationFrame(raf);
        if (eye) eye.disconnect();
        canvas.removeEventListener('webglcontextlost', lost);
        canvas.removeEventListener('webglcontextrestored', restored);
        if (calm.removeEventListener) calm.removeEventListener('change', calmed);
        var x = gl && gl.getExtension('WEBGL_lose_context');
        if (x) x.loseContext();
      }
    };
  }

  function copy(s) { var o = {}; KEYS.forEach(function (k) { o[k] = s[k]; }); return o; }
  function clampKey(k, v) { return Math.max(k === 'sun' ? -1 : 0, Math.min(1, v)); }

  /* ---------- the three cards ---------- */

  JJ.sea = { mount: mount, MIST: MIST, MORNING: MORNING, NIGHT: NIGHT };
})();
/* Opens the locked content (v/, made by tools/vault.mjs) in the browser.
   JJ.vault.open(code, remember) -> {site, cv, url(name)}, rejects Error('code') on a wrong code, Error('net') when v/ does not load
   JJ.vault.saved() -> the same for a device that has opened it before, or null
   JJ.vault.forget(), JJ.vault.warm() (fetch ahead, so that signing in only waits for the key)
   A remembered device keeps the derived key, which can not be exported, never the code. */
(function () {
  var JJ = window.JJ = window.JJ || {};
  var DAYS = 90, enc = new TextEncoder(), urls = {}, loading = null;

  // Web Crypto works on https only. The part after # is not sent, so a share link survives this.
  if (!window.isSecureContext && location.protocol === 'http:') location.replace('https:' + location.href.slice(5));

  // Same as norm() in tools/vault.mjs: "ABCD efgh–jkmn " is abcdefghjkmn
  function norm(s) { return String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''); }
  function bytes(b64) { return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }); }

  function get(name) {
    if (window.JJ_V) return window.JJ_V[name] ? Promise.resolve(bytes(window.JJ_V[name]).buffer) : Promise.reject(new Error('net'));
    return fetch('v/' + name, { cache: 'no-cache', credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw 0;
      return r.arrayBuffer();
    }).catch(function () { throw new Error('net'); });
  }
  function load() {
    if (!loading) {
      loading = get('key.json').then(function (b) {
        var k = JSON.parse(new TextDecoder().decode(b));
        return get(k.index).then(function (index) { return { k: k, index: index }; });
      });
      loading.catch(function () { loading = null; });
    }
    return loading;
  }

  // The texts may name a file with or without its ending: joni-sailing is joni-sailing.webp
  function pick(files, name) {
    var k = Object.keys(files).filter(function (f) { return f === name || f.replace(/\.\w+$/, '') === name; })[0];
    return k && files[k];
  }

  function decrypt(key, k, name, buf) {
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(buf, 0, 12), additionalData: enc.encode('jj:' + k.v + ':' + name) }, key, new Uint8Array(buf, 12));
  }
  function derive(code, k) {
    return crypto.subtle.importKey('raw', enc.encode(norm(code)), 'PBKDF2', false, ['deriveKey']).then(function (raw) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(k.salt), iterations: k.iter }, raw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    });
  }
  function data(key, v) {
    return decrypt(key, v.k, v.k.index, v.index).then(function (plain) {
      var d = JSON.parse(new TextDecoder().decode(plain));
      return {
        site: d.site, cv: d.cv,
        url: function (name) {
          var f = pick(d.files, name);
          if (!f) return Promise.reject(new Error('no file ' + name));
          if (!urls[name]) {
            urls[name] = get(f.f).then(function (b) { return decrypt(key, v.k, f.f, b); }).then(function (p) {
              return URL.createObjectURL(new Blob([p], { type: f.type }));
            });
            urls[name].catch(function () { delete urls[name]; }); // a lost connection may try again
          }
          return urls[name];
        }
      };
    });
  }

  /* One record in IndexedDB. A browser that refuses, or never answers, must not stop anybody. */
  function store(mode, work) {
    return new Promise(function (ok) {
      var t = setTimeout(function () { ok(null); }, 1500);
      function end(x) { clearTimeout(t); ok(x === undefined ? null : x); }
      try {
        var open = indexedDB.open('jj', 1);
        open.onupgradeneeded = function () { open.result.createObjectStore('k'); };
        open.onerror = open.onblocked = function () { end(null); };
        open.onsuccess = function () {
          try {
            var db = open.result, tx = db.transaction('k', mode), req = work(tx.objectStore('k'));
            tx.oncomplete = function () { db.close(); end(req.result); };
            tx.onerror = tx.onabort = function () { db.close(); end(null); };
          } catch (e) { end(null); }
        };
      } catch (e) { end(null); }
    });
  }
  function keep(key, k) { return store('readwrite', function (s) { return s.put({ key: key, salt: k.salt, at: Date.now() }, 'key'); }); }
  function forget() { return store('readwrite', function (s) { return s.delete('key'); }).then(function () {}); }

  function preview() {
    var p = window.JJ_PREVIEW;
    if (!p || location.hash === '#lock') return null;
    return { site: p.site, cv: p.cv, url: function (n) { var f = pick(p.files, n); return f ? Promise.resolve(f) : Promise.reject(new Error('no file ' + n)); } };
  }

  /* The key in the share link is another one than the code: it opens the content key that lies in key.json. */
  function byLink(key, k) {
    if (!k.link) return Promise.reject(new Error('code'));
    return decrypt(key, k, 'link', bytes(k.link).buffer).then(function (raw) { return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']); });
  }

  JJ.vault = {
    warm: function () { load().catch(function () {}); },
    open: function (code, remember) {
      return load().then(function (v) {
        return derive(code, v.k).then(function (key) {
          return data(key, v).catch(function () {
            return byLink(key, v.k).then(function (k2) { key = k2; return data(key, v); }).catch(function () { throw new Error('code'); });
          }).then(function (d) {
            if (remember) d.kept = keep(key, v.k);
            return d;
          });
        });
      }).catch(function (e) {
        // Somebody had the page open while a new code went live: look again next time.
        if (e.message === 'code') loading = null;
        throw e;
      });
    },
    saved: function () {
      var p = preview();
      if (p) return Promise.resolve(p);
      if (window.JJ_PREVIEW) return Promise.resolve(null);
      return store('readonly', function (s) { return s.get('key'); }).then(function (r) {
        if (!r) return null;
        return load().then(function (v) {
          if (r.salt !== v.k.salt || Date.now() - r.at > DAYS * 864e5) { forget(); return null; }
          return data(r.key, v).then(function (d) { keep(r.key, v.k); return d; });
        });
      }).catch(function () { return null; });
    },
    forget: forget
  };
})();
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
/* The places studied, then seven years abroad and home again: a flight over the Earth at night that ends today, with the sun coming up.
   The stage stays while the page scrolls about four and a half screens. The title has the longest part and is never skipped: a flick past it still shows it (STAY), and on a touch screen the page itself stops there (.map-rest). The scroll only chooses the chapter; the camera flies there on a clock of its own,
   from wherever it is and at whatever speed it has, so nothing ever jumps. A tap on a year, a sideways swipe and ← → scroll the page to that chapter.
   JJ.map(el, abroad) → {destroy()}. The pictures are JJ.img.earth (the world) and JJ.img.europe (close by), made by tools/render/earth.py from
   NASA city lights, Natural Earth (both public domain) and GeoNames towns (geonames.org, CC BY 4.0).
   Everything that moves is drawn by the graphics chip on one canvas (the Earth, the route, the places). The page itself is touched only when the chapter changes.
   The words are ordinary elements, so without WebGL, with reduced motion or on paper the same section is a plain list over a still picture. */
(function(){
  var JJ = window.JJ = window.JJ || {}, R = Math.PI / 180;
  /* The pictures' own frames in degrees: west, east, south, north */
  var EU = [-13, 42, 35, 67];

  function h(tag, cls, kids){
    var n = document.createElement(tag); if (cls) n.className = cls;
    [].concat(kids == null ? [] : kids).forEach(function(k){ if (k != null) n.appendChild(typeof k === 'object' ? k : document.createTextNode(k)); });
    return n;
  }
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
  function ease(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function vec(lat, lon){ var c = Math.cos(lat * R); return [c * Math.sin(lon * R), Math.sin(lat * R), c * Math.cos(lon * R)]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function slerp(a, b, t){ var w = Math.acos(clamp(dot(a, b), -1, 1)); if (w < 1e-5) return a.slice(); var s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q]; }

  /* ── the Earth: one triangle, a ray for every pixel ── */
  var VERT = 'attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'varying vec2 q;uniform vec3 eye,fx,fy,fz,sun;uniform float flare,bare,time;uniform vec2 asp,off;uniform vec4 eu;uniform float near,day,seen,px;uniform sampler2D world,close;',
    'const float PI=3.14159265;',
    'float hash(vec2 v){v=fract(v*vec2(123.34,456.21));v+=dot(v,v+45.32);return fract(v.x*v.y);}',
    'float noise(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}',
    'void main(){',
    ' vec3 d=normalize(fz+fx*((q.x-off.x)*asp.x)+fy*((q.y-off.y)*asp.y));',
    ' float b=dot(eye,d),h2=dot(eye,eye)-b*b,alt=sqrt(max(h2,0.));',
    ' vec3 c=vec3(0.);float disc=1.-h2,sd=max(dot(d,sun),0.);',
    ' vec3 glare=(vec3(1.,.50,.20)*(pow(sd,14.)*.16+pow(sd,90.)*.34*bare)+vec3(1.,.80,.56)*pow(sd,1400.)*.75*bare)*flare;',
    /* the air: thin and cold all round, warm where the sun waits under the edge */
    ' vec3 g=normalize(eye-d*b);float s=dot(g,sun);',
    ' float warm=smoothstep(-.25,.95,dot(normalize(d+g*.2),sun))*day;',
    ' vec3 air=mix(mix(vec3(.30,.50,.62),vec3(.62,.46,.44),clamp(warm*2.4,0.,1.)),vec3(1.,.49,.22),clamp(warm*1.5-.25,0.,1.));',
    ' float w=mix(.010,.034,smoothstep(1.02,2.6,length(eye)));',
    ' if(disc<0.||b>0.){',
    '  float o=max(alt-1.,0.);float a=exp(-o/w)*(.30+1.15*warm)+exp(-o/(w*5.))*(.05+.40*warm);',
    '  if(b>0.)a=0.;',
    '  c=air*a+vec3(1.,.86,.66)*exp(-o/(w*.35))*warm*warm*.8;',
    '  vec2 st=vec2(atan(d.x,d.z),asin(d.y))*160.;vec2 id=floor(st);float r=hash(id);vec2 f=fract(st)-.5-(vec2(hash(id+3.),hash(id+7.))-.5)*.7;',
    '  c+=vec3(.8,.9,1.)*step(.965,r)*smoothstep(.10,.0,length(f))*(r-.965)*18.*(1.-min(a*3.,1.));',
    '  c+=vec3(3.,2.5,1.9)*smoothstep(.99972,.99990,sd)*flare;',
    '  c=1.-exp(-c*1.25);c=1.-(1.-c)*(1.-glare);gl_FragColor=vec4(c+vec3(.0275,.0510,.0650)*(1.-c),1.);return;}',
    ' vec3 n=eye+d*(-b-sqrt(disc));n=normalize(n);',
    ' float lon=atan(n.x,n.z)*180./PI,lat=asin(clamp(n.y,-1.,1.))*180./PI;',
    ' vec2 u=vec2(lon/360.+.5,.5-lat/180.);',
    ' vec3 t=texture2D(world,u).rgb;',
    ' vec2 e=vec2((lon-eu.x)/(eu.y-eu.x),(eu.w-lat)/(eu.w-eu.z));',
    ' vec2 m=smoothstep(vec2(0.),vec2(.05),e)*smoothstep(vec2(0.),vec2(.16,.05),1.-e);float k=m.x*m.y*near;',
    ' if(k>0.)t=mix(t,texture2D(close,e).rgb,k);',
    ' float light=max(t.r-t.b,0.);vec3 land=t-vec3(1.,.62,.3)*light*.55;',
    /* closer than the picture is sharp, the lights keep a fine grain of their own */
    ' if(px>0.){float fine=noise(vec2(lon,lat)*vec2(26.,40.))*.5+noise(vec2(lon,lat)*vec2(70.,110.))*.5;t+=t*light*(fine-.5+.22*sin(time*1.6+fine*44.))*px;}',
    ' float mu=dot(n,-d),limb=pow(1.-mu,3.);',
    /* dawn: the ground takes colour and the towns go out */
    ' float up=smoothstep(-.12,.34,dot(n,sun))*day;',
    ' vec3 dawn=max(land,0.)*vec3(3.4,2.5,2.0)*(.35+.65*max(dot(n,sun),0.))+vec3(.09,.045,.025);',
    ' c=mix(t,dawn+t*.35,up*.85);',
    ' vec3 haze=mix(vec3(.16,.28,.35),vec3(.95,.46,.20),clamp(warm*1.15,0.,1.));',
    ' c=mix(c,haze*(.55+.62*warm),clamp(limb*(.62+.55*warm),0.,.94));',
    ' c=1.-(1.-clamp(c,0.,1.))*(1.-min(glare,1.));c+=(hash(gl_FragCoord.xy*.013)-.5)/255.;',
    ' gl_FragColor=vec4(mix(vec3(.0275,.0510,.0650),c,seen),1.);',
    '}'].join('\n');

  /* what flies over it: ribbons (the route, the lines between the places studied) and points of light, in the same space. What the Earth hides goes out */
  var SPACE = 'precision highp float;uniform vec3 eye,fx,fy,fz;uniform vec2 asp,off,res;vec4 put(vec3 p){vec3 d=p-eye;float z=dot(d,fz);return vec4(dot(d,fx)/asp.x+off.x*z,dot(d,fy)/asp.y+off.y*z,0.,z);}float hid(vec3 p){vec3 d=p-eye;float l=length(d);d/=l;float b=dot(eye,d),h=dot(eye,eye)-b*b;return h<1.&&b<0.?smoothstep(.0,.03,l+b+sqrt(1.-h)):0.;}';
  var LINE_V = SPACE + 'attribute vec3 p,g;attribute vec2 k;uniform float wide;varying float v,s,far;void main(){vec4 a=put(p),b=put(p+g*.01);vec2 t=(b.xy/max(b.w,.01)-a.xy/max(a.w,.01))*res;t/=max(length(t),1e-4);v=k.x;s=k.y;far=hid(p);a.xy+=vec2(-t.y,t.x)*k.x*wide*2./res*a.w;gl_Position=a;}';
  var LINE_F = 'precision highp float;varying float v,s,far;uniform float at,wide,core,seen,old;uniform vec3 hot,glow;void main(){float ago=at-s;if(ago<0.)discard;float d=abs(v)*wide,new_=exp(-ago*2.2),a=1.-smoothstep(core-.6,core+.7,d),g=exp(-d*d/(wide*wide*.10))*(.30+.5*exp(-ago*9.));float k=seen*(1.-far)*mix(old,1.,new_);gl_FragColor=vec4((hot*a+glow*g*(1.-abs(v)))*k,0.);}';
  var DOT_V = SPACE + 'attribute vec2 p;uniform vec3 at;uniform float size;varying vec2 q;varying float far;void main(){vec4 a=put(at);q=p;far=hid(at*1.001);a.xy+=p*size*2./res*a.w;gl_Position=a;}';
  var DOT_F = 'precision highp float;varying vec2 q;varying float far;uniform float core,seen,size;uniform vec3 hot,glow;void main(){float d=length(q);if(d>1.)discard;float a=1.-smoothstep(core-.8,core+.8,d*size),g=exp(-d*d*7.)*(1.-d);gl_FragColor=vec4((hot*a+glow*g)*seen*(1.-far),0.);}';

  function globe(cv, ribbons){
    var o = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false };
    var two = cv.getContext('webgl2', o), gl = two || cv.getContext('webgl', o); if (!gl) return null;
    function sh(type, src){ var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
    function make(v, f, ins, names){
      var p = gl.createProgram(), u = { p: p }; gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f));
      ins.forEach(function(n, i){ gl.bindAttribLocation(p, i, n); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
      names.split(' ').forEach(function(n){ u[n] = gl.getUniformLocation(p, n); }); return u;
    }
    var SEE = 'eye fx fy fz asp off res ';
    var E = make(VERT, FRAG, ['p'], SEE + 'sun eu near day seen px world close flare bare time'), L = make(LINE_V, LINE_F, ['p', 'g', 'k'], SEE + 'wide at core seen hot glow old'), D = make(DOT_V, DOT_F, ['p'], SEE + 'at size core seen hot glow');
    var full = gl.createBuffer(), quad = gl.createBuffer(), rib = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, full); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, rib); gl.bufferData(gl.ARRAY_BUFFER, ribbons, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.useProgram(E.p); gl.uniform4f(E.eu, EU[0], EU[1], EU[2], EU[3]); gl.uniform1i(E.world, 0); gl.uniform1i(E.close, 1);
    var max = gl.getParameter(gl.MAX_TEXTURE_SIZE), sharp = gl.getExtension('EXT_texture_filter_anisotropic'), tex = [0, 1].map(function(i){
      var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([7, 13, 17])); return t;
    });
    function finish(){
      gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(sharp.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    }
    /* A picture goes to the chip in strips, one a frame, so no frame waits for the whole of it. The old WebGL makes smaller copies only of pictures whose sides are powers of two */
    function put(i, im){
      var w = im.naturalWidth || im.width, ht = im.naturalHeight || im.height, k = Math.min(1, max / Math.max(w, ht)), pot = function(n){ return Math.pow(2, Math.round(Math.log(n) / Math.LN2)); };
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      var bind = function(){ gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); };
      if (!two || k < 1 || !(window.ImageBitmap && im instanceof ImageBitmap)) {
        var c = document.createElement('canvas'); c.width = two ? Math.floor(w * k) : pot(w * k); c.height = two ? Math.floor(ht * k) : pot(ht * k); var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
        bind(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c); finish(); c.width = 0; return Promise.resolve();
      }
      var t = gl.createTexture(), was = tex[i], y = 0, step = 256; gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1 + Math.floor(Math.log(Math.max(w, ht)) / Math.LN2), gl.RGB8, w, ht);
      return new Promise(function(done, no){
        (function strip(){
          if (gl.isContextLost()) return no();
          var n = Math.min(step, ht - y); createImageBitmap(im, 0, y, w, n).then(function(b){
            gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, gl.RGB, gl.UNSIGNED_BYTE, b); if (b.close) b.close(); y += n;
            if (y < ht) return requestAnimationFrame(strip); finish(); tex[i] = t; bind(); gl.deleteTexture(was); if (im.close) im.close(); done();
          }).catch(no);
        })();
      });
    }
    function see(u, V){
      gl.useProgram(u.p); gl.uniform3f(u.eye, V.eye[0], V.eye[1], V.eye[2]); gl.uniform3f(u.fx, V.x[0], V.x[1], V.x[2]); gl.uniform3f(u.fy, V.y[0], V.y[1], V.y[2]); gl.uniform3f(u.fz, V.z[0], V.z[1], V.z[2]);
      gl.uniform2f(u.asp, V.tx, V.ty); gl.uniform2f(u.off, V.ox, V.oy); gl.uniform2f(u.res, cv.width, cv.height);
    }
    return {
      put: put,
      earth: function(V, sun, near, day, seen, px, flare, bare, time){
        gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.BLEND); see(E, V); gl.bindBuffer(gl.ARRAY_BUFFER, full); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.uniform3f(E.sun, sun[0], sun[1], sun[2]); gl.uniform1f(E.near, near); gl.uniform1f(E.day, day); gl.uniform1f(E.seen, seen); gl.uniform1f(E.px, px); gl.uniform1f(E.flare, flare); gl.uniform1f(E.bare, bare); gl.uniform1f(E.time, time);
        gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
      },
      lines: function(V){ see(L, V); gl.bindBuffer(gl.ARRAY_BUFFER, rib); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24); },
      line: function(first, n, count, at, wide, core, seen, old, H, G){
        gl.uniform1f(L.at, at); gl.uniform1f(L.wide, wide); gl.uniform1f(L.core, core); gl.uniform1f(L.seen, seen); gl.uniform1f(L.old, old); gl.uniform3f(L.hot, H[0], H[1], H[2]); gl.uniform3f(L.glow, G[0], G[1], G[2]);
        for (var i = 0; i < count && i < at; i++) gl.drawArrays(gl.TRIANGLE_STRIP, first + i * n, n);
      },
      dots: function(V){ gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); see(D, V); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); },
      dot: function(p, size, core, seen, H, G){ gl.uniform3f(D.at, p[0], p[1], p[2]); gl.uniform1f(D.size, size); gl.uniform1f(D.core, core); gl.uniform1f(D.seen, seen); gl.uniform3f(D.hot, H[0], H[1], H[2]); gl.uniform3f(D.glow, G[0], G[1], G[2]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    };
  }

  JJ.map = function(el, abroad){
    var still = matchMedia('(prefers-reduced-motion:reduce)'), legs = abroad.legs, last = legs.length, N = abroad.studied.length;
    /* The chapters: 0 the places studied, 1 the title, then one for every year. How long each lasts, in screens of scroll */
    var C = last + 2, LONG = [.6, 1.25].concat(legs.map(function(l, i){ return i < last - 1 ? .5 : .7; })), START = [0], long = 0, HAND = innerWidth < 700 && matchMedia('(pointer:coarse)').matches, MID = HAND ? .5 : .4;
    /* in the hand one swipe is one place: the stops lie .6 of a screen apart, a little more than a finger's way */
    if (HAND) LONG = [.3, .62].concat(legs.map(function(l, i){ return i < last - 1 ? .6 : .66; }));
    LONG.forEach(function(n, i){ long += n; START[i + 1] = long; });

    /* ── the words ── */
    var stage = h('div', 'map-stage'), cv = h('canvas', 'map-earth'), words = h('div', 'map-words'); cv.setAttribute('aria-hidden', 'true');
    el.classList.add('map'); el.style.setProperty('--long', long.toFixed(3));
    var studied = h('div', 'map-studied map-p', [h('h2', '', abroad.studiedTitle), h('ul', 'map-places', abroad.studied.map(function(s, i){
      var mark = s[3] && JJ.logoFor ? JJ.logoFor(s[3]) : null, li = h('li', 'map-place', [h('span', 'map-mark', mark || h('b', '', s[2].split(',')[0])), h('span', 'map-where', [h('strong', '', s[0]), ' ', s[1]]), h('span', 'map-what', s[2].replace(/^[^,]+/, function(n){ return n.replace(/ /g, '\u00a0'); }))]);
      li.style.setProperty('--i', i); return li;
    }))]);
    var intro = h('div', 'map-text map-p', [h('h2', '', abroad.title), h('p', 'map-lead', abroad.lead), h('p', 'map-body', abroad.body)]);
    var stops = h('ol', 'map-stops', legs.map(function(l){
      return h('li', 'map-p map-stop', [h('span', 'map-year', l.year), h('h3', 'map-slot', h('span', '', l.to)), h('div', 'map-slot map-co', h('span', '', [l.logo && JJ.logoFor ? JJ.logoFor(l.logo) : null, l.who ? h('span', l.logo ? 'unseen' : 'map-who', l.who) : null]))]);
    }));
    /* the year is one number whose digits roll: a wheel for every digit, with only the digits it needs on it */
    var roll = h('div', 'map-roll'), wheels = [0, 1, 2, 3].map(function(d){
      var on = [], at = legs.map(function(l){ var c = l.year.charAt(d); if (on[on.length - 1] !== c) on.push(c); return on.length; }), strip = h('span', '', on.map(function(c){ return h('b', '', c); })), w = h('i', '', strip);
      w.style.setProperty('--d', d); roll.appendChild(w); return { el: w, strip: strip, at: at };
    });
    roll.setAttribute('aria-hidden', 'true');
    [cv, h('div', 'map-shade'), words].forEach(function(n){ stage.appendChild(n); }); [studied, intro, stops, roll].forEach(function(n){ words.appendChild(n); }); el.appendChild(stage);
    var panels = [studied, intro].concat([].slice.call(stops.children));

    /* ── the rail: the studies by themselves, then one line of years that ends today ── */
    function button(t, i, name){ var b = h('button', 'map-go', h('span', '', t)); b.type = 'button'; if (name) b.setAttribute('aria-label', name); b.addEventListener('click', function(){ go(i); }); return b; }
    var fill = h('i', 'map-fill'), first = button(abroad.rail || abroad.studiedTitle, 0), years = h('div', 'map-years', [h('i', 'map-line'), fill].concat(legs.map(function(l, i){ return button(l.year, i + 2, l.year + ', ' + l.to); })));
    var rail = h('div', 'map-rail', [first, years]), items = [first].concat([].slice.call(years.querySelectorAll('button'))), place = legs.map(function(){ return 0; }); first.classList.add('map-past'); stage.appendChild(rail);
    function item(c){ return c === 0 ? 0 : c - 1; }      // the title has none of its own

    /* ── the places, and the lines between them: made once, kept on the chip ── */
    var by = {}; abroad.cities.forEach(function(c){ by[c.name] = c; });
    var home = by[abroad.from] || by[legs[last - 1].to], route = [home].concat(legs.map(function(l){ return by[l.to]; })).map(function(c){ return vec(c.lat, c.lon); });
    var stars = abroad.studied.map(function(s){ return vec(s[4][0], s[4][1]); }), K = 64, SEG = (K + 1) * 2;
    function arc(a, b, t, up){ var w = Math.acos(clamp(dot(a, b), -1, 1)), v = slerp(a, b, t), k = 1.0012 + w * up * 4 * t * (1 - t); return [v[0] * k, v[1] * k, v[2] * k]; }
    var rib = [];
    function strand(ps, up){ for (var i = 0; i < ps.length - 1; i++) for (var k = 0; k <= K; k++){ var t = k / K, p = arc(ps[i], ps[i + 1], t, up), q = arc(ps[i], ps[i + 1], t + .004, up), g = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.sqrt(dot(g, g)) || 1; [-1, 1].forEach(function(s){ rib.push(p[0], p[1], p[2], g[0] / l, g[1] / l, g[2] / l, s, i + t); }); } }
    strand(route, .16); strand(stars, .05); rib = new Float32Array(rib);

    /* ── where the camera rests in each chapter ── */
    var wide = false, poses = [], sunLow = [0, 0, 1], sunUp = [0, 0, 1];
    var VX = 0, VY = 1, VZ = 2, UP = 3, LEAN = 4, LOOK = 5, DAY = 6, OX = 7, OY = 8, AT = 9, PAST = 10, ROAD = 11, DAWN = 12, CH = 13;
    function plan(){
      wide = innerWidth >= 960 && innerHeight >= 560; poses = [];
      var tall = innerHeight > innerWidth, z = wide ? 1 : tall ? 1.32 : 1.1, side = wide || !tall;
      function pose(v, up, lean, look, day, ox, oy, at, past, road, dawn){ poses.push([v[0], v[1], v[2], Math.log(up), lean, look, day, side ? ox : 0, side ? oy : tall ? .32 : .2, at, past, road, dawn]); }
      if (side) pose(vec(46, -31), 2.14, 0, 0, .8, .43, -.02, 0, 1, 0, 0); else { pose(vec(45, -31), 3.9, 0, 0, .8, 0, 0, 0, 1, 0, 0); poses[0][OY] = .66; }
      pose(vec(50, 13), side ? 1.05 : 1.45, 24, 8, .7, .34, -.1, 0, 0, 1, 0);
      var looks = [[.40, 48, 16, .6], [.30, 50, 2, .55], [.36, 50, 22, .6], [.50, 46, 34, .7]];
      legs.forEach(function(l, i){ var end = i === last - 1, k = end ? [.44, 58, 78, 1] : looks[i % looks.length]; pose(route[i + 1], k[0] * z, k[1], k[2], k[3], end ? .22 : .30, end ? -.24 : -.06, i + 1, 0, 1, end ? 1 : 0); });
      /* the sun comes up where the camera looks in the end, just over the edge it sees there */
      var P = poses[C - 1], n = [P[0], P[1], P[2]]; view(n, Math.exp(P[UP]), P[LEAN], P[LOOK], 0, 0);
      var e = V.eye, D = Math.sqrt(dot(e, e)), u = [e[0] / D, e[1] / D, e[2] / D], q = dot(V.z, u), f = [V.z[0] - u[0] * q, V.z[1] - u[1] * q, V.z[2] - u[2] * q], l = Math.sqrt(dot(f, f)) || 1, tilt = Math.asin(1 / D);
      [[sunLow, -9], [sunUp, .30]].forEach(function(s){ var a = tilt + s[1] * R, side = .16; for (var i = 0; i < 3; i++) s[0][i] = -u[i] * Math.cos(a) + (f[i] / l * Math.cos(side) + V.x[i] * Math.sin(side)) * Math.sin(a); });
    }

    /* ── the camera's own clock. Every number runs through four soft steps one after the other: position, speed and even the push stay
       whole when the goal changes in mid-air, and a flight starts and lands gently however long it is ── */
    var W1 = 5, goal = new Float64Array(CH), s1 = new Float64Array(CH), s2 = new Float64Array(CH), s3 = new Float64Array(CH), s4 = new Float64Array(CH), rate = new Float64Array(CH), fast = 0;
    for (var ri = 0; ri < CH; ri++) rate[ri] = W1; rate[AT] = 4.3; rate[DAWN] = 1.9; rate[DAY] = 3; rate[PAST] = 6;
    function aim(c, part){
      var P = poses[c], i, was = goal[LOOK]; for (i = 0; i < CH; i++) goal[i] = P[i];
      goal[LOOK] = was + ((P[LOOK] - was) % 360 + 540) % 360 - 180 + (part - .5) * 9; goal[UP] -= (part - .5) * .07;      // within a chapter the scroll still leans the camera a little
      if (!begun) { goal[UP] += .28; goal[LOOK] -= 14; var v = slerp([P[0], P[1], P[2]], vec(20, -75), .35); goal[0] = v[0]; goal[1] = v[1]; goal[2] = v[2]; }
    }
    function snap(){ s1.set(goal); s2.set(goal); s3.set(goal); s4.set(goal); fast = 0; }
    function step(dt){
      var n = Math.max(1, Math.ceil(dt * 120)), x = dt / n, k, i, a;
      for (k = 0; k < n; k++) for (i = 0; i < CH; i++) { a = 1 - Math.exp(-rate[i] * x); s1[i] += (goal[i] - s1[i]) * a; s2[i] += (s1[i] - s2[i]) * a; s3[i] += (s2[i] - s3[i]) * a; s4[i] += (s3[i] - s4[i]) * a; }
      a = s3[0] - s4[0]; i = s3[1] - s4[1]; k = s3[2] - s4[2]; fast = W1 * Math.sqrt(a * a + i * i + k * k);
    }

    var V = { eye: [0, 0, 3], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, -1], tx: 1, ty: 1, ox: 0, oy: 0 }, STEEP = Math.tan(17.5 * R), W = 0, H = 0;
    function view(t, up, lean, look, ox, oy){
      var el = Math.sqrt(t[0] * t[0] + t[2] * t[2]) || 1, ex = t[2] / el, ez = -t[0] / el, nx = t[1] * ez, ny = t[2] * ex - t[0] * ez, nz = -t[1] * ex, l = lean * R, a = look * R, ca = Math.cos(a), sa = Math.sin(a);
      var ax = nx * ca + ex * sa, ay = ny * ca, az = nz * ca + ez * sa, cu = up * Math.cos(l), su = up * Math.sin(l), e = V.eye, x = V.x, y = V.y, z = V.z;
      e[0] = t[0] + t[0] * cu - ax * su; e[1] = t[1] + t[1] * cu - ay * su; e[2] = t[2] + t[2] * cu - az * su;
      z[0] = t[0] - e[0]; z[1] = t[1] - e[1]; z[2] = t[2] - e[2]; var k = Math.sqrt(z[0] * z[0] + z[1] * z[1] + z[2] * z[2]); z[0] /= k; z[1] /= k; z[2] /= k;
      x[0] = z[1] * az - z[2] * ay; x[1] = z[2] * ax - z[0] * az; x[2] = z[0] * ay - z[1] * ax; k = Math.sqrt(x[0] * x[0] + x[1] * x[1] + x[2] * x[2]) || 1; x[0] /= k; x[1] /= k; x[2] /= k;
      y[0] = x[1] * z[2] - x[2] * z[1]; y[1] = x[2] * z[0] - x[0] * z[2]; y[2] = x[0] * z[1] - x[1] * z[0];
      V.ty = STEEP * (W / H < .8 ? 1.12 : 1); V.tx = V.ty * W / H; V.ox = ox; V.oy = oy;
    }

    /* ── one picture. No element is touched here and nothing is made anew ── */
    var g = null, now = [0, 0, 1], sun = [0, 0, 1], head = [0, 0, 1], e = 1, seen = 0, close = 0, lit = 0, life = 0, pace = 1, ready = [0, 0];
    var HOT = [1, .82, .62], EMBER = [1, .43, .10], CORE = [1, .93, .84], PALE = [.80, .88, .95], PALE_G = [.34, .42, .48], STAR = [1, .97, .92], STAR_G = [.62, .56, .46], BEAD = [1, .74, .48], BEAD_G = [.5, .2, .05];
    function draw(){
      if (!g || !W) return;
      var k = Math.sqrt(s4[0] * s4[0] + s4[1] * s4[1] + s4[2] * s4[2]) || 1, hop = .85 * fast / (1 + .55 * fast), up = Math.exp(s4[UP]) * (1 + .012 * Math.sin(life * .23)) + hop, i, a;
      now[0] = s4[0] / k; now[1] = s4[1] / k; now[2] = s4[2] / k;
      view(now, up, s4[LEAN] * (1 - Math.min(.5, hop * .8)), s4[LOOK] + 2.4 * Math.sin(life * .17), s4[OX], s4[OY]);
      a = s4[DAWN]; for (i = 0; i < 3; i++) sun[i] = sunLow[i] + (sunUp[i] - sunLow[i]) * a; k = Math.sqrt(dot(sun, sun)); sun[0] /= k; sun[1] /= k; sun[2] /= k;
      k = Math.sqrt(dot(V.eye, V.eye)); i = Math.acos(clamp(-dot(V.eye, sun) / k, -1, 1)) - Math.asin(1 / k);      // how far the sun is clear of the edge: its glare comes only with it
      g.earth(V, sun, close, s4[DAY], seen, clamp(1.6 - up * 1.8, 0, 1.3), a * a, ease((i + .016) / .022), life);
      var past = s4[PAST] * seen, road = s4[ROAD] * seen, at = clamp(s4[AT], 0, last), big = (wide ? 1.2 : 1) * e, small = clamp(1.25 - up * .3, .6, 1);
      g.lines(V);
      if (past > .01) g.line(last * SEG, SEG, N - 1, clamp(lit - .6, 0, N - 1), 7 * big, .55 * big, past * .62, 1, PALE, PALE_G);
      if (road > .01) g.line(0, SEG, last, at, 15 * big, 1.05 * big, road, .5, HOT, EMBER);
      g.dots(V);
      if (past > .01) for (i = 0; i < N; i++) { a = ease(lit - i); if (a > 0) g.dot(stars[i], (13 + 26 * a * (1 - ease((lit - i - 1) * .8)) + 5) * big, 2.7 * big, past * a * (1 + .12 * Math.sin(life * 1.3 + i * 2)), STAR, STAR_G); }
      if (road > .01) {
        for (i = 0; i <= last; i++) { a = i === 0 ? ease(at * 3) : ease((at - i) * 2.5); if (a > 0) g.dot(route[i], 12 * big, 2.1 * big, road * a * .9, BEAD, BEAD_G); }
        i = Math.min(last - 1, Math.floor(at)); a = at - i; along(route[i], route[i + 1], a);
        g.dot(head, (58 + 5 * Math.sin(life * .9)) * big * small, 5.2 * big * small, road, CORE, EMBER);
      }
    }
    function along(a, b, t){
      var c = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1), w = Math.acos(c), s = Math.sin(w) || 1, p = w < 1e-5 ? 1 - t : Math.sin((1 - t) * w) / s, q = w < 1e-5 ? t : Math.sin(t * w) / s, k = 1.0012 + w * .16 * 4 * t * (1 - t);
      head[0] = (a[0] * p + b[0] * q) * k; head[1] = (a[1] * p + b[1] * q) * k; head[2] = (a[2] * p + b[2] * q) * k;
    }

    /* ── which chapter: the scroll says, and the page follows ── */
    var dead = false, near = false, begun = false, seenNow = false, top = 0, chapter = 0, part = 0, sent = -1, sentAt = 0, shown = -1, saidAt = -1e4, later = 0, frame = 0, before = 0, stir = 0, idle = 0;
    var stops = [], STAY = 1500, met = 0, told = false, wait = 0;      // the title: since when it has been there, whether it has had its time
    function read(){
      if (dead || !H) return;
      var s = (scrollY - top) / H, c = 0, was = seenNow; seenNow = s > -1 && s < long + 1; if (s < -.95) stops.forEach(function(o){ clearTimeout(o.t); o.t = 0; o.e.classList.add('hold'); }); if (!seenNow) return;
      stops.forEach(function(o){ if (!o.t && Math.abs(s - o.s) < .012) o.t = setTimeout(function(){ if (Math.abs((scrollY - top) / H - o.s) < .02) o.e.classList.remove('hold'); else o.t = 0; }, 220); });
      while (c < C - 1 && s >= START[c + 1]) c++;
      var p = clamp((s - START[c]) / LONG[c], 0, 1), start = begun; begun = begun || s > -.5;
      if (sent >= 0) { if (c === sent || performance.now() - sentAt > 1800) sent = -1; else { c = sent; p = .4; } }      // on the way after a tap: straight there
      if (c === 0 && sent < 0) { told = false; met = 0; }
      else if (sent >= 0) told = true;
      else if (!told) {
        var t = performance.now(); if (!met) met = t;
        if (c > 1 && t - met < STAY && s < long + .1) { c = p = 1; clearTimeout(wait); wait = setTimeout(read, STAY + 20 - t + met); } else if (c > 1) told = true;
      }
      if (c !== chapter || p !== part || start !== begun || !was) { chapter = c; part = p; aim(c, p); stir = idle = 0; if (!was) snap(); mark(); say(); }
      wake();
    }
    function mark(){
      var on = !begun || chapter === 1 ? -1 : item(chapter); if (mark.on === on) return; mark.on = on;
      items.forEach(function(b, i){ if (i === on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); b.classList.toggle('past', i > 0 && i < on); });
      fill.style.transform = 'scaleX(' + (on > 0 ? place[on - 1] : 0) + ')';
    }
    /* The words change at once, but no more than three times a second: a quick flick rolls the year on instead of flashing every stop */
    function say(quick){
      clearTimeout(later); var c = begun ? chapter : -1, t = performance.now(); if (c === shown) return;
      if (!quick && t - saidAt < 320) { later = setTimeout(say, 330 - (t - saidAt)); return; }
      var was = shown; shown = c; saidAt = t;
      panels.forEach(function(n, i){ n.classList.toggle('on', i === c); n.classList.toggle('was', i === was); n.classList.toggle('gone', i < c); });
      wheels.forEach(function(w){ var i = clamp(c - 2, 0, last - 1); w.strip.style.transform = 'translate3d(0,' + (c < 2 ? 0 : -1.2 * w.at[i]) + 'em,0)'; if (c >= 2) w.el.style.transform = 'translate3d(' + spot(i, wheels.indexOf(w)) + 'px,0,0)'; });
      roll.classList.toggle('in', c >= 2 && was < 2);
    }
    function go(c){
      if (dead) return; c = clamp(c, 0, C - 1); sent = c; sentAt = performance.now(); begun = true;
      scrollTo({ top: rest(c), behavior: 'smooth' }); read(); if (rail.contains(document.activeElement) && c !== 1) items[item(c)].focus({ preventScroll: true });
    }
    function rest(c){ return Math.round(top + H * (c ? START[c] + LONG[c] * MID : .02)); }

    /* ── frames: every one while something flies, every second one at rest, none when nobody is there ── */
    var level = 0, slow = 16, count = 0, kept = 0, fixed = false, skip = false, SCALE = [1, .82, .66, .52];
    function wake(){ if (!frame && !dead && g && seenNow && near) { before = 0; frame = requestAnimationFrame(tick); } }
    function tick(t){
      frame = 0; if (dead || !g || !seenNow || !near) return;
      var raw = before ? (t - before) / 1000 : .016, flying = stir < 2.6; before = t;
      if (flying && raw < .25) pacing(raw * 1000);
      var dt = Math.min(raw, .1); idle += dt; stir += dt; pace += ((idle < 45 ? 1 : 0) - pace) * Math.min(1, dt * .6); life += dt * pace;
      if (ready[0] && seen < 1) seen = Math.min(1, seen + dt * 1.4); if (ready[1] && close < 1) close = Math.min(1, close + dt * 1.6);
      if (begun && ready[0] && chapter === 0 || lit > 0) lit = Math.min(N + 3, lit + dt * 2.6);
      if (stir < 7) step(dt);
      skip = !skip; if (flying || seen < 1 || close < 1 || lit < N + 3 && chapter === 0 || stir < 7 || skip) draw();
      if (pace > .01 || stir < 7 || seen < 1) frame = requestAnimationFrame(tick);
    }
    /* too slow for this chip: fewer points. If that does not help it was not the chip (a phone saving its battery), and they come back */
    function pacing(ms){
      slow += (ms - slow) * .12; if (fixed || ++count < 24) return;
      if (kept && slow > kept * .92) { level--; fixed = true; kept = 0; sharpness(); return; }
      kept = 0; if (slow > 21 && level < SCALE.length - 1) { kept = slow; level++; count = 0; sharpness(); }
    }
    function sharpness(){
      e = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt((wide ? 3e6 : 1.25e6) / (W * H))) * SCALE[level]; var w = Math.round(W * e), ht = Math.round(H * e); if (cv.width !== w || cv.height !== ht) { cv.width = w; cv.height = ht; }
    }

    /* ── the only place that measures the page ── */
    var em = null;
    function spot(i, d){ var x = 0; for (var k = 0; k < d; k++) x += em ? em[legs[i].year.charAt(k)] : 0; return (x || 0).toFixed(2); }
    function digits(again){
      if (!again) roll.style.removeProperty('--fit');
      var box = h('b', ''), out = {}; box.style.cssText = 'position:absolute;visibility:hidden'; roll.appendChild(box);
      '0123456789'.split('').forEach(function(c){ box.textContent = c; out[c] = box.getBoundingClientRect().width; }); box.remove(); em = out;
      var full = Math.max.apply(null, legs.map(function(l, i){ return +spot(i, 4); })), have = intro.clientWidth;      // a phone may enlarge the text: the year never leaves the margins
      if (!wide && !again && full > have) { roll.style.setProperty('--fit', (have / full).toFixed(4)); digits(true); }
    }
    function size(){
      if (dead) return; var w = stage.clientWidth, ht = stage.clientHeight; if (!w || !ht) return;
      var moved = H && (w !== W || ht !== H), held = (scrollY - top) / (H || 1), inside = moved && held > .02 && held < long; W = w; H = ht;
      top = el.getBoundingClientRect().top + scrollY; plan(); digits(); sharpness();
      if (inside) scrollTo({ top: top + held * H, behavior: 'instant' });      // a turned phone stays in its chapter
      /* the years stand as far apart as they were, as long as a finger has room between them */
      var room = years.clientWidth - items[last].offsetWidth - (parseFloat(getComputedStyle(items[last]).marginLeft) || 0), from = +legs[0].year, all = +legs[last - 1].year - from || 1, true_ = legs.map(function(l){ return (+l.year - from) / all; }), k = 1, least = wide ? 84 : 47;
      for (; k > 0; k -= .05) { for (var i = 1, ok = true; i < last; i++) if ((k * (true_[i] - true_[i - 1]) + (1 - k) / (last - 1)) * room < least) ok = false; if (ok) break; }
      k = Math.max(0, k); place = legs.map(function(l, i){ return last < 2 ? 0 : k * true_[i] + (1 - k) * i / (last - 1); });
      items.slice(1).forEach(function(b, i){ b.style.transform = 'translate3d(' + (place[i] * room).toFixed(1) + 'px,0,0)'; }); years.style.setProperty('--room', room + 'px');
      mark.on = -2; aim(chapter, part); if (moved || !seenNow) snap(); mark(); var c = shown; if (c >= 2) { shown = -1; panels[c] && say(true); } read(); if (g && near) draw();
    }

    /* ── the pictures, well before the section comes ── */
    var asked = false, eye, body;
    function pic(name, most){
      var src = JJ.img[name].src, old = function(){ var im = new Image(); im.decoding = 'async'; im.src = src; return im.decode ? im.decode().then(function(){ return im; }) : new Promise(function(a, b){ im.onload = function(){ a(im); }; im.onerror = b; }); };
      if (!window.createImageBitmap || !window.fetch || /^data:/.test(src) && !window.JJ_PREVIEW) return old();
      return fetch(src).then(function(r){ if (!r.ok) throw 0; return r.blob(); }).then(function(b){ var o = { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }; if (most) { o.resizeWidth = most; o.resizeHeight = Math.round(most / JJ.img[name].ar); o.resizeQuality = 'high'; } return createImageBitmap(b, o); }).catch(old);
    }
    function load(){
      if (asked) return; asked = true;
      try { g = globe(cv, rib); } catch (x) { g = null; }
      if (!g || !JJ.img || !JJ.img.earth) { plain(); return; }
      var mine = g, get = function(n, i, most){ return pic(n, most).then(function(im){ if (dead || g !== mine) throw 0; return mine.put(i, im); }).then(function(){ ready[i] = 1; stir = Math.min(stir, 6); wake(); }); };
      get('earth', 0).then(function(){ return get('europe', 1, innerWidth < 700 ? 2048 : 0); }).catch(function(){ if (!ready[0] && g === mine) plain(); });
    }
    function lost(x){ x.preventDefault(); g = null; ready[0] = ready[1] = 0; seen = close = 0; }
    function back(){ asked = false; load(); wake(); }
    function plain(){ g = null; dead = true; cancelAnimationFrame(frame); el.classList.add('plain'); }

    function own(){ sent = -1; }      // a hand on the page takes over from a tap
    function keys(x){ if ((x.key !== 'ArrowLeft' && x.key !== 'ArrowRight') || x.altKey || x.ctrlKey || x.metaKey || x.shiftKey || x.defaultPrevented || dead || !near || !H) { if (x.key !== 'ArrowLeft' && x.key !== 'ArrowRight') own(); return; }
      var s = (scrollY - top) / H; if (s < -.3 || s > long + .3 || /INPUT|TEXTAREA|SELECT/.test(x.target.tagName || '') || document.querySelector('dialog[open]')) return; x.preventDefault(); go(chapter + (x.key === 'ArrowRight' ? 1 : -1)); }
    var ears = [[window, 'scroll', read], [window, 'wheel', own], [window, 'touchstart', own], [document, 'keydown', keys], [window, 'textsize', function(){ if (!dead) size(); }]];
    if (still.matches || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) plain();
    else {
      /* a flick of the finger stops at the first place and at the title, on a phone at every place. Each holds once and lets go, so that a small swipe is never pulled back */
      stops = START.slice(0, HAND ? C : 2).map(function(s, i){ return i ? s + LONG[i] * MID : 0; }).map(function(s){ var e = h('i', 'map-rest hold'); e.style.top = (s / (long + 1) * 100).toFixed(3) + '%'; el.appendChild(e); return { e: e, s: s, t: 0 }; });
      document.documentElement.classList.add('stops');
      size();
      eye = new IntersectionObserver(function(x){ near = x[x.length - 1].isIntersecting; if (near) { load(); size(); wake(); } }, { rootMargin: '200% 0px' }); eye.observe(el);
      ears.forEach(function(x){ x[0].addEventListener(x[1], x[2], { passive: x[1] !== 'keydown' }); });
      cv.addEventListener('webglcontextlost', lost); cv.addEventListener('webglcontextrestored', back);
      /* a sideways swipe: the next chapter, or the one before */
      var x0 = null, y0 = 0; stage.addEventListener('touchstart', function(x){ x0 = x.touches.length === 1 ? x.touches[0].clientX : null; y0 = x.touches[0].clientY; }, { passive: true });
      stage.addEventListener('touchend', function(x){ if (x0 == null) return; var t = x.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null; if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.6) go(chapter + (dx < 0 ? 1 : -1)); }, { passive: true });
      body = new ResizeObserver(function(){ if (stage.clientWidth !== W || stage.clientHeight !== H) size(); else { top = el.getBoundingClientRect().top + scrollY; read(); } }); body.observe(stage); body.observe(document.body);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    }
    /* For the tests: at() says how things stand, at(i) puts the page and the camera at rest in chapter i */
    JJ.map.at = function(c){
      if (c != null && !dead) { sent = -1; begun = told = true; scrollTo({ top: rest(c), behavior: 'instant' }); read(); aim(chapter, part); snap(); stir = 9; lit = N + 3; say(true); draw(); }
      return { chapter: chapter, target: sent < 0 ? chapter : sent, moving: stir < 2.6, ready: ready, on: shown, keys: ['studies', 'title'].concat(legs.map(function(l){ return l.year; })), long: long, rests: START.slice(0, C).map(function(s, i){ return i ? s + LONG[i] * MID : 0; }), level: level,
        cam: [s4[0], s4[1], s4[2], Math.exp(s4[UP]), s4[LOOK], s4[AT], fast] };
    };
    return { destroy: function(){ dead = true; cancelAnimationFrame(frame); clearTimeout(later); clearTimeout(wait); document.documentElement.classList.remove('stops'); if (eye) eye.disconnect(); if (body) body.disconnect(); ears.forEach(function(x){ x[0].removeEventListener(x[1], x[2]); }); } };
  };
})();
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
/* The CV as one white sheet, the twin of the PDF. Every word comes from content/cv.json, in its order. Styles: css/cv.css.
   JJ.cv(el, data, {go}) */
(function(){
  var JJ = window.JJ = window.JJ || {};

  /* h('p', 'class', text | node | [text, node …]). A word with a hyphen is never broken at the hyphen, an "&" never ends a line. */
  function text(n, t){
    t = t.replace(/ & /g, ' &\u00a0').replace(/(\w)'/g, '$1\u2019');
    t.split(/([^\s\/]*[^\s\/]-[^\s\/]+)/).forEach(function(part, i){
      if (!part) return;
      if (i % 2) { var s = document.createElement('span'); s.className = 'cv-word'; s.textContent = part; n.appendChild(s); }
      else n.appendChild(document.createTextNode(part));
    });
  }
  function h(tag, cls, kids){
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    [].concat(kids == null ? [] : kids).forEach(function(k){
      if (k == null) return;
      if (typeof k === 'object') n.appendChild(k); else text(n, k);
    });
    return n;
  }
  /* Safari drops the list role from lists without markers, so it is said out loud. */
  function list(cls, items){ var n = h('ul', cls, items); n.setAttribute('role', 'list'); return n; }
  function lines(parts, cls){
    var out = [];
    parts.forEach(function(p, i){ if (i) out.push(' '); out.push(h('span', cls || 'cv-line', p.trim())); });
    return out;
  }
  function micro(t){ return t && h('h3', 'cv-micro', t); }

  /* ---------- the document ---------- */

  /* A rule, the heading with its last word in grey, the content. */
  function section(id, title, kids){
    var cut = title.lastIndexOf(' ') + 1;
    var t = h('h2', '', [title.slice(0, cut), h('span', cut ? 'cv-soft' : '', title.slice(cut))]), s = h('section', 'cv-sec cv-' + id, [t].concat(kids));
    t.id = 'cv-' + id; s.setAttribute('aria-labelledby', t.id);
    return s;
  }

  function head(cv){
    var h1 = h('h1', '', [h('span', 'cv-name', cv.name), ' '].concat(lines(cv.title)));
    h1.tabIndex = -1;
    var pic = h('img', 'cv-face');
    pic.alt = cv.name; pic.width = 271; pic.height = 319; pic.decoding = 'async';
    return h('header', 'cv-head', [
      h1, pic,
      h('div', 'cv-under', cv.under.map(function(t){ return h('p', '', lines(t.match(/&?[^,&]+,?/g), 'cv-part')); })),
      h('div', 'cv-avail', cv.availability.map(function(t){ return h('p', '', t); })),
      list('cv-contact', cv.contact.map(function(c){
        var v = h(c[2] ? 'a' : 'span', 'cv-val', c[1]);
        if (c[2]) v.href = c[2];
        if (/^https/.test(c[2])) { v.target = '_blank'; v.rel = 'noopener'; }
        return h('li', '', [h('span', 'cv-micro', c[0]), ' ', v]);
      }))
    ]);
  }

  function role(r){
    var kids = [h('h3', '', lines(r.titles)), h('p', 'cv-muted', r.company)];
    if (r.stat) kids.push(h('div', 'cv-stat', [h('p', 'cv-fig', r.stat[0]), h('p', '', r.stat[1])]));
    if (r.bullets) kids.push(list('cv-points', r.bullets.map(function(b){ return h('li', '', b); })));
    return h('li', 'cv-role', [h('p', 'cv-dates', r.dates), h('div', '', kids)]);
  }

  /* A qualification: short key, what it is, where it was. "University, Country" takes two lines where it stands on the right; a name breaks at its comma first. */
  function qual(e){
    var name = lines(e[1].match(/[^,]+,?/g), 'cv-part'), at = e[2].split(', '), meta = [at[0]];
    if (at[1]) meta.push(h('span', 'cv-comma', ', '), h('span', 'cv-land', at.slice(1).join(', ')));
    return h('li', 'cv-qual', [h('span', 'cv-key', e[0]), ' ', h('span', 'cv-what', name.length > 1 ? name : e[1]), ' ', h('span', 'cv-meta', meta)]);
  }

  function page(cv){
    var ed = cv.education, to = cv.tools;
    return h('article', 'cv-doc', [
      head(cv),
      section('summary', cv.summary.title, [h('p', 'cv-lead', cv.summary.lead), h('p', 'cv-body', cv.summary.body)]),
      section('projects', cv.projects.title, list('cv-two cv-boxes', cv.projects.items.map(function(p){
        return h('li', '', [h('h3', '', [h('span', 'cv-micro', p[0]), ' ', h('span', 'cv-line', p[1])]), h('p', '', p[2])]);
      }))),
      section('expertise', cv.expertise.title, list('cv-two cv-areas', cv.expertise.items.map(function(t, i){
        var n = h('span', 'cv-key', (i < 9 ? '0' : '') + (i + 1));
        n.setAttribute('aria-hidden', 'true');
        return h('li', '', [n, h('span', '', t)]);
      }))),
      section('experience', cv.experience.title, list('', cv.experience.roles.map(role))),
      section('education', ed.title, h('div', 'cv-two cv-halves', [
        h('div', '', [micro(ed.schoolsTitle), list('cv-quals', ed.schools.map(qual))]),
        h('div', '', [micro(ed.execTitle), list('cv-quals', ed.exec.map(qual))])
      ])),
      section('boards', cv.boards.title, list('', cv.boards.roles.map(role))),
      section('tools', to.title, h('div', 'cv-two cv-halves', [
        h('div', '', to.blocks.map(function(b){ return h('div', 'cv-tool', [micro(b[0]), h('p', '', b[1])]); })),
        h('div', '', [micro(to.languagesTitle), list('cv-langs', to.languages.map(function(l){ return h('li', '', [h('strong', '', l[0]), ' ', h('span', 'cv-muted', l[1])]); }))])
      ]))
    ]);
  }

  /* ---------- the toolbar: back, the name once the title is gone, the link, the PDF ---------- */

  var BACK = 'M19 12H5M11 6l-6 6 6 6', DOWN = 'M12 5v14M6 13l6 6 6-6', DONE = 'M5 12.5l4.5 4.5L19 7.5',
      SHARE = 'M12 14.5V3.5M8 7l4-3.8L16 7M8 10.5H7A1.5 1.5 0 0 0 5.5 12v7A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5h-1',
      CHAIN = 'M10 13.2a4.6 4.6 0 0 0 6.9.5l2.8-2.8a4.6 4.6 0 0 0-6.5-6.5l-1.6 1.5M14 10.8a4.6 4.6 0 0 0-6.9-.5l-2.8 2.8a4.6 4.6 0 0 0 6.5 6.5l1.6-1.5';

  function tool(cls, label, kids){
    var b = h('button', 'cv-act ' + cls, kids);
    b.type = 'button'; b.setAttribute('aria-label', label);
    return b;
  }

  function pdfButton(cv, data, say){
    var a = JJ.goBtn('PDF', {href: '#cv', 'aria-label': 'Download CV (PDF)'}, '.cv-pdf', DOWN);
    var url = null, file = null, asking = null;
    /* Safari on iPhone saves a blob link with a name. The browsers inside other apps, and a page opened from the
       home screen, show it with no way back or do nothing: there the phone's own sheet takes the file. */
    var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    var weak = ios && (navigator.standalone || !/Version\/.*Safari\//.test(navigator.userAgent)) && !!navigator.canShare;
    a.setAttribute('download', cv.pdfName);

    function get(){
      return asking || (asking = data.url(cv.pdf).then(function(u){
        url = a.href = u;
        if (!weak) return;
        return fetch(u).then(function(r){ return r.blob(); }).then(function(b){
          var f = new File([b], cv.pdfName, {type: 'application/pdf'});
          if (navigator.canShare({files: [f]})) file = f;
        }).catch(function(){});
      }).catch(function(e){ asking = null; throw e; }));
    }
    a.addEventListener('click', function(e){
      if (file) {
        e.preventDefault();
        navigator.share({files: [file]}).catch(function(err){ if (err.name !== 'AbortError') { file = null; a.click(); } });
      } else if (!url) {
        e.preventDefault();
        get().then(function(){ a.click(); }, function(){ say.text('No connection. Try again.'); });
      }
    });
    get().catch(function(){});
    return a;
  }

  function shareButton(cv, data, say){
    var link = location.origin + location.pathname + data.site.share;
    var sheet = !!navigator.share && matchMedia('(pointer:coarse)').matches;
    var label = sheet ? 'Share link' : 'Copy share link', timer;
    var b = tool('cv-share', label, [JJ.icon(sheet ? SHARE : CHAIN), JJ.icon(DONE)]);
    if (!sheet) b.title = label;

    function copied(){
      say.text('Link copied'); b.classList.add('done');
      clearTimeout(timer); timer = setTimeout(function(){ b.classList.remove('done'); }, 2400);
    }
    function refused(){ say.link(link); }
    function byHand(){
      var t = h('textarea', 'unseen'), ok = false;
      t.value = link; t.readOnly = true; document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (_) {}
      t.remove(); b.focus({preventScroll: true});
      if (ok) copied(); else refused();
    }
    function copy(){
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(copied, byHand);
      else byHand();
    }
    b.addEventListener('click', function(){
      if (!sheet) return copy();
      navigator.share({title: cv.name, url: link}).catch(function(e){ if (e.name !== 'AbortError') copy(); });
    });
    return b;
  }

  /* One small answer beside the toolbar: "Link copied", or the link itself when the browser will not copy. */
  function answer(){
    var live = h('p', 'cv-say'), field = h('input', 'cv-link'), timer;
    live.setAttribute('role', 'status');
    field.type = 'text'; field.readOnly = true; field.hidden = true; field.setAttribute('aria-label', 'Share link');
    field.addEventListener('focus', function(){ field.select(); });
    field.addEventListener('blur', function(){ field.hidden = true; });
    field.addEventListener('keydown', function(e){ if (e.key === 'Escape') { e.stopPropagation(); field.blur(); } });
    return {
      live: live, field: field,
      text: function(t){
        clearTimeout(timer); field.hidden = true; live.textContent = t; live.classList.add('on');
        timer = setTimeout(function(){ live.classList.remove('on'); timer = setTimeout(function(){ live.textContent = ''; }, 400); }, 2400);
      },
      link: function(l){ field.value = l; field.hidden = false; field.focus(); field.setSelectionRange(0, l.length); }
    };
  }

  JJ.cv = function(el, data, opt){
    var cv = data.cv, say = answer(), back = tool('cv-back', 'Back', [JJ.icon(BACK), h('span', '', 'Back')]);
    var mark = h('span', 'cv-mark', cv.name), doc = page(cv);
    var leave = function(){ opt.go('profile'); };
    mark.setAttribute('aria-hidden', 'true');
    back.addEventListener('click', leave);
    var bar = h('div', 'cv-bar', [back, mark, data.site.share ? shareButton(cv, data, say) : null, pdfButton(cv, data, say), say.live, say.field]);
    el.textContent = '';
    el.appendChild(h('div', 'cv', [bar, doc]));

    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && !e.defaultPrevented && !el.hidden && !document.querySelector('dialog[open]')) leave();
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function(e){
      e = e[e.length - 1]; bar.classList.toggle('past', !e.isIntersecting && e.boundingClientRect.height > 0 && e.boundingClientRect.top < 200);
    }, {rootMargin: '-84px 0px 0px'}).observe(doc.querySelector('h1'));

    var face = doc.querySelector('.cv-face');
    data.url(cv.portrait).then(function(u){ face.src = u; }, function(){ face.hidden = true; });
  };
})();
/* Start: the sea, the lock or the remembered visit, then the page. Two places: the profile and #cv. */
(function () {
  var JJ = window.JJ = window.JJ || {};
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement, data = null, sea = null, day = null, opener = null, homeY = 0, cvDone = false;
  var still = matchMedia('(prefers-reduced-motion:reduce)');

  JJ.MIST = { horizon: .6, sun: .34, sunX: .5, mist: 1, night: 0 };

  /* The drawn horizon goes on from the one in the photo. */
  function horizon() {
    var ph = document.querySelector('.h-photo'), st = $('stage');
    if (!ph) return .58;
    var a = ph.getBoundingClientRect(), b = st.getBoundingClientRect();
    return (a.top + a.height * JJ.PHOTO_HORIZON - b.top) / b.height;
  }

  function go(where) {
    if (where === 'cv') { location.hash = 'cv'; }
    else if (history.state && history.state.fromHome) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); show(); }
  }
  function show() {
    var cv = location.hash === '#cv';
    if (cv === show.at) return; show.at = cv; if (cv && show.ran) { homeY = scrollY; opener = document.activeElement; }      /* hashchange and popstate both call */
    if (cv && !cvDone) { cvDone = true; JJ.cv($('cv'), data, { go: go }); }
    if (cv && !(history.state && history.state.fromHome) && show.ran) history.replaceState({ fromHome: 1 }, '');
    show.ran = true;
    var swap = function () {
      var d = document.querySelector('dialog[open]'); if (d) d.close(); $('home').hidden = cv; $('cv').hidden = !cv;
      if (day) day.pause(cv);
      if (!cv && sea) sea.resize();
      if (!cv && day) day.place();
      scrollTo(0, cv ? 0 : homeY); document.title = data.site.name + (cv ? ', CV' : '');
      setTimeout(function () { var t = cv ? $('cv').querySelector('h1') : opener; if (t && t !== document.body) t.focus({ preventScroll: true }); });
    };
    if (document.startViewTransition && !still.matches && data && show.swapped) document.startViewTransition(swap).ready.catch(function () {}); else swap();
    show.swapped = true;
  }

  /* Behind the lock the page is made before anything starts to move, so the way in has no hitch. */
  function make(d) { if (!data) { data = d; JJ.profile({ hero: $('hero'), rest: $('rest') }, d, { go: go }); } }
  function open(d, quiet) {
    if (/^#k=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    make(d);
    root.dataset.open = quiet ? 'still' : 'rise';
    $('lock').inert = true;
    day = JJ.day({ hero: $('hero'), sea: sea, horizon: horizon });
    setTimeout(function () { $('lock').remove(); }, quiet ? 0 : 1400);
    addEventListener('hashchange', show); addEventListener('popstate', show);
    show(); day.open(quiet ? 2200 : 3600);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { day.place(); });
  }

  function start() {
    addEventListener('hashchange', function () { if (/^#k=./.test(location.hash)) location.reload(); });
    history.scrollRestoration = 'manual';
    if (JJ.sea) try { sea = JJ.sea.mount($('sea')); sea.set(JJ.MIST, 0); } catch (e) { sea = null; }
    var tick = 0, stage = $('stage'), sw = 0, sh = 0;
    addEventListener('resize', function () {
      cancelAnimationFrame(tick);
      tick = requestAnimationFrame(function () { /* a phone's bar folds away while the page moves: the stage has not changed, so nothing to do */
        var a = stage.clientWidth, b = stage.clientHeight; if (a === sw && b === sh) return; if (a) { sw = a; sh = b; }
        if (sea) sea.resize(); if (day) day.place(); });
    });
    if (sea && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { sea.pause(!e[0].isIntersecting); if (day && location.hash !== '#cv') day.pause(!e[0].isIntersecting); }).observe($('stage'));

    if (window.JJ_PREVIEW && location.hash !== '#lock') return JJ.vault.saved().then(function (d) { open(d, true); });
    var m = /^#k=(.+)$/.exec(location.hash) || /[?&]k=([^&]+)/.exec(location.search), key = '';
    if (m) try { key = decodeURIComponent(m[1]); } catch (e) { key = m[1]; }
    if (m) {
      var clean = function () { history.replaceState(history.state, '', location.pathname + (location.hash === '#cv' ? '#cv' : '')); };
      return JJ.vault.open(key, true).then(function (d) { open(d); d.kept.then(function (kept) { if (kept) clean(); });      /* a browser that keeps nothing needs the key again on a reload */
        if (JJ.lock.notify) JJ.lock.notify(d.site, 'Shared link'); }, function (e) { if (e.message === 'code') clean(); ask(); });
    }
    JJ.vault.saved().then(function (d) { d ? open(d, true) : ask(); }, ask);
  }
  function ask() { root.dataset.open = 'no'; JJ.lock.show($('lock'), { sea: sea, onReady: make, onOpen: function (d) { open(d); } }); }
  start();
})();
