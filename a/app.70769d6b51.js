(function(){var JJ=window.JJ=window.JJ||{},i=JJ.img={"coin":{"src":"a/coin.d424f3ff35.webp","ar":3.5769},"coins-after":{"src":"a/coins-after.2c1707814d.webp","ar":0.7143},"coins-sun":{"src":"a/coins-sun.5b02e7bc67.webp","ar":0.7143},"coins":{"src":"a/coins.bbddf71f3b.webp","ar":0.7143},"eagle-body":{"src":"a/eagle-body.08d51a508a.webp","ar":0.6452},"eagle-wing":{"src":"a/eagle-wing.d0604ce579.webp","ar":2.4},"earth":{"src":"a/earth.239480d976.webp","ar":2},"essex":{"src":"a/essex.c40ec34647.webp","ar":1.925},"europe":{"src":"a/europe.abeb51ce26.webp","ar":1.1429},"flight":{"src":"a/flight.56fa5912e6.webp","ar":0.717},"fortum-colour":{"src":"a/fortum-colour.a505768302.webp","ar":4.2348},"fortum":{"src":"a/fortum.c50c886669.webp","ar":4.2417},"harvard":{"src":"a/harvard.845f7a089d.webp","ar":3.425},"imd":{"src":"a/imd.30f55353b7.webp","ar":2.725},"lake-sun":{"src":"a/lake-sun.c905542bc0.webp","ar":0.7143},"lake":{"src":"a/lake.d4dc5b380e.webp","ar":0.7143},"line-lake":{"src":"a/line-lake.a8c990d1c9.webp","ar":0.8202},"line-lights":{"src":"a/line-lights.43e553a6a8.webp","ar":1.28},"neste-colour":{"src":"a/neste-colour.42b345813e.webp","ar":5.9437},"neste":{"src":"a/neste.73a2a894f4.webp","ar":5.9417},"nokia-colour":{"src":"a/nokia-colour.386611d40a.webp","ar":5.9242},"nokia":{"src":"a/nokia.bebfc601d3.webp","ar":5.925},"posiva":{"src":"a/posiva.554dd60580.webp","ar":2.3333},"shore-far-sun":{"src":"a/shore-far-sun.77ef83ff94.webp","ar":0.7166},"shore-far":{"src":"a/shore-far.3cc79d181f.webp","ar":0.7166},"shore-mid-sun":{"src":"a/shore-mid-sun.570a6223c2.webp","ar":0.7166},"shore-mid":{"src":"a/shore-mid.8fe91be3d1.webp","ar":0.7166},"shore-near-sun":{"src":"a/shore-near-sun.fa2787f58c.webp","ar":0.7166},"shore-near":{"src":"a/shore-near.6e460c5006.webp","ar":0.7166},"siemens-colour":{"src":"a/siemens-colour.b5a4a9b351.webp","ar":6.25},"siemens":{"src":"a/siemens.51fdd75ee8.webp","ar":6.25},"tvo-colour":{"src":"a/tvo-colour.5acc07a957.webp","ar":2.0198},"tvo":{"src":"a/tvo.88ef1ab388.webp","ar":2.0167},"uhelsinki":{"src":"a/uhelsinki.6ef7ef45ca.webp","ar":1.0417},"valencia":{"src":"a/valencia.59494906ef.webp","ar":1},"wing-shadow":{"src":"a/wing-shadow.ae5506cf55.webp","ar":1},"wing":{"src":"a/wing.e2d0940855.webp","ar":1},"winwind-colour":{"src":"a/winwind-colour.f16d25b5e4.webp","ar":3.0703},"winwind":{"src":"a/winwind.145e857b4a.webp","ar":3.0667}};for(var k in i)i[k].src=new URL(i[k].src,document.baseURI).href;JJ.hand=["a/00.91de9e110e.webp","a/01.154cb94bdd.webp","a/02.10c749d45a.webp","a/03.9011cb5a99.webp","a/04.7ea06ac3c0.webp","a/05.e8ee93f388.webp","a/06.8ce8d903eb.webp","a/07.a96f3f1b07.webp","a/08.cce50a0b39.webp","a/09.f8210090ac.webp","a/10.29529c4e56.webp","a/11.9b91bd50f1.webp","a/12.f17620458e.webp","a/13.0d46115182.webp","a/14.79e70add54.webp","a/15.db2bb2b810.webp","a/16.aaa4d15d71.webp","a/17.835312fba9.webp","a/18.3d3b3e8484.webp","a/19.383c87d719.webp","a/20.4b1367fb92.webp","a/21.a7bfa562a7.webp","a/22.2820365f68.webp","a/23.e1381fd7f1.webp","a/24.b2dd0b3762.webp","a/25.c65057d36e.webp","a/26.5602241dd1.webp","a/27.94042614e0.webp","a/28.efeeff84d4.webp","a/29.bff5f85ff5.webp","a/30.4d1f6ba40c.webp","a/31.af7da2cd25.webp","a/32.67dfa5c9ae.webp","a/33.f393885a13.webp","a/34.d15c876b85.webp","a/35.9793aa7afa.webp","a/36.af269a6bff.webp","a/37.4a3e09b077.webp","a/38.d408b1097b.webp","a/39.af217c96fb.webp","a/40.70fdea0cc5.webp","a/41.fdb16d3b48.webp","a/42.09fc307a47.webp","a/43.743ff7d590.webp","a/44.1c574f0360.webp","a/45.c6318f13fe.webp","a/46.a1e4600212.webp","a/47.7e8036afc6.webp","a/48.e935b2aab3.webp"].map(function(s){return{src:new URL(s,document.baseURI).href}})})();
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

  /* ---------- the living sea ---------- */

  var START = 22;                       // a moment with a well placed swell; every still uses it
  var STEPS = [1, 0.8, 0.62, 0.5];      // resolution, taken down when frames are slow

  function mount(canvas, opts) {
    opts = opts || {};
    var cur = copy(MIST), tweens = {};
    var time = opts.time === undefined ? START : opts.time;
    var gl = context(canvas), u = null, ctx = null;
    var w = 0, h = 0, level = 0, slow = opts.time !== undefined;
    var raf = 0, queued = false, dirty = true, paused = false, seen = true, dead = false;
    var lastTick = 0, lastDraw = 0, deltas = [], sum = 0, skip = 0, settle = performance.now() + 1200, strikes = 0;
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
      dirty = false;
      lastDraw = now;
      if (u) paint(gl, u, w, h, cur, lookFor(cur), time, Math.floor(time * 10));
      else if (ctx) flat(ctx, w, h, cur, lookFor(cur));
      else backdrop(canvas, cur);
    }

    /* 24 frames, or the 8 that a slow machine manages in 0.7 s, are enough to know.
       The first second does not count, and the picture only stops after two bad rounds at the bottom. */
    function measure(dt) {
      if (skip > 0 || performance.now() < settle) { skip--; return; }
      deltas.push(dt);
      sum += dt;
      if (deltas.length < 24 && (deltas.length < 8 || sum < 700)) return;
      var m = deltas.sort(function (a, b) { return a - b; })[deltas.length >> 1];
      deltas = [];
      sum = 0;
      if (m < 42) { strikes = 0; return; }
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
      if (dirty ? due > (u ? 12 : 70) : live() && due > 29) draw(now);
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
        draw(performance.now());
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

  JJ.vault = {
    warm: function () { load().catch(function () {}); },
    open: function (code, remember) {
      return load().then(function (v) {
        return derive(code, v.k).then(function (key) {
          return data(key, v).catch(function () { throw new Error('code'); }).then(function (d) {
            if (remember) keep(key, v.k);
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
   JJ.lock.show(el, {sea, onOpen(data)}). The sun sinks while the code is typed, comes back when it is wrong, rises when it opens.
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
/* Seven years abroad, and the places studied: one flight over the Earth at night. It plays by itself while it is seen;
   the row of years under it shows where it is, and a tap (or a swipe) flies straight there. The page scrolls past it like past any other part.
   JJ.map(el, abroad) → {destroy()}. The pictures are JJ.img.earth (the world) and JJ.img.europe (close by), made by tools/render/earth.py from
   NASA city lights, Natural Earth (both public domain) and GeoNames towns (geonames.org, CC BY 4.0).
   The clock is `pos`, in seconds of the film. The words are ordinary elements,
   so without WebGL, with reduced motion or on paper the same section is a plain list over a still picture. */
(function(){
  var JJ = window.JJ = window.JJ || {}, R = Math.PI / 180;
  var EMBER = '255,122,31', WARM = '255,190,130';
  /* The pictures' own frames in degrees: west, east, south, north */
  var EU = [-13, 42, 35, 67];

  function h(tag, cls, kids){
    var n = document.createElement(tag); if (cls) n.className = cls;
    [].concat(kids == null ? [] : kids).forEach(function(k){ if (k != null) n.appendChild(typeof k === 'object' ? k : document.createTextNode(k)); });
    return n;
  }
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
  function mix(a, b, t){ return a + (b - a) * t; }
  function ease(t){ t = clamp(t, 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); }
  function vec(lat, lon){ var c = Math.cos(lat * R); return [c * Math.sin(lon * R), Math.sin(lat * R), c * Math.cos(lon * R)]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function add(a, b, k){ return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
  function norm(a){ var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function slerp(a, b, t){ var w = Math.acos(clamp(dot(a, b), -1, 1)); if (w < 1e-5) return a; var s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q]; }
  function turn(a, b, t){ var d = ((b - a) % 360 + 540) % 360 - 180; return a + d * t; }

  /* ── the Earth: one triangle, a ray for every pixel ── */
  var VERT = 'attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'varying vec2 q;uniform vec3 eye,fx,fy,fz,sun;uniform vec2 asp,off;uniform vec4 eu;uniform float near,day,seen,px;uniform sampler2D world,close;',
    'const float PI=3.14159265;',
    'float hash(vec2 v){v=fract(v*vec2(123.34,456.21));v+=dot(v,v+45.32);return fract(v.x*v.y);}',
    'float noise(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}',
    'void main(){',
    ' vec3 d=normalize(fz+fx*((q.x-off.x)*asp.x)+fy*((q.y-off.y)*asp.y));',
    ' float b=dot(eye,d),h2=dot(eye,eye)-b*b,alt=sqrt(max(h2,0.));',
    ' vec3 c=vec3(0.);float disc=1.-h2;',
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
    '  c=1.-exp(-c*1.25);gl_FragColor=vec4(c+vec3(.0275,.0510,.0650)*(1.-c),1.);return;}',
    ' vec3 n=eye+d*(-b-sqrt(disc));n=normalize(n);',
    ' float lon=atan(n.x,n.z)*180./PI,lat=asin(clamp(n.y,-1.,1.))*180./PI;',
    ' vec2 u=vec2(lon/360.+.5,.5-lat/180.);',
    ' vec3 t=texture2D(world,u).rgb;',
    ' vec2 e=vec2((lon-eu.x)/(eu.y-eu.x),(eu.w-lat)/(eu.w-eu.z));',
    ' vec2 m=smoothstep(vec2(0.),vec2(.05),e)*smoothstep(vec2(0.),vec2(.16,.05),1.-e);float k=m.x*m.y*near;',
    ' if(k>0.)t=mix(t,texture2D(close,e).rgb,k);',
    ' float light=max(t.r-t.b,0.);vec3 land=t-vec3(1.,.62,.3)*light*.55;',
    /* closer than the picture is sharp, the lights keep a fine grain of their own */
    ' float fine=noise(vec2(lon,lat)*vec2(26.,40.))*.5+noise(vec2(lon,lat)*vec2(70.,110.))*.5;t+=t*light*(fine-.5)*px;',
    ' float mu=dot(n,-d),limb=pow(1.-mu,3.);',
    /* dawn: the ground takes colour and the towns go out */
    ' float up=smoothstep(-.12,.34,dot(n,sun))*day;',
    ' vec3 dawn=max(land,0.)*vec3(3.4,2.5,2.0)*(.35+.65*max(dot(n,sun),0.))+vec3(.09,.045,.025);',
    ' c=mix(t,dawn+t*.35,up*.85);',
    ' vec3 haze=mix(vec3(.16,.28,.35),vec3(.95,.46,.20),clamp(warm*1.15,0.,1.));',
    ' c=mix(c,haze*(.55+.62*warm),clamp(limb*(.62+.55*warm),0.,.94));',
    ' c+=(hash(gl_FragCoord.xy*.013)-.5)/255.;',
    ' gl_FragColor=vec4(mix(vec3(.0275,.0510,.0650),c,seen),1.);',
    '}'].join('\n');

  function globe(cv){
    var o = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false };
    var gl = cv.getContext('webgl', o); if (!gl) return null;
    function sh(type, src){ var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link');
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['eye', 'fx', 'fy', 'fz', 'sun', 'asp', 'off', 'eu', 'near', 'day', 'seen', 'px', 'world', 'close'].forEach(function(n){ U[n] = gl.getUniformLocation(pr, n); });
    gl.uniform4fv(U.eu, EU); gl.uniform1i(U.world, 0); gl.uniform1i(U.close, 1);
    var max = gl.getParameter(gl.MAX_TEXTURE_SIZE), two = gl.getExtension('EXT_texture_filter_anisotropic');
    [0, 1].forEach(function(i){ gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([7, 13, 17])); });
    /* WebGL 1 makes smaller copies (mipmaps) only of pictures whose sides are powers of two, so a picture is drawn into such a frame first */
    function put(i, im, w, ht){
      w = Math.min(w, max); ht = Math.min(ht, max);
      var c = document.createElement('canvas'); c.width = w; c.height = ht; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, ht);
      gl.activeTexture(gl.TEXTURE0 + i); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (two) gl.texParameterf(gl.TEXTURE_2D, two.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(two.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      c.width = 0;
    }
    return { gl: gl, put: put, draw: function(v){
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform3fv(U.eye, v.eye); gl.uniform3fv(U.fx, v.x); gl.uniform3fv(U.fy, v.y); gl.uniform3fv(U.fz, v.z); gl.uniform3fv(U.sun, v.sun);
      gl.uniform2f(U.asp, v.tx, v.ty); gl.uniform2f(U.off, v.ox, v.oy); gl.uniform1f(U.near, v.near); gl.uniform1f(U.day, v.day); gl.uniform1f(U.seen, v.seen); gl.uniform1f(U.px, v.px);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } };
  }

  JJ.map = function(el, abroad){
    var still = matchMedia('(prefers-reduced-motion:reduce)'), legs = abroad.legs, last = legs.length, N = abroad.studied.length;
    var stage = h('div', 'map-stage'), cv = h('canvas', 'map-earth'), over = h('canvas', 'map-over'), names = h('div', 'map-names'), words = h('div', 'map-words');
    cv.setAttribute('aria-hidden', 'true'); over.setAttribute('aria-hidden', 'true'); names.setAttribute('aria-hidden', 'true');
    el.classList.add('map');

    /* ── the words ── */
    var intro = h('div', 'map-text map-p', [h('h2', '', abroad.title), h('p', 'map-lead', abroad.lead), h('p', 'map-body', abroad.body)]);
    var stops = h('ol', 'map-stops', legs.map(function(l){
      return h('li', 'map-p map-stop', [h('span', 'map-year', l.year), h('h3', '', l.to), l.logo && JJ.logoFor ? JJ.logoFor(l.logo) : null, l.who ? h('span', l.logo ? 'unseen' : 'map-who', l.who) : null]);
    }));
    var rows = abroad.studied.map(function(s){
      var mark = s[3] && JJ.logoFor ? JJ.logoFor(s[3]) : null;
      return h('li', 'map-place', [h('span', 'map-mark', mark || h('b', '', s[2].split(',')[0])), h('span', 'map-where', [h('strong', '', s[0]), ' ', s[1]]), h('span', 'map-what', s[2])]);
    });
    var studied = h('div', 'map-studied map-p', [h('h3', '', abroad.studiedTitle), h('ul', 'map-places', rows)]);
    [cv, over, names, h('div', 'map-shade'), words].forEach(function(n){ stage.appendChild(n); });
    [intro, stops, studied].forEach(function(n){ words.appendChild(n); });
    el.appendChild(stage);
    var panels = [intro].concat([].slice.call(stops.children), [studied]);

    /* ── the row of years, and the button that holds the flight ── */
    var PLAY = 'M8 5.5v13l10.5-6.5z', HOLD = 'M8.5 6v12M15.5 6v12', AGAIN = 'M18.5 9A7.2 7.2 0 1 0 19.2 13M19 4.5V9h-4.5';
    var rail = h('div', 'map-rail'), items = legs.map(function(l){ return l.year; }).concat([abroad.rail || abroad.studiedTitle]).map(function(t, i){
      var b = h('button', 'map-go', [h('i', ''), h('span', '', t)]); b.type = 'button'; if (i < last) b.setAttribute('aria-label', t + ', ' + legs[i].to);
      b.addEventListener('click', function(){ fly(i < last ? i + 1 : last + 1); }); rail.appendChild(b); return b;
    });
    var hold = h('button', 'map-hold'); hold.type = 'button'; hold.addEventListener('click', function(){ if (ended()) fly(0); else { playing = !playing; face(); wake(); } }); rail.appendChild(hold);
    stage.appendChild(rail);
    rows.forEach(function(n, i){ n.addEventListener('click', function(){ fly(last + 1 + i); }); });

    /* ── the places ── */
    var by = {}; abroad.cities.forEach(function(c){ by[c.name] = c; });
    var home = by[abroad.from] || by[legs[last - 1].to], route = [home].concat(legs.map(function(l){ return by[l.to]; }));
    function mark(c, name, cls){ var n = h('div', 'map-city' + (cls || ''), name); names.appendChild(n); return { at: vec(c.lat, c.lon), el: n, on: 0 }; }
    var work = legs.map(function(l){ return mark(by[l.to], l.to); });
    var study = abroad.studied.map(function(s){ return mark({ lat: s[4][0], lon: s[4][1] }, s[0]); });
    /* one arc over the ground for every leg */
    var arcs = legs.map(function(l, i){
      var a = vec(route[i].lat, route[i].lon), b = vec(route[i + 1].lat, route[i + 1].lon), w = Math.acos(clamp(dot(a, b), -1, 1)), p = [];
      for (var k = 0; k <= 56; k++){ var t = k / 56, v = slerp(a, b, t), up = 1 + w * .16 * 4 * t * (1 - t); p.push([v[0] * up, v[1] * up, v[2] * up]); }
      return p;
    });
    function arcAt(i, t){ var p = arcs[i], x = clamp(t, 0, 1) * (p.length - 1), k = Math.min(p.length - 2, Math.floor(x)); return add(p[k], add(p[k + 1], p[k], -1), x - k); }

    /* ── the flight plan. Each key: when (in seconds), where, how high, how much the camera leans, which way it looks ── */
    var keys, total, wide;
    function plan(){
      wide = innerWidth >= 960 && innerHeight >= 560;
      var z = wide ? 1 : innerHeight > innerWidth ? 1.32 : 1.1, c = function(n){ return by[n]; }, s = 0; keys = [];
      function key(hold, go, lat, lon, up, lean, look, day, on){ s += go; keys.push({ s: s, lat: lat, lon: lon, v: vec(lat, lon), up: up * z, lean: lean, look: look, day: day, on: on }); if (hold) { s += hold; keys.push({ s: s, lat: lat, lon: lon, v: vec(lat, lon), up: up * z * .93, lean: lean, look: look + 5, day: day, on: on }); } }
      key(2.2, 0, 46, 12, 2.05, 0, 0, .75, 0);
      var looks = [[.36, 50, -28, .55], [.27, 52, -4, .5], [.30, 58, 128, .85], [.40, 46, -14, .5]];
      legs.forEach(function(leg, i){ var k = i === last - 1 ? [.40, 49, 34, 1] : looks[i % looks.length], l = c(leg.to); key(2.3, i ? 2 : 2.4, l.lat, l.lon, k[0], k[1], k[2], k[3], i + 1); });
      var P = abroad.studied.map(function(q){ return q[4]; });
      P.forEach(function(q, i){ var far = q[1] < -30; key(1.4, i ? 1.25 : 2.1, q[0], q[1], far ? .75 : .6, far ? 40 : 34, far ? 40 : 0, .6, last + 1 + i); });
      if (wide) key(.6, 2.2, 47, -44, 2.15, 0, 0, .85, last + 1 + N); else key(.6, 2.2, 50, -26, innerHeight > innerWidth ? 3.1 : 2.2, 0, 0, .85, last + 1 + N);
      total = s;
    }

    /* ── where the camera is at the second p ── */
    function cam(p){
      var i = 0; while (i < keys.length - 2 && keys[i + 1].s < p) i++;
      var a = keys[i], b = keys[i + 1], raw = clamp((p - a.s) / Math.max(.001, b.s - a.s), 0, 1), moves = a.on !== b.on, t = moves ? ease(raw) : raw;
      var far = Math.acos(clamp(dot(a.v, b.v), -1, 1)), hop = moves ? Math.sin(Math.PI * t) * Math.min(.9, far * .55) : 0;
      return { v: slerp(a.v, b.v, t), up: Math.exp(mix(Math.log(a.up), Math.log(b.up), t)) + hop, lean: mix(a.lean, b.lean, t) * (1 - Math.min(.45, hop * .8)), look: turn(a.look, b.look, t), day: mix(a.day, b.day, t),
        from: a.on, to: b.on, t: moves ? t : 1, raw: raw, at: moves ? mix(a.on, b.on, t) : b.on };
    }

    /* a tap: from wherever the camera is, straight to a stop. The route is drawn on the way */
    function leap(){
      var a = jump.a, b = cam(jump.to), t = ease(jump.t / jump.d), far = Math.acos(clamp(dot(a.v, b.v), -1, 1)), hop = Math.sin(Math.PI * t) * Math.min(.9, far * .55);
      return { v: slerp(a.v, b.v, t), up: Math.exp(mix(Math.log(a.up), Math.log(b.up), t)) + hop, lean: mix(a.lean, b.lean, t) * (1 - Math.min(.45, hop * .8)), look: turn(a.look, b.look, t), day: mix(a.day, b.day, t), from: a.at, to: b.at, t: t, raw: t, at: mix(a.at, b.at, t), leap: true };
    }
    function when(on){ for (var i = 0; i < keys.length; i++) if (keys[i].on === on) return keys[i].s; return 0; }
    function ended(){ return !jump && pos >= total - .01; }
    function fly(on){
      if (dead) return; var c = jump ? leap() : cam(pos), far = Math.acos(clamp(dot(c.v, keys[0].v), -1, 1)); far = Math.abs(on - c.at);
      jump = { a: c, to: when(on), t: 0, d: far < .02 ? .01 : clamp(1.1 + far * .16, 1.2, 1.9) }; playing = true; face(); wake();
    }
    function face(){
      var k = ended() ? AGAIN : playing ? HOLD : PLAY; if (k === hold._k) return; hold._k = k; hold.replaceChildren(JJ.icon(k)); hold.setAttribute('aria-label', k === AGAIN ? 'Play again' : k === HOLD ? 'Pause' : 'Play');
      hold.classList.toggle('is-play', k === PLAY);
    }
    function marks(c){
      var now = clamp(Math.ceil(c.at - .5), 0, last + 1);
      items.forEach(function(b, i){
        var a = i ? when(i) + 2.3 : when(0) + 2.2, z = i < last ? when(i + 1) + 2.3 : total, f = jump ? (i + 1 < jumpOn() ? 1 : 0) : clamp((pos - a) / (z - a), 0, 1);
        if (b._f !== f) { b._f = f; b.firstChild.style.transform = 'scaleX(' + f.toFixed(4) + ')'; }
        var on = i + 1 === now; if (b._on !== on) { b._on = on; if (on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }
      });
    }
    function jumpOn(){ return Math.min(last + 1, Math.round(jump.a.at * 0 + cam(jump.to).at)); }

    var playing = true, jump = null, seenNow = false;
    var g = null, x2 = over.getContext('2d'), W = 0, H = 0, q = 1, pos = 0, frame = 0, near = false, before = 0, seen = 0, ready = [0, 0], dead = false, shown = -1, V;
    var STEEP = Math.tan(17.5 * R);

    function view(c){
      var t = c.v, up = t, east = norm([t[2], 0, -t[0]]), north = cross(up, east), a = c.look * R;
      var ahead = add([north[0] * Math.cos(a), north[1] * Math.cos(a), north[2] * Math.cos(a)], east, Math.sin(a)), l = c.lean * R;
      var eye = add(add(t, up, c.up * Math.cos(l)), ahead, -c.up * Math.sin(l)), fz = norm(add(t, eye, -1)), fx = norm(cross(fz, l < .01 ? ahead : up)), fy = cross(fx, fz);
      var ty = STEEP * (W / H < .8 ? 1.12 : 1), tx = ty * W / H;
      /* the look-at point sits beside the words on a wide screen and above them on a phone */
      var side = wide || W > H * 1.3, ox = side ? .30 : 0, oy = side ? -.04 : .30;
      return { eye: eye, x: fx, y: fy, z: fz, tx: tx, ty: ty, ox: ox, oy: oy };
    }
    function spot(p){                                   // a point in space → the screen, and whether the Earth hides it
      var d = add(p, V.eye, -1), z = dot(d, V.z); if (z <= 0) return null;
      var X = (dot(d, V.x) / z / V.tx + V.ox) * .5 + .5, Y = .5 - (dot(d, V.y) / z / V.ty + V.oy) * .5;
      var L = Math.sqrt(dot(d, d)), u = [d[0] / L, d[1] / L, d[2] / L], b = dot(V.eye, u), h2 = dot(V.eye, V.eye) - b * b, hid = h2 < 1 && b < 0 && -b - Math.sqrt(1 - h2) < L - .004;
      return { x: X * W, y: Y * H, hid: hid };
    }

    function line(pts, w, col){ x2.beginPath(); var up = false; pts.forEach(function(s){ if (!s || s.hid) { up = false; return; } if (up) x2.lineTo(s.x, s.y); else x2.moveTo(s.x, s.y); up = true; }); x2.lineWidth = w; x2.strokeStyle = col; x2.stroke(); }
    function draw(){
      var c = jump ? leap() : cam(pos); V = view(c); marks(c);
      /* the sun waits south-east of Europe, under the edge, and rises over the last year abroad */
      var dawn = ease(clamp(c.at - last + 1, 0, 1)) * clamp(last + 1.2 - c.at, 0, 1);
      var s = norm(add(vec(mix(10, 18, dawn), mix(118, 150, dawn)), [0, 0, 0], 0));
      V.sun = s; V.day = c.day; V.near = ready[1]; V.seen = seen; V.px = clamp(1.6 - c.up * 1.8, 0, 1.3);
      if (g) g.draw(V);

      x2.setTransform(q, 0, 0, q, 0, 0); x2.clearRect(0, 0, W, H); x2.lineJoin = x2.lineCap = 'round';
      var at = clamp(c.at, 0, last), fade = clamp(last + 1 - c.at, .0, 1), big = wide ? 1.25 : 1;
      x2.globalAlpha = seen * (.0 + fade);
      if (fade > 0 && c.at > 0) for (var i = 0; i < last; i++){
        var k = clamp(at - i, 0, 1); if (k <= 0) break;
        var pts = [], n = Math.ceil(k * 48); for (var j = 0; j <= n; j++) pts.push(spot(arcAt(i, k * j / n)));
        var now = i === Math.ceil(at) - 1; line(pts, 11 * big, 'rgba(' + EMBER + ',.07)'); line(pts, 5 * big, 'rgba(' + EMBER + ',.16)'); line(pts, 1.7 * big, 'rgba(' + WARM + ',' + (now ? 1 : .5) + ')');
      }
      /* the small sun that sails the route */
      if (fade > 0){
        var o = c.at <= 0 ? spot(arcs[0][0]) : spot(arcAt(Math.min(last - 1, Math.ceil(at) - 1), at - (Math.min(last - 1, Math.ceil(at) - 1))));
        if (o && !o.hid){
          var dot0 = clamp(1.25 - c.up * .34, .55, 1), r = 46 * big * dot0, f = x2.createRadialGradient(o.x, o.y, 0, o.x, o.y, r);
          f.addColorStop(0, 'rgba(' + EMBER + ',.75)'); f.addColorStop(.18, 'rgba(' + EMBER + ',.28)'); f.addColorStop(1, 'rgba(' + EMBER + ',0)'); x2.fillStyle = f; x2.beginPath(); x2.arc(o.x, o.y, r, 0, 7); x2.fill();
          f = x2.createRadialGradient(o.x, o.y, 0, o.x, o.y, 8 * big * dot0); f.addColorStop(0, '#fff0dc'); f.addColorStop(.5, '#ffa258'); f.addColorStop(1, '#ff7a1f'); x2.fillStyle = f; x2.beginPath(); x2.arc(o.x, o.y, 8 * big * dot0, 0, 7); x2.fill();
        }
      }
      x2.globalAlpha = seen;
      /* names stand by their places only when the flight is about them */
      var L = c.at - last - 1;
      work.forEach(function(m, i){ put(m, fade * clamp(1 - Math.abs(c.at - (i + 1)) * 1.1, 0, 1), 0); });
      study.forEach(function(m, i){ var w = clamp(L + 1, 0, 1), me = clamp(1 - Math.abs(L - i) * 1.4, 0, 1), end = clamp(L - N + 1, 0, 1); put(m, w * Math.max(me, wide ? end : 0), w * (.55 + .45 * Math.max(me, end))); });
      x2.globalAlpha = 1;
      say(c);
    }
    function put(m, a, ring){
      var o = spot(m.at), on = o && !o.hid && a > .02 && o.x > -40 && o.x < W + 40;
      if (o && !o.hid && ring > 0){ x2.fillStyle = 'rgba(255,190,130,' + ring * .16 + ')'; x2.beginPath(); x2.arc(o.x, o.y, 13, 0, 7); x2.fill(); x2.fillStyle = 'rgba(255,240,222,' + ring + ')'; x2.beginPath(); x2.arc(o.x, o.y, 3.4, 0, 7); x2.fill(); }
      m.el.style.opacity = on ? a.toFixed(3) : 0; if (on) m.el.style.transform = 'translate3d(' + o.x.toFixed(1) + 'px,' + o.y.toFixed(1) + 'px,0)';
    }
    /* which words are up */
    function say(c){
      var p = Math.round(c.at), row = clamp(p - last - 1, 0, N), panel = Math.min(p, last + 1), code = panel * 100 + row; if (c.leap && c.t < .74) { panel = -1; code = -2; } else if (c.t < 1 && c.from !== c.to && panel !== Math.min(c.from, last + 1) && c.t < .62) { panel = -1; code = -1; }
      if (code === shown) return; shown = code;
      panels.forEach(function(n, i){ n.classList.toggle('on', i === panel); n.classList.toggle('gone', panel >= 0 ? i < panel : i <= Math.min(c.from, last)); });
      rows.forEach(function(n, i){ n.classList.toggle('now', panel === last + 1 && (row === i || row === N)); n.classList.toggle('all', row === N); });
      studied.classList.toggle('all', row === N);
    }

    /* ── frames ── */
    function wake(){ if (!frame && near && !dead) { before = 0; frame = requestAnimationFrame(tick); } }
    function tick(t){
      frame = 0; if (dead || !near) return;
      var dt = before ? clamp((t - before) / 1000, 0, .05) : .016; before = t;
      if (ready[0] && seen < 1) seen = Math.min(1, seen + dt * 1.6);
      var go = seenNow && ready[0];
      if (jump) { jump.t += dt; if (jump.t >= jump.d) { pos = jump.to; jump = null; } }
      else if (playing && go) { pos = Math.min(total, pos + dt); if (ended()) { playing = false; face(); } }
      draw();
      if (jump || (playing && go) || (ready[0] && seen < 1)) frame = requestAnimationFrame(tick);
    }
    function size(){
      if (dead) return; plan(); W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
      q = Math.min(window.devicePixelRatio || 1, 2); var e = Math.min(q, Math.sqrt((wide ? 3.2e6 : 1.7e6) / (W * H)));
      cv.width = Math.round(W * e); cv.height = Math.round(H * e); over.width = Math.round(W * q); over.height = Math.round(H * q);
      pos = Math.min(pos, total); shown = -1; if (near) draw();
    }

    var eye, load0 = false;
    function load(){
      if (load0) return; load0 = true;
      try { g = globe(cv); } catch (e) { g = null; }
      if (!g || !JJ.img || !JJ.img.earth) { plain(); return; }
      cv.addEventListener('webglcontextlost', function(e){ e.preventDefault(); plain(); });
      var small = innerWidth < 700, get = function(n, i, w, ht){ var im = new Image(); im.decoding = 'async'; im.src = JJ.img[n].src; return (im.decode ? im.decode() : new Promise(function(a, b){ im.onload = a; im.onerror = b; })).then(function(){ if (dead || !g) return; g.put(i, im, w, ht); ready[i] = 1; near ? wake() : 0; }); };
      get('earth', 0, 4096, 2048).then(function(){ return get('europe', 1, small ? 2048 : 4096, small ? 2048 : 4096); }).catch(function(){ if (!ready[0]) { plain(); addEventListener('online', function(){ location.hash || 0; }, { once: true }); } });
    }
    function plain(){ g = null; dead = true; el.classList.add('plain'); }
    if (still.matches || !('IntersectionObserver' in window)) plain();
    else {
      plan(); size();
      eye = new IntersectionObserver(function(e){ near = e[e.length - 1].isIntersecting; if (near) { load(); size(); wake(); } }, { rootMargin: '120% 0px' }); eye.observe(el);
      new IntersectionObserver(function(e){ seenNow = e[e.length - 1].intersectionRatio > .45; if (seenNow) wake(); }, { threshold: [0, .45, .5, .8] }).observe(stage);
      face();
      /* a sideways swipe: the next place, or the one before */
      var x0 = null, y0 = 0; stage.addEventListener('touchstart', function(e){ x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
      stage.addEventListener('touchend', function(e){ if (x0 == null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null; if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.6) fly(clamp(Math.round(jump ? cam(jump.to).at : cam(pos).at) + (dx < 0 ? 1 : -1), 0, last + 1 + N)); }, { passive: true });
      if ('ResizeObserver' in window) new ResizeObserver(function(){ if (stage.clientWidth !== W || stage.clientHeight !== H) size(); }).observe(stage);
    }
    JJ.map.at = function(p){ if (p == null) return { pos: pos, total: total, playing: playing, jumping: !!jump, keys: keys.map(function(k){ return [k.s, k.on]; }), ready: ready, on: shown }; playing = false; jump = null; pos = p; face(); draw(); };
    return { destroy: function(){ dead = true; cancelAnimationFrame(frame); if (eye) eye.disconnect(); } };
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
    var below = rest && h('p.lead.line-rest', rest);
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
    var W = 0, V = 0, edge = 0, from = 0, to = 0, soft = 1, pos = IN, want = IN, vel = 0, frame = 0, before = 0, near = false, dead = false, first = true;

    function measure(){
      if (dead || !stage.clientHeight) return;
      V = stage.clientWidth; LONG = V < 700 ? 1 : 1.2; IN = V < 700 ? -.2 : -.6; hold.style.setProperty('--long', LONG);
      var fs = parseFloat(getComputedStyle(run).fontSize), last = run.lastChild.offsetWidth, gut = Math.max(28, V * .06, (V - last) / 2);
      W = run.offsetWidth; soft = fs * 1.5;
      letters.forEach(function(l){ l.x = l.e.offsetLeft + l.e.offsetWidth / 2; });
      cards.forEach(function(c){ c.x = c.e.offsetLeft + c.e.offsetWidth / 2; c.fs = fs; });
      edge = stage.firstChild.offsetLeft; from = V * .9; to = Math.min(gut, V - gut - W);
      read(); if (first) { first = false; pos = want; } draw(); wake();
    }
    function draw(){
      if (!W) return;
      /* even until the last word stands whole on the screen, then it only drifts: d is how far past that point the reader is */
      var p = (pos - IN) / (LONG + OUT - IN), end = LONG - .12, d = Math.max(0, pos - end), x = from + (to - from) * (Math.min(pos, end) - IN) / (end - IN) - V * .025 * (1 - Math.exp(-d * 5));
      /* the light: it waits near the left edge for the first letter, walks across the screen faster than the line goes, and is past the last one when the line has come */
      var q = clamp((pos + .12) / (LONG + .04), 0, 1), f = V * .2 + (W + soft + to - V * .2) * q - x;
      run.style.transform = 'translate3d(' + (x - edge).toFixed(1) + 'px,0,0)';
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
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    JJ.line.at = function(){ return { pos: pos, want: want, long: LONG, lit: letters.filter(function(l){ return l.s === STEPS; }).length, all: letters.length, running: !!frame }; };
    return { destroy: function(){ dead = true; cancelAnimationFrame(frame); eye.disconnect(); removeEventListener('scroll', scroll); removeEventListener('resize', measure); } };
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
    var cv = h('canvas.ai-hand', { width: 1300, height: 900, 'aria-hidden': 'true' }), g = cv.getContext('2d'), fig = null;
    var beats = data.beats.map(function(b, i){
      var big = null;
      if (b.count) { fig = h('span', { 'aria-hidden': 'true' }, String(b.count[1])); big = h('p.ai-fig', h('span.unseen', b.count[0] + ' to ' + b.count[1] + '%'), fig, h('span.ai-pc', { 'aria-hidden': 'true' }, '%')); }
      return h('div.ai-p' + (big ? '.is-fig' : ''), big, b.h && h(i ? 'h3' : 'h2', b.h), b.p && h('p.ai-more', b.p));
    });
    var stage = h('div.ai-stage', cv, h('div.ai-shade'), h('div.ai-words', beats));
    el.classList.add('ai'); el.append(stage);

    /* how far the scroll is, in screens: the words change at these points, the hand opens between OPEN[0] and OPEN[1] */
    var CUTS = [.5, 1.3, 1.95], LONG = 2.5, OPEN = [.25, 1.85];
    el.style.setProperty('--long', LONG);
    var pics = [], pos = 0, want = 0, vel = 0, frame = 0, before = 0, near = false, dead = false, asked = false, shown = -1, said = -1, last = '';

    function pic(i){ for (var d = 0; d < n; d++) { if (pics[i - d] && pics[i - d].ok) return pics[i - d]; if (pics[i + d] && pics[i + d].ok) return pics[i + d]; } return null; }
    function draw(){
      if (!n) return;
      var t = clamp((pos - OPEN[0]) / (OPEN[1] - OPEN[0]), 0, 1) * (n - 1), go = Math.abs(vel) > .06, a = go ? Math.floor(t) : Math.round(t), f = go ? clamp((t - a - .35) / .3, 0, 1) : 0, A = pic(a), B = f > 0 && a + 1 < n ? pic(a + 1) : null;
      if (!A) return; var key = pics.indexOf(A) + '/' + pics.indexOf(B) + '/' + (B && B !== A ? f.toFixed(2) : 0);
      if (key !== last) { last = key; g.globalAlpha = 1; g.drawImage(A, 0, 0); if (B && B !== A) { g.globalAlpha = f; g.drawImage(B, 0, 0); } cv.classList.add('seen'); }
      var b = 0; CUTS.forEach(function(c){ if (pos > c) b++; }); b = Math.min(b, beats.length - 1);
      if (b !== shown) { shown = b; beats.forEach(function(e, i){ e.classList.toggle('on', i === b); e.classList.toggle('gone', i < b); }); }
      if (fig) { var c = Math.round(100 * clamp((pos - CUTS[0] - .05) / .55, 0, 1)); if (c !== said) { said = c; fig.textContent = c; } }
    }
    function wake(){ if (!frame && near && !dead) { before = 0; frame = requestAnimationFrame(tick); } }
    function tick(t){
      frame = 0; if (dead || !near) return;
      var dt = before ? clamp((t - before) / 1000, 0, .05) : .016, S = 10; before = t;
      vel += (S * S * (want - pos) - 2 * S * vel) * dt; pos += vel * dt; draw();
      if (Math.abs(want - pos) > .0006 || Math.abs(vel) > .001) frame = requestAnimationFrame(tick); else { pos = want; vel = 0; draw(); }
    }
    function scroll(){ if (dead || !stage.clientHeight) return; want = clamp(-el.getBoundingClientRect().top / stage.clientHeight, 0, LONG); wake(); }
    /* the frames come coarse first: the ends, the middle, then what lies between. A phone takes every second one */
    function load(){
      if (asked) return; asked = true; var step = innerWidth < 700 ? 2 : 1, order = [], s, i;
      for (s = 16; s >= step; s /= 2) for (i = 0; i < n; i += s) if (order.indexOf(i) < 0) order.push(i);
      if (order.indexOf(n - 1) < 0) order.splice(1, 0, n - 1);
      var next = function(){ var k = order.shift(); if (k == null || dead) return; var im = new Image(); im.decoding = 'async'; im.src = F[k].src; (im.decode ? im.decode() : Promise.resolve()).then(function(){ im.ok = true; pics[k] = im; last = ''; wake(); }, function(){}).then(next); };
      for (i = 0; i < 4; i++) next();
    }
    function plain(){ dead = true; el.classList.add('plain'); if (n) { var im = new Image(); im.onload = function(){ g.drawImage(im, 0, 0); cv.classList.add('seen'); }; im.src = F[n - 1].src; } }

    var eye;
    if (still.matches || !n || !('IntersectionObserver' in window)) plain();
    else {
      eye = new IntersectionObserver(function(e){ near = e[e.length - 1].isIntersecting; if (near) { load(); scroll(); } }, { rootMargin: '150% 0px' }); eye.observe(el);
      addEventListener('scroll', scroll, { passive: true }); addEventListener('resize', scroll); draw();
    }
    JJ.ai.at = function(){ return { pos: pos, want: want, cuts: CUTS, long: LONG, loaded: pics.filter(Boolean).length, all: n, beat: shown }; };
    return { destroy: function(){ dead = true; if (eye) eye.disconnect(); removeEventListener('scroll', scroll); removeEventListener('resize', scroll); } };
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
    if (line) JJ.line(line, s.role.body[1], { pics: ['line-lake', 'line-lights'] });
    /* Jobs before */
    var track = h('section.track', h('h2', s.track.title), h('ol', s.track.rows.map(function (r) {
      return h('li', h('span.when', r[0]), h('div', h('h3', r[1]), h('p', r[2])), h('span.marks', r[3].map(inColour)));
    })));

    /* The rest of life */
    var pic = null;
    if (s.outside.photo) { pic = h('img', { alt: s.outside.photoAlt || '', loading: 'lazy' }); load(pic, data, s.outside.photo); }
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
     whose reflection in the lake becomes an eagle, `coins` three stacks that grow until the first sun takes the tallest. Everything stands still
     while the card is out of sight, and a tap holds it. */
  function card(it) {
    var pic = function (n, cls) { var i = JJ.img && JJ.img[n]; return i ? h('img' + (cls || ''), { src: i.src, alt: '', decoding: 'async', draggable: 'false' }) : null; };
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
    return clock(h('div.table', pic('coins'), fall, after, warm), function (t) {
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
    var day, off = 0, goal = 0, raf = 0, back = 0, sweep = null, paused = false, dark = null, shown = '', high = .5, L0 = .1, L1 = .9;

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
      hero.style.setProperty('--night', s.night.toFixed(2));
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
    var link = location.origin + location.pathname + '#k=' + data.site.share;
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

  function open(d, quiet) {
    data = d;
    if (/^#k=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    JJ.profile({ hero: $('hero'), rest: $('rest') }, d, { go: go });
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
    var tick = 0;
    addEventListener('resize', function () {
      cancelAnimationFrame(tick);
      tick = requestAnimationFrame(function () { if (!sea) return; sea.resize(); if (day) day.place(); });
    });
    if (sea && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { sea.pause(!e[0].isIntersecting); if (day && location.hash !== '#cv') day.pause(!e[0].isIntersecting); }).observe($('stage'));

    if (window.JJ_PREVIEW && location.hash !== '#lock') return JJ.vault.saved().then(function (d) { open(d, true); });
    var m = /^#k=(.+)$/.exec(location.hash), key = '';
    if (m) try { key = decodeURIComponent(m[1]); } catch (e) { key = m[1]; }
    if (m) {
      var clean = function () { history.replaceState(null, '', location.pathname + location.search); };
      return JJ.vault.open(key, true).then(function (d) { clean(); open(d); if (JJ.lock.notify) JJ.lock.notify(d.site, 'Shared link'); }, function (e) { if (e.message === 'code') clean(); ask(); });
    }
    JJ.vault.saved().then(function (d) { d ? open(d, true) : ask(); }, ask);
  }
  function ask() { root.dataset.open = 'no'; JJ.lock.show($('lock'), { sea: sea, onOpen: function (d) { open(d); } }); }
  start();
})();
