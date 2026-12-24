(function(){var JJ=window.JJ=window.JJ||{},i=JJ.img={"fortum":{"src":"a/fortum.c50c886669.webp","ar":4.2417},"harvard":{"src":"a/harvard.845f7a089d.webp","ar":3.425},"imd":{"src":"a/imd.30f55353b7.webp","ar":2.725},"neste":{"src":"a/neste.73a2a894f4.webp","ar":5.9417},"nokia":{"src":"a/nokia.bebfc601d3.webp","ar":5.925},"posiva":{"src":"a/posiva.554dd60580.webp","ar":2.3333},"shore":{"src":"a/shore.718373d544.webp","ar":0.7166},"siemens":{"src":"a/siemens.51fdd75ee8.webp","ar":6.25},"tvo":{"src":"a/tvo.88ef1ab388.webp","ar":2.0167},"uhelsinki":{"src":"a/uhelsinki.6ef7ef45ca.webp","ar":1.0417},"winwind":{"src":"a/winwind.145e857b4a.webp","ar":3.0667}},m=JJ.media={},k;for(k in i)i[k].src=new URL(i[k].src,document.baseURI).href;for(k in m)m[k]=m[k].src})();
/* sea.js: the open sea behind the lock, the hero and the contact section, and the three still lights.

   JJ.sea.mount(canvas)        -> { set(state, ms), get(), resize(), pause(on), destroy() }
   JJ.sea.light(canvas, kind)  -> draws once, kind 'dawn' | 'noon' | 'dusk'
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

  /* the three cards: same water, same single sun, an edge of it, all of it, half of it */
  var LIGHTS = {
    dawn: {
      state: { horizon: 0.44, sun: -0.058, sunX: 0.64, mist: 0, night: 0 }, t: 25,
      look: look({
        high: '#081620', mid: '#113141', low: '#3d6a7b', far: '#2f5767', near: '#10303f', deep: '#081c27',
        fog: '#3d6a7b', sun: '#ff9147', rim: '#ff7a1f', glow: '#ff8a45',
        band: 0.13, reach: 0.6, r: 0.055, soft: 0.05, melt: 0, halo: 0.5, haze: 0.003, path: 0.5,
        glowAmt: 0.75, glowW: 0.3, glowH: 0.035, swell: 0.36, strand: 1, grain: 0.042
      })
    },
    noon: {
      state: { horizon: 0.44, sun: 0.4, sunX: 0.5, mist: 0.6, night: 0 }, t: 30,
      look: look({
        high: '#a9bbc3', mid: '#c3d0d5', low: '#e6ebec', far: '#ced9dd', near: '#9fb1b9', deep: '#7d929b',
        fog: '#e4eaeb', sun: '#fffdf8', rim: '#ffdcbc', glow: '#fff4ea',
        band: 0.3, reach: 0.8, r: 0.16, soft: 0.3, melt: 0, halo: 0.62, haze: 0.13, path: 0.35,
        glowAmt: 0.5, glowW: 0.6, glowH: 0.4, swell: 0.46, strand: 0.9, grain: 0.036
      })
    },
    dusk: {
      state: { horizon: 0.44, sun: 0.03, sunX: 0.4, mist: 0, night: 0 }, t: 40,
      look: look({
        high: '#0a151c', mid: '#8c2a17', low: '#f79a5c', far: '#85351f', near: '#1b2124', deep: '#0a151b',
        fog: '#e89a63', sun: '#fff3df', rim: '#ffc78c', glow: '#ff8d4a',
        band: 0.085, reach: 0.42, r: 0.12, soft: 0.5, melt: 0, halo: 0.75, haze: 0.003, path: 0.5,
        glowAmt: 0.6, glowW: 0.7, glowH: 0.06, swell: 0.36, strand: 1, grain: 0.042
      })
    }
  };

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

  var lab = null, labTimer = 0;         // one hidden WebGL canvas for all of them, given back right after

  function light(canvas, kind) {
    var L = LIGHTS[kind] || LIGHTS.noon, ctx = canvas.getContext('2d');
    if (!ctx) return;
    var cw = canvas.clientWidth, ch = canvas.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
    if (cw && ch) {
      canvas.width = Math.round(cw * d);
      canvas.height = Math.round(ch * d);
    }
    var w = canvas.width, h = canvas.height;
    if (!lab) {
      var c = document.createElement('canvas'), gl = context(c);
      try { lab = { c: c, gl: gl, u: gl ? build(gl) : null }; } catch (e) { lab = { c: c, gl: gl, u: null }; }
    }
    clearTimeout(labTimer);
    labTimer = setTimeout(function () {
      var x = lab.gl && lab.gl.getExtension('WEBGL_lose_context');
      if (x) x.loseContext();
      lab = null;
    }, 1500);
    if (lab.u && !lab.gl.isContextLost()) {
      lab.c.width = w;
      lab.c.height = h;
      paint(lab.gl, lab.u, w, h, L.state, L.look, L.t, 1);
      ctx.drawImage(lab.c, 0, 0);
    } else flat(ctx, w, h, L.state, L.look);
  }

  JJ.sea = { mount: mount, light: light, MIST: MIST, MORNING: MORNING, NIGHT: NIGHT };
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
/* Made by tools/land.mjs. Coastline: Natural Earth, public domain. */
(function(){var JJ=window.JJ=window.JJ||{};JJ.land={k:2600,west:-24,north:68.5,w:3267,h:2510,d:"2ia 1j3-j 1b-n y o d h u-6 1a o 11 0 8w-q5 0 g-f-j-5 4-x-n-g-o-4 v-9-a-h f-c-j-k e-i-11 7 2-u q-q 32-1-8-d h-7-g-g 8-c w 5 i-4 18 6 7-c 13-p 1c-i 1v 3 7-8 g n u-1 m u 8-8 17 k 5-6 u e 1d-c w b 1l-r i-r-g-1k-i-g-v-9-1q-1r-11-h-i-k-d 3-9-g-w-g c-h c d j-8 a 3-6-m a-6 4-g b-8 i 0-k-h-7 1-a-l d 3 h-d 14-c-1-h-1g d-p-1-b d-1t g-n i-5-4-l h 3 g k 10 h 3 7-9 t 2-2 o-r 5-a-8-m e-3 7-f-2-d 6-6 b-h b-q-c 6-4 5-j-3-b-e-4-g-c-h 0 0-7 j-d 12-i-8-f-4 8-d-c-5 6-g 0-c 4-b-4-k-e 8-7-j-6 10 5 3-5-d-1-b-7-16 4-a 6 2 4-e o-g h-8-1-b f-3-c-2 k 6 3-6 11-o 6-5-f-1 f-8 4-6 o-2 1d-6 c-g-2-b o 1 i-c g h q 3 o e c x c-6 f-y-6-w 6-g m-m a-o o 2-g t-h-z 0-5-e-16-a-l 4-l d-j 2 b j-r a-n-i-d m 10 1l-i-b 2 o-d 6 s c y p 0 u-12-g 2 w-o-a c x-1q 0-4-w-k-g c-m q-6 16 n g-d-1l-f-11 7-l-19-w-10-6-m-h-9-8-q a-i-6-s 9-p-j-7-i-l-1e-11-10-x-p-9-g 3-2-b-m-f-f-m 9-5-j-m-3-r-n-f-g x-g-f-5-t e-6-8-b-j 0-6 9-v d-9 8 6 f 9 7-d e 6 y d d 17 u l 1m u w h 9 15-1 7 a-b j 1m r y l p w-6 k-e-6-a-n-17-9-d l-4 o t g 0 q-r b 0 l-l q-l-1 0-f q-13-r-1w-d 4-j-e-6-q-w-9-g-q-v 2-1j-1d-8-f-v-r-l-d 2-e-b-l-9-x-d-2-r-j-n-5-c 8-d m-w b-f e-j 9-2 d-q 7-y-8-1-7-n-1-13-c-13 r-2 y c e-a a 6 d-e f-13 q-1d e-1o 2j 6 p k j-y p-g z-11 l-a k-5w 0-n-b-x b-1i-1 9-r 1-14-x-u j-1f i-1z 1-l-a-11-1-m d-c-i-f 6-g-j-8 7-h 11-d j-m p 5 9 8 17-3 10 3 v 9 j 1 y-8 m a e-6 t b m-7 8-c e-23-4 9 5-1j h a-3-c-g-d 6-d-2-m-w-h-2-8-d-g 7-b-c-7 5-a-6 3-d-9 8-3-5-7-f 2 6-7-h 2-l-e-f-1-5-7-i 6-3-b-c-6 i-3-b-d 8-7-i 4 2-f y-c i 4 3-b i-2 m m e-a 5 8 g-9 6 7 f-3-7-7 0-i-3-g-9-9-3-b 2-6-5-7 g 5 e-4-1 a 5 e 5-3 u 4 9 5 d-6 5-4 b-2-e-3-2-3 5-b j-c 8-1 i-6 a-8 6-a 7 1-6-5 2-m-1-a 2-5-1-6 7-5 b-5 7-1 9-3 6 0 5-3 6-4 a-6 9-6 j-6 9 4 5 1 5-2 1-3 3 1 1 2 4 1 1-2 3 2 2 4-2-8-6 0-5-3-2 0-4 4-2 0-7-4-6 0-4-6 0-1 5-3 c-2 3 3-1 2 4 0 4 3 3 5 7-1 1-3-3-2-6-1-5-4 4-2 5 0-3-1 0-3 3-1-5-2-2-5-2-2-5 1-1-2 6-2 4 0-2-2 0-4-1-4 6-2 7-8 5-8 5-8 4-d 2-e 1-7 2-5 1-8 4 0 0 4 4 0 3-2 5-1 a-a 3-1 3-9 8-7 b-5 6-3 g 0 7-2 a-2 7 2 1 7 6 3 2 0 0 3 5 2 2-2 0-2 3-3-a 0-2-3 0-6 2-5 2 0 1-2-2-3 6-6 4-2 6-1 3 2 6-2 e-2 3 2 1 5 4 3 2 5-5 2 2 4 2 0 2 3 2 0 2-2 2-5-2-2-2 0 1-6 3-1 3 3 5 2 2 2-2 2-1 8 1 3 0-9 3-5-2-5-2-6 3-b 4-4 2 0 5 3 3 1 g-3 3 0 6 a 3 4 4 7 6 3 6 1-2-2-4 0-7-5 0-6-5-3-2-6-7-5-a 0-4-3-4-8 3-1 4 2 1-6-2-3-2 0-3 1-2-4 1-6 3-1 3-4-a 2-4 2-3-5 5-2-3-2 5-2 5 0 7-4 0-3-7-9-2-5-6-4 1-2-2-5-1-4 2-6-2-6 2-9-5-1-1 4-2 3-2-3 0-6 3-2 3 1-2 3 6 1-1-c 0-3-2-9-3-1-5-1-6-8 0-2-3 2 3 8-6-6-3 0-1-2 4-a 0-7-2-g 1 0 2 9 0 4 7-5 2-2 0-2-3-5-1-6-1-1-5-3-1 0-1 9-1-2 0-6 1-9 0-s 2-a 2-3-1 5 5 5 6 0 4 3 2-3 1 7 3 2 3-1 2-6-3-3 0-3 2 0 3-5 5-1-4-1 2-4 3-3 5-1 2 1 1 3 2 5-1 0-4 7 0 4 4-6 6 1-1 4 3 4 2-3-3 1 1-9-1-3-4 2-2-1 3-2 1-2-2-2-2-4 2-3-2-4 2-3 4-5 6-2 7 2 2 2 3-6 3-1 7 0-6-4-3 3-2-1-4 2-4 0-a 4-2 0-5-4 0 1-3 2-3-1-4 4-1-2-5 4-4 0-3 5 0 4-2 3-4 2 0 5 2 1-1 4 4-2 1 5-3 3-4-5-4-2-2-3-1-4-3-1 1 5-1 1 0-5 1-6 9-e 2-2 5-8 8 2 6-2 3-3 b 2 8-2 4-3 4-4 9-i 5-6 3-5 b-1 7-4 5-6 4-3 4 2-5 3-3 6-2 5 2 3 4 8-2 4 1 d-4 4-2 6-2 9-5 1-7-6-4-2 9 8 5 1-1 2-1 4 1 b 2 5-4 0-2 1-2-1-a 5-6 1 2 1 7-2 6-3 7 0 2-1 1 5-1 2-5 5-1 6 1 1 0-5 5-6 1 4 5 3 4 1 b-2 3 2 5 5-2 4-1 5-4 7-3 2-1 6-1 0-3-3 2-2-3-2-3 5 1 6-2 1-2-4 2-1-3-2-3 1-2-3 3-1 3 1-1-3 2-3-5-2-4 7-2 2-2 4 2 4 0 3-2 3 2 0-1 3 0 4-3 5 1 2-2 1-2-4-5 0-1 2-5 1 1 1 6 1-1 a-1-1-8 3-5-3-5 0 3 1 4 6 5 0-6 7-5 2-5 2 5-1 2 2 0 2-3 2 1 5 5 8-1 5-5 0-4 4 3 5-5 5 5-2 5 3 3 1 1 8-3 1 2 4-2-2-3-1-2-4-2 3-4 3-1 3 4-2 3-3 0 3 5 1 5 3 1 2 3-1 1-2 3 3 2 4-2 0-2 3 4 0 0 8-1 3-3 3-4 1 2 1 b-3 3 3 0 4-3 3 1 4 3-7 4-2 3 0 3 2 7 4 4 3 4 1 7-5 4-1 1 2 3-2 1 0-2 3 0 5 0 6-1 2-5 3-2 3-5 1-2 4 1 2 5 1 0 3 8-4 5 0 3 2 1 4 3-2 6 4 2-7 2-2 4-4 1-5 3-1 4 0 b-2 2-1 0 4 2-3-1 0 3-5 7-5 5-7 2-6 2 0 2 2 e 0 1 1-2 2-8-2-3 1-4 4-4-1-1 3-2 0-1 6 2 0 4-5 8-4 2-2 0 2 3 0 2 2 2 0 3-4 3-2 2 4 2 1 0 2 1 5 8 4 3 4 2 1 4 6 0-3 5-1 5-2 0 1 5 4-3 5 4 4 0 2 3 1-1 3-3 2 0 2 8 6 5 3 4 0 2-2 2 2-3 3 4-1 0-3 5 5 6 2 2 5 2-4-3-1-1-3 1-5 3 0 0-7-2 3-2-3-5-1 0-2-3 1 2 2-6 2-3-4-7 0-3 2-5 1-3-2 5-2 1-2-2-6 3 1 0 2 3 1 1-4-5-5-2 4-2 1 1-4-5 2 2-4 0-3-2-4 2 0 2 4 7 4 8 9 4 2 4 0 4-1 3-2 c-6 a-2 d-6 h-4 9-4 9-1 1 0 6-1 0-2-4 1 7-4 2-2 0-3 6-9 5-3 9-2 8-2 4-5 e-6 h-4 8-2 c-1 7 0 k b 3 4 0 4-5-9-2 0-9-6-2 4 2 4 1 4 1 0 3 6 0 5 1 4 4 3 1 1 8 3 3-1 2 1 h-2 7-3 a-9 4-5 3-6 3-7 0-3-2-7 2-5 1-2 2 2 8-1 7 1 6-2 6-6 9-b 8-e 4-b 0-9 0-7 2 4 0 7-1 6-1 4 1 1-5 c-5 5-3 6-6 7-7 7 2 2 8-1 5 3 5 1 5 0 7-3-2-m 3 1 0-7 1-1-2-6-3 2 3-5-1-9-4-d-3-5-1-a 1-6 0-7-1-7-3-7 0-4 0-5 0-4 1-6 0-6 1 0 1 4-1 4 2 2 0-7-1-3-2-2 1-5 2-8 0-d 7-5 3-3 4-5 2-6-1-6 1-8 1-5 2-2 2-5 3-4 5-a 3-3 a-1 m-c 5-1 1 1-1 7 1 3 2 3 a 9 4 4 3 3 5 3 2 6 0 4 2 3 1 8 4 5 8 2 3 4 5 1 8-2 6-3 2-3 2-1 6-4 7-9 2-5-2-f-1-7 1-5-1-6-2-5-1-9 5-f 3-4 1-7-1-4 1-5 3-3 1-2-2-3-4-3-5 0-2 6-2 3-4 0-1 3-2-1-5-5-5-2-1-1-5 0-1-4-2-3 1-8-3-1-3-4-2 2 0-4-1-6 2-3 0-4 2 1 5-1 5 2 0-5 3 1-2-2-a 0-3 2-5 1 2-3 3-2-5-8 1-3 6-1 2-2 0-3-4 4-3-2-1-6 2-3 1 2 0-5-2-8 3-1 2 0 3-3 3 3 1-3 1-2 8 0 5-1 2 2 0-3-3-6 3-2 4 4 2 0-2-5 6-1 1-5 3 0 5 3 2-2 5 2-2-3 3-2 3 5 2-1 1-3-2-7 2 0 4 5 5-1 4 2 2-4 2 2 a 3 2-4 4 0-3-7 1-5 6 8 4 1 0-2-2-6 2-1 3 3 1 4 3 0 1-4 2 3 3-3 4 4 9 0 a 4 3-2 6 2 5 6 5 2 9 1 d-1 7 2 7 0 7 2 5-3 3-8 1-4-3-9 0-7 4-4 4 4 2 6 5 2 3-2 1-b 4-5 9 7 5 0 7-4 3-5-2-4 7-6 t 5 f 6 3 0 1-b-c-3-4-c-7-3-8-1-5 3-f 0-3-2-3-6-4-3-2-6-5 1-5-4-7-f 3 0 1 4 6 4 2-1-2-5 1-8-2-5 4-2-2-4-5 5-8 2-9 b-8 2-6-1-2-3-2 4-2-5-1 3 1 4-6 1 3-3-3 0-2 4-4-3-2 4-4-3-5-1-1-1 3 0-6-4 0 5-3-3-3 0-2 5-9 3 1-3-3 2-1 3-2 2-2-3-4 1-3-5 2-2 1-6 3-3 2 0 4 3-2-6-2-1-3 2-6 b 0 3 1 3-3 5-4 1-4-6-1 1 2 3-4-1-2 2-6-6-2-2 3 4-1 3 5 6-1 3-2 0-2-5-2 0-5-4 3 4-1 5 2 5-2 0-1-3-3-1-1-2-2 2 5 3-5 1-4-5 0-3 3 0-2-2-3 2-4 1 1 4-2 3-8 0-5 0 0 4-1 2-9 2 2-3-1-2-3 7-3 0-2-5-1 0 1 3-3 2-4 1-5-2 1 2-2 4 3-1-1 3-3 3-3 3-2 1 2-5-4 3 0-1-3 2 2-4 1-3-3 0-3 3-3-1 0 3-3-1-4 2-1-3-2 4-4 0-3 4-1-1-8 1-1-2-7 2 3-6 2-1 1-4-3 1-2 3 0 3-5 7-4 2-1 3 1 2-b 1-5 2 2-4 a-3 0-3 4 0 2-3 2-7-5 9-6-1 2-4 3-1 3-4-3-1-6 1-3-2 0-2 2-3-1-2-3 4 0-2-4-3 0-3 3-6 3-3 3-7-3 5-3-1-3 1-6 6-a 3 3-2 1-4-7 2 0-2 4-6 4-4 0-2-2 2-6 0 1-2-7 2-2 0-4-4-3-1-1-2-2 2-5-5 0-3-4 0 1 4-4 0 1-9 1-1 0-4-5 5-2 0-2 7-3 1 1-1-3-6-5-1 0-3 2 0-4-4-1-3 4 0-1-4 2 0-3-2 1-1-4-7-1-3 5 0-3-3 4 0-5-a 0-2-1-3 5 2-1-3 3 2 0-5-1-4 1-3 4-3 0-2-3-1 1-4 2 0 0-4-1-5-4-2 6-2-3-4-4-2 6 1 2-1-1-3-3 0-2-5 2 0 a 4-5-6-1-4-3-2 0-5 3 1-6-6 1-5-4-8-1-5-4-1-2-3 2-6 0-7 5-9-2-5-2 3 1-c-2 1-1-6-3 5-1-7-2 2 0-f 3-4-4-2-1-6 3-5 3-d 5 1 6-a-1-9 2-3 9 5-7-a-1-9 g-5 1 7 7-5 8 0 7-8-8-e a 4-6-7 7 2 7-o 7 8 4-2 4-g b-9 9-1 1-f a 2-1-8 7-b a-4 2-f g-f 3-f c-h i-9 8 b 8-o-a-9 5-e 2-p-d-e-i-3-6-c-e-9-e 7-b-7-c 7-b-6-2 b-n-l 3 b-h 1-3 c 7 g-d-4-8 j-l 1 a c-7 4 3 b-k y-6 1 e r c c-h g-d g-3 h-5 c-a a-2-5-7 e-i 7-a 9-3 a-9-d-1 9-8 1-1 c-6 3-4 d-7-9-8 5 2 7-6-3-7 g-9 3 c 0-1 9-5-1 3 5-6 2-6-3 0 9-a-3-3-a-5-7 7 k 2 c 3 6-4 4-2-5-4 c-7-1 1 6-8-1-5-9-4 4 2 6-1 8 3 2 5 8 5 2-4 3-2-2-2 f-6 e 1 3-1 6 3 1 0 9 3-1 2 3-1 7-3-1-2-5-2-2 0 4-3-5-6 0 6 3-4 5-4 1 6 1 0 2-4-2-3 0 3 2-4 2 6 2-4 0 3 3-2 1 2 2-1 3 1 2 3-1-3 3-1-2-2 5 5 5 3 2-3 0-3-1 2 3-2-2 3 8-3 2 2 2-1 4 2 5-2 2 0 5 4 0-4 2 0 4 2 2 3 8-1 1 1 5 2 3-6 5 2 0 6 4-1 3 3-2 8-1 3 4-2 2 1 7 5 1 0-3 3-5 5-1 3 1 1 4-2 3 3 1 3 3 1 3 3 3 4 2-3 2 2 3 3-3 5 1 2 5-2 1 7 2 1 2-2 1-7-3-4-6 1 4 5 6-2 1 6 5 1-2 0 4 1 5 0-6 2-1 5 3 1 6 2 3-2-6 1-2 2-1 0 5 4 b 8 4-1 6-2-1-5-7 1 6-4 5-4 1 2 1 b-1 2 1-2 4-4 1-2-3-2 4-4 1-4 4 3 0-3 4-7 6-2 1-5 5-5 0 2 2-3 0 1 3 3 1-4 1-4-2 2 0-1-3-4 1 0 3-2 1 5 5-3 1 6 1 1-4 3-1 8 2-2-4 2 0-3-4 5 2 1 2 3 2 1 4-1 2-4 1-4-2-4 1 0-2-4 1 2 4-1 1 3 2 3 4-4-4 3 6 1 0 0 3-2-1-3 2 1 2-4 0 0-1-5 2-2 3-2 0-4 8 0 4-3 1 0 4-2-5-4 0 0-e 0-3-1 0-1 5-2-2 1-4-4 3 1 7-1 4-1 1 2 3-1 2-3 0 2 3-1 1-5-4 1 3-1 6-5-1 1 3 0 2-4 0 0 2-7-1-2-2-1 5 4 1-2 3-6-2 3 4-5 1-v-4 2 5 2-2 2 4 2 0 2-5 3 2 5 0 2 2 5 0 0 3 2 1 0 2 5 4-5 1 1 1-6 2-6-1-7-3 0 1 a 5 2 1 1 4 1-1 1 3-6-1 3 3 4-1-2 4-2 0 5 3 0 6-2 4-7-6 3 4-1 0 3 6 0 2 1 3-3 2-2-2 3 5 1 0 3 4-2 4-3-2-3 0 0-3 1 1-5-7-1 1 1 3 3 2-1 4-2-2-3 1 a b-3-1-3-5-6-5 1 3 4 3 3 4 5 4 0 4-6-2 2 3-1 2 2 2-3 3-1-3-1 5 5 1 2 7-2 2 2 3-2 3-4 0 1 5-5 3 2 3-2 1 0 5 2 4 2 1 2 6-3-2-4 4 1 6-1 3 0 4-1 5 2 3-3-1-2 2 1 2 0 6-5 0-2 4 0 5-2 1-4 a-2 d-5 7-4 7-2-2 1-4-4 0-4-3-2 3-1-4-4 2-1 2-3-2-2 3-2 0-1-4-4 3-2-1-5 1-4-1-5 0-1 2-2-2-4 1 0 4 3 6-2 3-5-1 0-4-6 2-3 5-3 2-1 3-2 1-3 6-1 8 4 5 0 3 4 5 0 3-5 5-3 6-4 0-8-4-4 1-3 0-6 0-3 3-3 0-6 3-4 0-8-2-6-2-3 1-4 0 2-4 3 2 2-3-2-5 0-5 4-4 2-5-2-3-5-2 1-3 0-4-5-4-2-5-1-4-3-4-4-6-2-5-2-8-3-2 9 4 3 3 4-1 1-4-2-1-2-6-5-4 1-3 3-1 5 2 3-1 2-6-2-9-2-2-5 1-2-3-4-9 0-3-3-2-3-4-4-1-2-3 1-4-4-4-2-4 0-2-1-6-3 0 2-2-4-2 2-5-2-4-2-1 3-3-3 0 2-3-2-3-2 2-1 6-2 0-2-2 0-5 2-4-1-1 0-a-2 2-2-5 1-3-7-2 5-5-3-1-3-4 1-5 3-1-1-3 3-8-1-4 2-3 1-9-2-5 1-3-5-1-6 6-4 0 1-4 2-4 5-6-2-1-2 2-2-2-1 8-3 4-3 2 2-3-2 0 0-3 3 0-2-4-3 3 3-7-5 6-2 0-1 2-1-6 4-5-3-4 2-6-1-2 0-3-2-4 0-2-2-1 3-8-2-4 0-6-3-2 1-4-1-4 4-5 6 0 2 6 2 2-3-9-3-1-4 0-2-2 2-1-2-4-1 3-2 2-3 1-2-4-3-1 0 4-1-1 0-4-4 3-2-6-2 1 1-4 1-5-2-1-3 1-1-5 1-2-3-2 2-7 0 5 2-3-2-5 1-6-2-4 0-5-1 1-2-3 3-a 2-2 3 b 1-b 0-3-3-2-1 2-6 0-3 3 1 b 1 4 3 2 2 5-1 4-5 5-3-2 0-7-1-7-5-4-3 1 2 2 4 2 2 6 0 5-2 2-5-3 6 a 4 1 1 3-2 4 3 5-2 5-5-2 0 5-1 0-1 8-1-1 0 6-1-4 0 7-2-7-1 3 1 5-2 2-3 0 3-3-1-1-4 3-2-2 0 4-3 3-5 0-1-5-2-3-1 1-3-5-2 3-1-6-4 1 4 4 1 3 3 2-3 3 2 2-4 1-1 2-5-1 2 3-3 2-2-2-1 3-2 0-2-1-1 4 2 1 4-2 2 1-7 8-2 1-8-1-1 1 5 1-3-2 5 2 0 4-3 2-5 5-4 1 0 5-6 6-3 2-2 4-3 2-1 2-2-1-3 6 0 2-4-1 0 2-3 0-6 7-1 3-2-1-1 3-4-1-1-2 3-2-3-5-1 7-3 3-1 2-c 2-1 2-2 2-9 0-5-2-1-2-3 2-1-1-3 1-1 2-3 1 0-3 4-3 1 1 1-3-5 3-4 1 2-5-4 5 1-4-2 1-3-1 3-2 3 0 2-2-4 1-5-5 1 6-4 0 0-6-1 6 4 4-8 0-3-3 2-6 3 0 1-3 8-5-4 1-3 3-1-1-2-5 4-2-1-1-4 1 1 6-3 0-3-2-5 0-8-6-3 0-7-5-2-7-7-1-1-3-3 0-6-9-3-9-1-2 2-3 0-7 2-3-1-5 3 4 0-2-4-5 1-4 7 5 0 5 0 5 1-6 4 0 2-3 3 3 2 3 6 5 1-1-3-4 3-5 3-2 k-7-d 2-2 2-6 1-2 2-4 7-2-5 0-2 3-2-2-2-3 1-3-3 0-3 2-3 9-3-5 0 2-5 5-5 4-1 3-4 6-1-6 1-6 4-4 0-1-3 7-1-2-3-1 3-1-2-2 2-2-3-1 2-2 0 2-5 5-4 2 0 2-7 9-4 5-1-2-1-7 2-5 2 2-4 0-5-1 1-1 6-4 9-5 4-2-2-1 2 1 2-3 3-2-6 0-2 2 0 a-3-1-1-5 1-5 0-4-6-2 1 2 3-1 3-3 1-3 4 3-2 3 0 3 4 0 3-5 1-2 0-2 3-2 1 1-3-2-8-1 8-1 3-4 2-2-5 1-7-2 4 0 5-1 0-2-9 0 5-2 1-2-7-2-1-1-7 3-2-2-1 7-9 2-1 1 5 0-3-1-3 4-6 1 5-1 4 0 5-3 3 0 3 4-2 1-6 0-2 1-4 1-1 5 1 2 2-1 3 2 0 1-3 5-1 0-2-4 2-2-2 3-5 3 0 1-3 4 3 2-1 7-6 2-3-5 3-4 4-3 1-2-4 1-1 0-4-1 5-2 2-3 0-3-4-5-3 5-3 1-4 4-2 5 0-1-4 3-6 4-3 9-2-2-4-3 3-4 2 0-2-1-6 3-2 3-5-1-3 4-1 3-5 4-2 3-4 3 0 3 2-3 8 1 2-2 3-1 c 0 6 0-8 3-6-1-4 4-a 2-2 2-4 3-3 6-1 6 1 1-2-9 0 3-4 3-4-2 0-3 3-3 5-4 1-4 5-3 0 0-3 4-5-2 1-4 4-9 4-2 3-2 0-4-4 2 4-5 2 3 1-2 5 1 2-3 3-4-2-2 5-3 5-2 0 1 7-1 6-5 3-3-5 1-2 3 0 1-3-3 2-1-3 1-2-1-3 1-2 3-3-3 1-3 3-1 2-3 1-1-2 1-1 0-3 6-3-5 1 2-3-2-1 3-7 3-4-4 2-6 e-4 5 0 3-5-5 0-3-4 0 3-3-1-1-4-2 0-4-1-2 1-4 5 0-2-4 0-5 3-3 6 7 4 2 4 1 4-5 0-d 2-4-1-1 1-5-4 1 1-4-4 5-3 0 0 6-4 1-3 4-3 1-3 0-2-3-5-6 2 0 4 4-3-5-3-4 3 1-1-2-3 0-5-6 1-2 4 3 2 1 3 3 6 2 1 6 1-1 4 3-3-4 2 1 0-4-3-4-3 0-2-1 1-3 4-2 0-4 4-1 2 1 2-2-2-1-1-2-6 4-2 4-2 1-4-2-1 2-1-2-3-1-2-b 4 2 2-3-5-1 0-6 2-2 3-1 8 5 6 0 1 2 0-4 3-2 5 1-2-2 4-1 2-2 3 1-1 4 5-6 7 1 3-1 7 3 1 4 2-2 2 1-1 4 5-7 4-1 3-7 2 2 6 0 3 2 1 4 4 0 2 8-6 6 6-3 5 3 1 3-2 5 3-4 0-5-3-1-4-8 0-4 3-1 4-1 2-2 4 0 3 3 4 0-5-4 5-4 7-1 4-3-4 2-a 1-2-2-1-8 2-2 1-5 4-6 3-1 2-3-4 2-7 7-3-1 2 3-3 7 2 3 1 4 2 3-3 2-4-2-3 4-9 3-1-2 4-5-5 2-4-1-6-2-5-3 3-4 3-6 1-6-1 0-3 9-3 4-2-2-1 1 2 6-2 2 0 4-3 3-7-1-3-2-2-4-4 4-5-2 3-4-4 4-6 1-1-4-2 4-3 1-6 1-4 4-4 1-4-4-1 1-3 1-2-5-1 1-4-2 1-2 2 0 5 2 1-2-5-4-5 1-2-5 5-3 3-1 1-2 3 0 2 3 1 5 0-6-2-3 8-2 9 1-4-2-i 2-3 3-2 0-2-5 2-2 1 2 1-4-6 0 5-2 4-1 3-2 4 2 1-1 7 3 6-3 1-2 5-1-4 0-4 3-6 0-2-2-5 0-7-4 0-3 a 0-9-4 8 0-1 2 5-1-7-3 3-2-5 1-a 0-3-5 2-5 4-1 3 3 2-1-2-3 3-1-6 1 3-4 5-2 5-8 6-1 9 2 3 4-5 1-1 2 5-2 9-1 1 1-2 a 5-9 5 6 3 0-6-7 b 0 4 3 6-1 3-5 2-1 7 4 2-3-8-2-5 1-3 5-a-3-7 1-3-2-7-1-3 2-4-4 9 0 2-2-f 0-a-1-c 4-3-3 2-5 4 2 4-7 3 1-8-8-4-1-2-5 5-5 4 4 0 3 9 7 0 6 5-8-7-2-1-2 2-6 8 2 2 5 1-6 8-2 3 2-1 9-3 7 5-7 0-5 4 4 1 3 3-2 b 2-d-4-7-9 2-8 5-4 a-5 4 9 7 b 0 6 2-3-4-b-4-6-1-7 4-1 4 4-1-5 7-4 8 3 1 7 5 9 0 7-3 4 1 4 3-8 0-8 4-2 4 3 4-4-6 1-6-2-5-6 3-1-6-8-7-2-a 5-5 0-3-3 7-4 a 0-6-4-d 1 0-5 3-3 a-1 3 4 7-8 7 8 1-8 7 1 2 b 1-9 9 4 7 5 c-4-c 1-4-3 4-7 f-6 9 0 1-5-j 5-5 4-7 0-3-5-g 1 0-5 4-4-6-b f-8 b a 8-7 5 0-4 7 d-7 5 3 5 f 6 2 4 5 6 1-h-e 0-6-a-b 6-8 4 9 8 6-1 8 9 4 4-4-6-2-3-6 a-1-e-3 5-3-9 1-3-9 3-4 e 2 1-4 h-4-f 1-6-9 a-3-3-7 7-4 f 1 1 9 3-4-2-a 9-a 2 5 5-9 8-4 5 d 7 9-6 a c-3 0-8 a-3 m 5 5-5-7-5 8-9-c 6 4-8 d-a j-8-2-5-e 0 0-4 i-e-c-3-i h a 3-7 d-b 5-b b-8 2-c 7-7-c-1-9 9-3 1-6-m c 6-g i-a-6-4 b-p a-7 2-9 7-2 9-f 4 4 3-e b h b 1 2-9 e-8-c 3-7-j-6-8 8-b i-6 8-9 8 3 m-a d-m-k l-7-e e-g-3-j-8 6-2-b j-10 c 4-8-n l-j-f-6 b-w p-k-9-f s-5 7-l 1b-9-1d 0 i-t y-b-c-8 i-d-a-6-p j-1-m 1h-m-w-3 12-h 6 z a-2-2-11-c-d p-b 6 a w-d-1-9 pz 0 m e 15 12 13 l t p 5 1g 9 2 2 q-8 o-y 1a-1e v-z 9-t-4-1b-m-m-1-1a-e-r-n-g 8-d-m-9 6-k-h-2 c-s-s-2-e-p-4 d g a t j 5-b j z a-4 f o a g c g o 2 l-a-b 4 n-f p h z-5 7 b d-7 b 8 f-6 9 k g 6 a i-6 9 f a 8 3 c j 8 m 4 4 7 w-d 4-c-7-g 4-a-f-d-g a-9-6-k-x-6-1-5-l g-4 1-l 8-3 w h g i-1 9 m-2 1j o 5-c v e-7-15-t-1d 4-p l-d n-t p-8 13-1h g g w-5 q s f x-3-16 i-1b 1-s-a-j-m-b-1-j g-1i 5-1n-q-r 2i 0 14 19 8 z-1q e-i 1c t j c w x 8 1g-l c-24 0 1g6|qm xd 5 b 9 4-9 7-8-1-a c-i 3 m 6 d-a 8 1 e a 8 1 e n 9 4 3 o 4 g 5 a 8 r i 4 b 7 7 g 8 9 7 3-7 7 3 a d j-9 2-b-9-b 2 c 1 5 6 6 4 c c 6 e-1 a-8 7-7 9 5 0 6 7 6 0 7-c 7-3 d 3 0-2 e 4 5 2 c 9 2 3 2 8 1 b-4 c-2 4 0 5-2 9-5 2-6 8-4 0-2 5 3 2-6 5-4 0-3-4-7 7 4 0 1 9-8 6-6 0-8 2 b 2-7 5 a 3 9 2 6-2 f-2-2 5 1 b-2 3-d 4-5 7 1 5-9-2-8 6-b 3-5 5-k-6-i 2-a 5-3-5-7-3-6 4-d-8 5 7-s 8-2 7-k-3-3 3-h-a-p 7-3 g-7 d-7 1-h-c 0-5-f 9-c 0-d 9-6 h-c-h r-m e-m 1-e 8 1 9-g h-2 h 4 i-2 2-d c-8 9-h-a b-c 2-9 c-h 0-e-h-k 5 9-6-d-6-d 1-c 8-2-8-b-1 5-a-8-4 9-8 c 0 t-j 6-j-3-q-f 1-e 6 i-i 9-e 12-a 9 7-2-9 5-5-1-8 8-f-6-2 1-d 8-5 2-a-b-7-5 c-m-z b-t 8-5-g-4-1 a-a 0-7 8-9-2-b-9 2 i-o-e 2 i-e-k 7-k i-t-e-h 1-f c-4-9-8-7 e-9-8-l 1i-6-1 7-10-3-c 8-n-2-c 9-b 5-k-j i-n-l h-3-3-8 a-k 4-k-c 1-1-j 6-d-5-9 9-8 8 7 7-j-5-f e-3-4-6 9-o r 9 q-4 i-8 i 2-5 b 2 8-6 a-10 u 4 d-h a d 1-b f y-i a-1 9 4 8-3 h 3 o-3 8 8 3 c-a d-3 h-8 k-a c-4 c|1k az 17 4-v-l s-k-1n-h-10 h-1-15 p-1a 1d w-z-1m q-4 1a 16 d r-g n w w u-17-8-12 f-5 l 16 6-p t-p y 1i-a-17 h-6 g l i-p y 5-5-12 p-6 t 18 p-r-b 12 i-1-8 10 l 1 r m d 12-m 1b-k 7-5 s-1u s-10 y-10 7-p r-r 8-1u-f-19-y-1y 5 15-x 5-q-t-h-3-s-1i 1|mj 144 6 w-i 19 1 e-r-5-2 8-j 1-1m 14-1e 9 g-h-q 6 h-k-m 9-7-g h-c-p 2 d-d e 4 c-q-a-1 m-q 3-g f-9-u 2-1-b-i 0-7-d c-g g-2-k-x 7-8 1r 4-9-7 o-j-u-7 l-b-6-d 8-d s-9 9 i-2-j 7-8 j e 12 0 i 11 c k-5 f-e 5-1 a-j 7 3 p 7 b|16n 1s1-c 29-m-4-m j-a-k 4-1r-e-j 3-e p-3 i-k i 7-2 c|1bs 1xl-1v-14 f-m p-3 m f 29-g-m 19 8 q|19f 10v 3 0 3 5-4 3-2 5-3 3 0 a-2-1-2-6 2-5-5-7 0-2-3-3 0-4-1-2 2-2 2 2 3-2-2-4-5-3-3 0-2-2 a 3-5-6 4-1-1-2-3 1 1-4-2-1-3 2-9-3-8 2-1-6-7-7 3 0 3-3-2-8-4-3 3-2-1-3-4-4-5-1 7 0-6-5-3-1 7 1 4-1 2 3 2-1-2-1 4 0 5-3 0-3-1-3 6 0 1-6-1-3-4 0-5-3 0-1 5 3 9 1 1 0 8-1-2 3-4 1 3 7-2 1-2 3 5-2 1 4-4 1 3 1 3 4 2-4 1-6 3-2 1-2-2-5 1-2 2 3 0 3 3 7-1 5-3-1-2 5 2 0 2-3 2 4 2-6-2-9 0-4-2-6-2 0-5 2 0-3 7-5 7-6 4-2 4 0 3 3 4 0 6 4-3 4-2 6 2 4 2 6-1 6 1 1-3 5-3 4-3-1-3 1-4 4-2 5 1 4 2 2 4 1 3 3 2 6-4 3-9 2-2 1-3 5-1-3-2 2 2 2 5 1 1 1-3 3 2 4-1 2-4 2-3 0-3-3-2 6 2 1 2-2|151 1oz c-g m-4 6-m 5 1l-9 v-a 9-l-j 7-9|1ib u7-3 0-3 3 0 5-4 1-2-1 0 2-3 8 3 0-3 9 2 3 0 2 6 2 0 3-3 0-4 2-4 5 0 2 1 3-7 3 0 1-6 4-2 2 4 0-5 2-1 6 3 2-2 1-3 4-4 3-3-1 3-5 0-3 3-2 1-4-3 2 0-6-2-1-1-7-3-2 1-3 3-3 0-5-1-2-2-8 2-6 8-8 6-b 4-3 3 0 2-6 4-1 0 4 2 4 2-4 0-3 3-1 0 2 2 1 1-2|1nk sl 3 2 1 3-3-2-1 2-4-3-1 3-2 1 0 3-3 3-3 0-3 4-3 3-5 1 2 2-4 2-2-3-3 2-1-2-5 3-5 1-2 3-1 7-3 6 1 3-7 6-2 0-2-6 2 0 0-3 4-5 2 0 3-6-6-2-3-5-4-1-3-2-1-3 3 0-1-3 3 2 1-3 2 0-3-7-5-7 2 1 2-2 3 1 5 7 0-5 5-5 1 3 2 1 1-6 1-1 6-1 6-4 3 4 1-1 3 1 3-3 4 1 9 4 2 3|17m 10i-3 3-a-3-5-3 0 3-2-2-4 0 4-4-2-4-5 0 1 4-2 1 0-7-3-1-2-3 1-7-3 0-2-2 3-2-3-2-2-1 0-2 3 2-4-4-2-1 4-4 3 0 3 3 7-4 6-2 6-2 4 2 4 7-3 3 2 2 2-2 4-2 0-a 1 0 5 8 0 2-3 2 6 8 2 6-2-2-1 2 2 6-1 7-3 4|lg uf-5-7 c-a-d-5 4-m 10-n 3 e-a c 2 f|yn 1tb-j s-w-k q-i|lw v3 m-d 0 g b e b 2-c f-4-d-e 3|16g 1x7 r 9-3 a-1p 0|1fu ve-2 1-2 3 2 2-1 5-4 7 0 3-3 2 1 2-2 4 0 5-1 1-1 6-3 2-1 5-3 a 0 2-2 3-1 7-2 7 0 3-4 9-1 2-2-2-1-5 1-8-1-5 0-7 1-3 9-o 5-2 3-9 5-9 0-7 2-2 1-7 2-3 4-1|sx ns-1 f-3 4-6 y-4-5 5-j-3-8-6 5-2-8-6 2-3-6 k-7-6-3-3-9-7 1 9-c 4 0 1 b|1oz 1w7-f-p-15-q 7-b e g o 6|1m8 rn-6-3 0-3 5 1 d-2 2-4 2-1 3-6 5 2-1 3 2 3 4 0 5 2 0 4 4 4 1 4-1 1-3-1-4 1 1 4-2 1-3-2 2-2-1-1-3 2-3 7-1 2-4 2-5-3 2-2-2-4-1-5-2-4-3-1|1cv u-q d 9-r 10-a|195 11a 2 1-2 3-2 1-7-2-7 3-c-8-7-2-2-2 2-2 2 0 0-3-3-3 1-3 2-2 7-1 5 3 1 3 a 6-1-3 4-2 0-3 3 3 3 5 2 2 1 3|1c4 u-w n 2-l m-c|1bm 122-3 3-3 0 3-2-5-1-4 0-7 7 3-1 0 3-5-1 1-3-3 2-2-1-5-5 2-3 3 0 1-4-4 0 1-2 4-1-1-4-3 1-1-3 4-1 2 1 4-4-1 5 2-1 2 4 3 0 1-3-1-2-3 0-3-5-5 4 0-2 1-4-3 1 2-3 6-2 2 2-2 1 0 4 3 2 6-1 3 2 1 2-5 5 2 5 3 1|1dy p-e-7 c-i n 0|n4 xi-r b 6-h-9-b c-3|15t fd-e 8-g 6-a-4 6-9 e-1-8-4 j-5 1 6|1rt 1ug-9 5-r-c o-c|1jq ob-2 5-3-1 0-3 4-3-3 1-3 2-1-4 1-4-1-1 0 4-2-1 2 6-1 3-2-1 0-3-2 1 1 3 3 3 2-2-1 5 1 3-5 0 1 3-2-4-3 2-2-2-2 2-3-9-2-8 1 0 5-4-1 5 2 5 0-3 2 1 2-5 2-1-3-6-1 3-2-3-1-1 3-4 2 0 1 4 8 0 4 4 1 2 3 1-2 5|1n4 o6 3-1-1 2-4 6-1 6 1 3-2 2-4 4 2 1-2 2-2 1-1-3-2 3-1-4-2 3-3 1 0-8-2-3 3-2 5 0-9-1 2-6 0 3 5-1 3-2 8-1|1a0 a1-j j 6-s 3-c|1dc 10f-1 4 0 2-2 2-4 0-6-3-3-1-5-4 1-2 0-8 3-7 4 5 3 3 3 0 1 2 6 3|p6 14a-f d-9-b 1-9 c 0|l5 j6 2-c l r 0 a|mo z4-a 2-9-f d-8|o9 12o 2-c h-f 1 a-c f|1db q-5-3 c-n d 0|1r8 1va 0 e-7 8-8-m|11f n6 0 c 0 6-3 1 0 2-4 1-2-1-4-6-3-3 3-1 2-2 6-5 1-4 2-2|15b wu-5 1-3-5-3 0 1-4 4-1-1-2 2-6 7-1 3-4 2 3-2 5 0-3-2 2 2 6|195 ta 0 7-5 3-3 0-2-3-3 4-3-2-2-2 1-3 4-4 4-2 2 0 1-4 3 0|qi rh-a 4-8-9 2-a f 5-6 6|1ar 1d 2 i-g h 7-l|lc iu f 5 4 k-b-a|299 ch-c 0-d-f f 1|nv zn-c-3-3-d b-2|zo 1t7-l-7-1-6 d-2|lc um-4 c-h-7 3-6|1k4 1vz-1-c 4-9 a n|l6 vg-1 g-7-1-2-n|n3 y3-d s-5-3 4-e|ss 19t-7 1-8-8 9-5 9 3|143 fx-1-4 f-6 3 8-4 6|16w 10q 2 6-5 2-3-2 0-2-2 1-3-2-1-4 3 2 0-2-1-3-4 0-2-1 1-2-3-1 4-2 4 1 2 3 4 1|1aj 84-j f-6-1 5-a|14q f3 n-f 1 9-4 4|17y 10j 2-6 2-2-2 a-3 7-5 e-2 1-1-5-3-2 3-1 2-7|116 p8 1 6-4 4-2-3-3-1-2-7-1-3 3-6 5 3|11d op 1 7-3 3 2 4-3 0-3 2-1-6-2 1-3-2 0-2 3-1 1-4|23a b4-a-7 1-5 d-2|1nr sg-2 2-4-1-2 1-4-4-3-2 0-2 2 0 2-4 6 0 2 2 1 4|1j9 1tn-9-c a-4 4 k|11k iy-1 6-3 2-7 0-2-3 3-7 6-1|13z gy-8 6-6-4 0-8 7 4 4-9|sx nc 2 a-5 0-2-d 4-9 4 1|1cp 1ka-9-3 6-b b i|1cg 1ky-6-i 3-f 4 i|19s av-7 6-7-2 9-e|10e jz 4-1 c 5-2 2-4 0-3 3-5 2-2-3 3-2-6-1|1a1 10l 1 2 1 3-3 1-5-1-5 2-2 3-5-1 3-5 5-1 0-3-2-2 1-1 3 2|28s bx b-2 3 7 0 9|10y pi 2 4-2 1-1-5-3 0-1 2 0 3-2 3 2 1 0 4-2 2-2-6 1-5 3-4-5-1-1-2 3-5-1-2 2-1 1 2 4 5|11v is-7 8-3-b 2-5 5 0|kx je 6-5 b 7-7 6|10w qn 2 2 0 4-1 5-2 3-3-3-1-4 1-7 2 1-2-6 1-2-1-2 1-2|ln l3-6-f a 5 3 9|18o ck-1 7-b-4 1-9|zc 17n 3 1-2 3-4 0-4-3-4-2-1 2-4-2 0-2 6-2 7 1|10p oe-2 0-2-5 0 3-3-4-1-3 4-1-2-3-1-9 1-1 1 4 3 5 1 5-2 1 2 3|1ey 1nb 0-5 m 5-c 3|lu kd-9-9-1-7 b 4|19a 9f-7-3 3-8 7-1|18d vd 0 3-6 0 1 3-2 5-2 0-2-3-3-1-1-2 4-3 4-1|1a2 7z-b 5 9-d 5-8|18i 11x-5-1-4 1-1-3-2 0-1-1 1-4 4-2 5 3|1pj b2-8 8-3-7 c-6|192 tp-1 4-1-2-2 4-3 3-3-2-1-6 1-2 6 0 3-1|10g 14p-2 4-3 4-3 0-1-2 1-4 3-4 2-4 2 0|qa rw-7 1-6-9 9-2|152 ge-7 4-7-7 6 0 2-5|185 bi 3-6 8 6-6 6|10i lv 1 5-1 3-3 3-1-4-3 4 0-9 1-1 2 3-1-6 1 0 1 6 1-3|1in tv-2 2-2-1-5 4 1 2-2 3-2-2-2-3 2-5 6-2 1 2|17s bn 2-8 c-5 3 0|14l gj-8 1-4-4 7-6|1nr rd-1 2-5 1-2-1-3 0-2-4 3-2 4 1 3 0|12w hn 3 5-b 4 1-8|t1 n5 2-b 5-4 3 4|17l yn 0-2-3-2 2-4 1 5 2 1 1 5-1 5-2 3-2-2-1-5|1lz o2-7-3-2-2 2-3-2-3 2-2 3 2 2 5-2 0 4 3|ss 1iq-2 6-9-g 8 4|1ji oq 3-3 3 1 1 2 2 5-2 3-1-2-2 1 0-3-4-2|14s 10u 4 2 a-1-1 1-6 0-3 1-6 0 0 8-1-1 1-a 3-a 2-2 0 4-3 3|1cv 1ky d e 9 6-5 2|17f 10v 3 4-6 1-8-8 0-3 5 4 2 2 2-1 1 3|1j2 oe-1 4-3-4 0 5-2 1-1-5 1-4 2-3 2 1|10i nh 3 3 6 2 2 3 0 4-3 2 0-4-3-2-1-3-2 0|1hn o4-4-4-3-2-1-4 1-9 1 2 2 5-2-1 3 8 2-1|1a8 zb-5 4-2-4 1-3 3-4|1m5 o3 6 0 3 2 1 2-4 1-3-2-1 2-4-1 0-3|rp 1ci 0 4-9-1-1-4|148 gq-6 6-4-3 2-4|18i ce-6-4 6-6 2 3|1hr q6-2 0 0 3-2 3-2-6 4-5 2-1 2 2|1l7 ge-6 5-6-8 8 2|1lo oe 5 0 1 2-6 5-2 0 0-5|193 aw-9 6-2-1 3-6|nt yw-4-a 5 3 3 5|128 il-b 0-3-3 8-1|114 140 7-1-2 1-4 1 1 1-6 2-7 3-1-3 4-2 6-1|10y or-2 5-3-2-1-2 2-7|10r jp-2 6-4-1 1-3-3-6|12z hd-1 8-6-5 1-3|151 116 2 2-1 4-5-1-3-2 2-2|1hh qq-1-2-2-1 5 0 7 3-3 3|1m6 g9-3-1 0-6 8 1|1gk rm-3-3 0-3 2-9 2 6|1hk r5-2 4-1 3-2 1-2-3 2-4 4-3|1l8 nh 3 1 0 4-2 2-4-4 0-3|1h4 ht-6-2 3-5 4 1|1ld oj 1-2 4-1 2 2-2 2 0 2-5 1-1-2 3 0|11y qp-2 3-4 1-2-4 3-2|tb nd-6 3-2-6 5 0|vf 188-1 2-5 0-1-6|1l4 g5-4-4 6-3 1 3|11f 13y a-1 2 1-4 1-5 0-3 2-2-2|1ug o6-4 1-4-4 3-2|14r gh-6 0-1-5 3 0|1mi or 0-3 2 2 0 6-4-2-1-4 1-1|14y zv-1 1-3-3-1-6 2-1 0 2 2 1 0 3|1n1 es-4 5-3-4 5-3|11j r3-1 4-8-5 2-1|108 m9-1 4-3-4 0-3 2-2|10h mp-7-6 1-2 4 1|15k 11o-3 4-3 1-1-3 3-2|1ju ol-1 5-3-2 1-6 1 4 0-3|1l3 mm 1-3-3-3 3-2 3 4-2 2-1 3|1i7 pf-5-1 3-6 2 2|1qk oa-3-2 1-3 5 4-3 4-1-1|r6 qn-3 6-4-1 1-3|1m3 oe-3 2 0 3-3-1 0-2 4-4|1mh o2-3 0 1-2 6 2-1 2-4 1|1hr qg 3 1 2 3-3 3|1jt oy 3-4 4 1-1 3|1h5 rd-1 3-2-1-2 1 3-5 5 0|18l 12u 1-1 3-2 2 0-2 4|1h4 qf 5 1-2 3-2 0-2-2|1he rf-3 3 1 2-4 2 0-4|123 13v 4-1 1 1-8 3-1-1|188 r6-2 5-2-1 0-4|115 qv 0 4-4-4 1-3|1im sw-3 3-2-1-1-4|1l6 oc 3 3-1 2-6-3|1k9 os-2 3-3-1 1-3|11d it-2 0 7-4-1 4|1rs nr 3 2-4 2-2 2-1-3 2 0|18r wu 1-2 6-1-4 4|10d na 0 4-2 0-1-7|1hv oc 4 5-3 1-2-2|158 11m-1 4-3 1-1-3|1l1 nm 0-5 3 3 1 4|1ky h4-2-3 1-4 3 4|10f 14h 4-6 3 0-6 6|1k0 o8 1 1-3 5 0-4-2-1|1og ti 0-3 3 0 0 2-2 3|14t 11f-1 2-3-4 2-2|1sb os-1 2-2-7 1 0|1n6 oo-4 0 1-2 3-1|1m9 ob 3-2 1 3-3 3|1uc nd-1 2-2-2 1-4|1fh t0-2-5 3-1-1 3 2 2|1l0 nb 2-3 1 3 0 3|12u 13n-6 3-1-2 6-2|1i7 pt-3 1-1 3-2-2 4-4|1u8 o2-1 1-4-4 3 0|1md nz-5 2-1-2 5-2|13b 13e 7 0-2 1-5 1|10c ki 2-2 2 6-3-2|1tf ow-4 1 0-1 0-3|1mg od 0 3-3 2 0-3|1n4 oq 1 0-2 5-1-4|1ly o6-3 0-1-2 4 0|1hz qo-2 3-2-1 1-3|1ki ob-1-1-1-4 3 2|11b is-3 0-1-3 4 1|1e3 y6-2 3-2-3 1-1|1i1 pw-4 2 4-5 3-1|17z r7-2 0 0-3 3-1|1p6 pw 1 4-1 1-2-3|1ll nq 1-5 2-1 1 1|1as 11j 0 5-2 2 2-8|1li o9-1 3-1-1 0-3|13u 13b 1 1-5 1-1-2|13y 13a 2-1 4 1-5 2|1ke o3 0-2 1-3 2 2|12x 13i 2-1 6 0 2 0|1k4 os-2 0 0-2 3-1|1hw qv-4 3 0-1 1-2|1k0 or 2-1-2 4-2-1|1i4 qb-1 2-2-1 2-2|1l5 nx 1 3-2-1 0-3|1m9 nx-4 3 1-3|1nl u9 0 1-2-1 0-2|1l8 lv-2 0 0-1 1-3|1m0 ol-1 1-3-1 2-2|1kc ok-1 2-1-2 0-2|1of oz-1 1-3 0 2-2|1mm p7 0 1-3 1-1-1|1kk p3 0-1 1-1 1 3|1fj t2 0 2-1 0-1-2|1kc ob 1 2-1 1-1-1|1kp p1 0 2-3-3 4 0|1le ko-1 1-2-1 1-1|1qt oc 2 0-1 2-1 0|18s 12m 4-1-3 2-1 2|1i5 qg-1 0-1-2 1-1|14i 13e 0-1 3 1-2 1|1ku np 0 2-1-2 1-1|1l2 mp 0 3-3-3 1 1"}})();
/* Seven years abroad: a sea chart at night, and a sun that sails the route.
   JJ.map(el, abroad) → {destroy()}. Needs JJ.land (land.js). Logos come from JJ.img[name] = {src, ar}, if there.
   The coast is drawn once and only moved after that. One small canvas on top carries the sun and its trail.
   The clock is the frame's own time, so a page that is hidden or scrolled away simply waits. */
(function(){
  var JJ = window.JJ = window.JJ || {};
  var EMBER = '255,122,31', WARM = '255,176,120', FOAM = '232,239,241', DEEP = '#0e1b22';
  var TOUR = 9, REST = .34, WAKE = .42;            // seconds: whole route, each stop, length of the bright wake

  function make(tag, cls, text){
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
  function smooth(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function merc(lat){ return Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)); }

  /* ── the chart ── */
  var shores;
  function readLand(){
    if (shores || !JJ.land) return shores;
    shores = JJ.land.d.split('|').map(function(s){
      var v = s.match(/-?[0-9a-z]+/g), p = [], x = 0, y = 0;
      for (var i = 0; i < v.length; i += 2){ x += parseInt(v[i], 36); y += parseInt(v[i + 1], 36); p.push(x, y); }
      return p;
    });
    return shores;
  }
  function place(c){                                // a city in the units of the land file
    var L = JJ.land || {west: 0, north: 70, k: 1};       // no land file: the words and the years still stand
    return {x: (c.lon - L.west) * Math.PI / 180 * L.k, y: (merc(L.north) - merc(c.lat)) * L.k};
  }
  function trace(g, s, ox, oy){
    g.beginPath();
    readLand().forEach(function(p){
      g.moveTo(p[0] * s + ox, p[1] * s + oy);
      for (var i = 2; i < p.length; i += 2) g.lineTo(p[i] * s + ox, p[i + 1] * s + oy);
      g.closePath();
    });
  }
  /* Depth lines: the coast stroked wide in the line's tone, then a hair narrower in the water's tone. */
  function drawChart(g, s, ox, oy, w, h, u){
    g.fillStyle = DEEP; g.fillRect(0, 0, w, h);
    g.lineJoin = 'round';
    trace(g, s, ox, oy);
    [[25, '#1c2d36', '#0f1e26'], [14, '#21343d', '#11232a'], [6, '#273b44', '#142830']].forEach(function(b){
      g.lineWidth = (b[0] * 2 + 1.5) * u; g.strokeStyle = b[1]; g.stroke();
      g.lineWidth = b[0] * 2 * u; g.strokeStyle = b[2]; g.stroke();
    });
    g.fillStyle = '#1f323b'; g.fill();
    g.lineWidth = 1 * u; g.strokeStyle = '#4b616b'; g.stroke();
  }
  /* The same coast as the sun shows it. Only a round patch of it is ever seen. */
  function drawLit(g, s, ox, oy, u){
    g.lineJoin = 'round';
    trace(g, s, ox, oy);
    g.fillStyle = 'rgba(' + EMBER + ',.1)'; g.fill();
    g.lineWidth = 1.5 * u; g.strokeStyle = 'rgba(' + WARM + ',.95)'; g.stroke();
  }
  function glow(size, stops){                       // a soft light with a little grain, so that the dark never bands
    var c = make('canvas'), g = c.getContext('2d'), r = size / 2, f, d, i, n;
    c.width = c.height = size;
    f = g.createRadialGradient(r, r, 0, r, r, r);
    stops.forEach(function(s){ f.addColorStop(s[0], s[1]); });
    g.fillStyle = f; g.fillRect(0, 0, size, size);
    d = g.getImageData(0, 0, size, size);
    for (i = 3; i < d.data.length; i += 4) if (d.data[i]){ n = d.data[i] + (Math.random() - .5) * 5; d.data[i] = n < 0 ? 0 : n; }
    g.putImageData(d, 0, 0);
    return c;
  }

  /* ── the route: four arcs as one long line, measured in land units ── */
  function layRoute(points){
    var line = [], stops = [0], len = 0, k, i, a, b, dx, dy, d, cx, cy, t, x, y, last;
    for (k = 0; k < points.length - 1; k++){
      a = points[k]; b = points[k + 1]; dx = b.x - a.x; dy = b.y - a.y; d = Math.hypot(dx, dy);
      var bow = d * (d < 500 ? .30 : .2);           // every arc leans outwards, so the four make one shape
      cx = (a.x + b.x) / 2 - dy / d * bow * points.side; cy = (a.y + b.y) / 2 + dx / d * bow * points.side;
      for (i = k ? 1 : 0; i <= 44; i++){
        t = i / 44;
        x = (1 - t) * (1 - t) * a.x + 2 * t * (1 - t) * cx + t * t * b.x;
        y = (1 - t) * (1 - t) * a.y + 2 * t * (1 - t) * cy + t * t * b.y;
        if (last) len += Math.hypot(x - last.x, y - last.y);
        line.push(last = {x: x, y: y, at: len});
      }
      stops.push(len);
    }
    return {
      line: line, stops: stops, len: len,
      point: function(p){
        p = clamp(p, 0, len);
        var lo = 0, hi = line.length - 1, m;
        while (hi - lo > 1){ m = lo + hi >> 1; if (line[m].at > p) hi = m; else lo = m; }
        var A = line[lo], B = line[hi], f = B.at > A.at ? (p - A.at) / (B.at - A.at) : 0;
        return {x: A.x + (B.x - A.x) * f, y: A.y + (B.y - A.y) * f, i: lo};
      }
    };
  }

  /* ── the places studied ── */
  function studied(abroad){
    var box = make('div', 'map-studied'), list = make('ul', 'map-places');
    box.appendChild(make('h3', '', abroad.studiedTitle));
    abroad.studied.forEach(function(s){
      var li = make('li'), where = make('p', 'map-where', s[0]), img = JJ.img && JJ.img[s[3]], logo;
      where.appendChild(document.createTextNode(' '));
      where.appendChild(make('span', '', s[1]));
      li.appendChild(where);
      li.appendChild(make('p', 'map-what', s[2]));
      if (img){
        logo = make('span', 'logo');
        logo.setAttribute('aria-hidden', 'true');
        logo.style.setProperty('--src', 'url("' + img.src + '")');
        logo.style.setProperty('--ar', img.ar);
        li.appendChild(logo);
      }
      list.appendChild(li);
    });
    box.appendChild(list);
    return box;
  }

  JJ.map = function(el, abroad){
    var top = make('div', 'map-top'), text = make('div', 'map-text'), stage = make('div', 'map-stage'),
        sea = make('canvas'), water = make('div', 'map-sea'), fade = make('div', 'map-fade'), over = make('canvas', 'map-route'),
        list = make('ol', 'map-stops'), g = over.getContext('2d'), still = window.matchMedia('(prefers-reduced-motion: reduce)'),
        lit = make('canvas'), patch = make('canvas'), pg = patch.getContext('2d'), halo, falloff, dead = false;

    el.classList.add('map');
    text.appendChild(make('h2', '', abroad.title));
    text.appendChild(make('p', 'map-lead', abroad.lead));
    text.appendChild(make('p', 'map-body', abroad.body));
    sea.setAttribute('aria-hidden', 'true'); over.setAttribute('aria-hidden', 'true');
    water.appendChild(sea);
    [water, fade, over].forEach(function(n){ stage.appendChild(n); });

    /* The route: it leaves from the last stop, which is home, and ends there. */
    var legs = abroad.legs, home = legs[legs.length - 1].to, byName = {};
    var cities = abroad.cities.map(function(c){
      var n = make('div', 'map-city' + (c.site ? ' is-site' : '')), p = place(c);
      n.appendChild(make('b', '', c.name));
      if (c.caption) n.appendChild(make('span', '', c.caption));
      stage.appendChild(n);
      return byName[c.name] = {name: c.name, site: !!c.site, x: p.x, y: p.y, el: n, dx: 0, dy: 0};
    });
    var points = [byName[home]].concat(legs.map(function(l){ return byName[l.to]; })), turn = 0;
    points.forEach(function(a, i){ var b = points[(i + 1) % points.length]; turn += a.x * b.y - b.x * a.y; });
    points.side = turn > 0 ? -1 : 1;
    var route = layRoute(points), last = legs.length;

    var buttons = legs.map(function(l, i){
      var li = make('li'), b = make('button', 'map-stop'), w = make('span', 'map-stop-to');
      b.type = 'button';
      b.appendChild(make('span', 'map-stop-year', l.year));
      b.appendChild(document.createTextNode(' '));
      w.appendChild(document.createTextNode(l.to));
      if (l.who){ w.appendChild(document.createTextNode(' ')); w.appendChild(make('small', '', l.who)); }
      b.appendChild(w);
      b.addEventListener('click', function(){ go(i + 1); });
      li.appendChild(b); list.appendChild(li);
      return b;
    });
    points.slice(0, last).forEach(function(c, i){ c.el.addEventListener('click', function(){ go(i || last); }); });

    top.appendChild(text); top.appendChild(stage); top.appendChild(list);
    el.appendChild(top); el.appendChild(studied(abroad));

    /* ── state ── */
    var pos = 0, seen = 0, veil = 1,                // where the sun is, how far the trail reaches, how bright the trail is
        plan = null, whole = false, begun = false, near = false, frame = 0, before = 0, speed = 0, now = 0,
        view = null, cam = {x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0};

    function mark(i){
      now = i;
      buttons.forEach(function(b, k){ if (k + 1 === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      cities.forEach(function(c){ c.el.classList.toggle('is-now', i > 0 && c === points[i]); });
    }

    /* ── plans: each one says where the sun is after t seconds ── */
    function tour(){
      var legsLen = [], sum = 0, i, t = .5, run = TOUR - .5 - REST * (last - 1), parts = [];
      for (i = 0; i < last; i++){ legsLen.push(Math.pow(route.stops[i + 1] - route.stops[i], .62)); sum += legsLen[i]; }
      for (i = 0; i < last; i++){
        var d = run * legsLen[i] / sum;
        parts.push({t: t, d: d, a: route.stops[i], b: route.stops[i + 1]});
        t += d + REST;
      }
      var fresh = seen > 0;
      pos = 0; whole = false; if (!fresh) seen = 0;
      return function(t){
        if (fresh){                                 // a second look: the old trail fades before the sun leaves
          veil = 1 - clamp(t / .6, 0, 1);
          if (t < .6) return true;
          fresh = false; seen = 0; veil = 1;
        }
        for (var i = 0; i < parts.length && t >= parts[i].t; i++){
          pos = parts[i].a + (parts[i].b - parts[i].a) * smooth((t - parts[i].t) / parts[i].d);
          if (now !== i + 1 && t >= parts[i].t + parts[i].d * .8) mark(i + 1);   // a year is said when the sun gets there
        }
        seen = Math.max(seen, pos);
        return t < parts[last - 1].t + parts[last - 1].d;
      };
    }
    function sail(i){
      var a = pos, b = route.stops[i], L = route.len;
      if (whole){                                   // the route is a ring now: take the shorter way round
        if (i === last) b = 0;
        a = a % L; b = b % L;
        if (b - a > L / 2 + 1) a += L; else if (a - b > L / 2 + 1) b += L;
      }
      var d = Math.abs(b - a), time = .8 + 1.9 * Math.sqrt(d / L);
      mark(i);
      if (d < 1) return null;
      return function(t){
        var p = a + (b - a) * smooth(t / time);
        pos = whole ? (p + L) % L : p;
        seen = Math.max(seen, whole ? L : pos);
        if (!whole && t >= time && i === last) whole = true;
        return t < time;
      };
    }
    function start(p){ plan = p && {at: p, t: 0}; wake(); }
    function finish(){
      plan = null; begun = whole = true; veil = 1; pos = seen = route.len; speed = 0; mark(last); aim(true); draw();
    }
    function go(i){
      if (still.matches){ begun = whole = true; seen = route.len; pos = route.stops[i]; mark(i); aim(true); draw(); return; }
      var home = i === last && whole && !plan && (pos < 1 || pos > route.len - 1);
      begun = true; veil = 1;
      start(home ? tour() : sail(i));
    }

    /* ── size ── */
    function size(){
      if (dead) return;
      var w = stage.clientWidth, h = stage.clientHeight, i;
      if (!w || !h || !JJ.land) return;
      var beside = getComputedStyle(text).position === 'relative', R = stage.getBoundingClientRect(), T = text.getBoundingClientRect();
      var left = beside ? T.right - R.left + 20 : 0, room = w - left, dpr = window.devicePixelRatio || 1;
      var xs = cities.map(function(c){ return c.x; }), ys = cities.map(function(c){ return c.y; });
      route.line.forEach(function(p){ xs.push(p.x); ys.push(p.y); });
      var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
      var pad = beside ? [Math.max(92, h * .115), 96, Math.max(92, h * .115), 40] : [Math.max(58, h * .125), 36, Math.max(74, h * .155), 26];     // top, right, bottom, left: room for the names
      var s = Math.min((room - pad[1] - pad[3]) / (x1 - x0), (h - pad[0] - pad[2]) / (y1 - y0));
      var ox = left + pad[3] + (room - pad[1] - pad[3] - (x1 - x0) * s) / 2 - x0 * s;
      var oy = pad[0] + (h - pad[0] - pad[2] - (y1 - y0) * s) / 2 - y0 * s;
      view = {w: w, h: h, s: s, ox: ox, oy: oy, left: beside ? Math.max(0, left - 180) : 0, cx: ox + (x0 + x1) / 2 * s, cy: oy + (y0 + y1) / 2 * s, big: beside};

      /* the chart, with a margin so that it can drift */
      var m = view.m = Math.round(Math.max(w, h) * .09), cw = w + 2 * m, ch = h + 2 * m;
      var q = Math.min(dpr, 3, Math.sqrt(6.5e6 / (cw * ch)));
      sea.width = Math.round(cw * q); sea.height = Math.round(ch * q);
      sea.style.width = cw + 'px'; sea.style.height = ch + 'px'; sea.style.left = sea.style.top = -m + 'px';
      sea.style.transformOrigin = (view.cx + m) + 'px ' + (view.cy + m) + 'px';
      drawChart(sea.getContext('2d'), s * q, (ox + m) * q, (oy + m) * q, sea.width, sea.height, q);
      /* the lit coast is needed only near the route */
      view.lq = Math.min(q, 2); view.lx = view.left - m;
      lit.width = Math.round((w - view.left + 2 * m) * view.lq); lit.height = Math.round(ch * view.lq);
      drawLit(lit.getContext('2d'), s * view.lq, (ox - view.lx) * view.lq, (oy + m) * view.lq, view.lq);
      if (view.r !== (beside ? 230 : 130)){
        view.r = beside ? 230 : 130;
        halo = glow(view.r * 2, [[0, 'rgba(' + EMBER + ',.62)'], [.07, 'rgba(' + EMBER + ',.36)'], [.18, 'rgba(' + EMBER + ',.15)'], [.42, 'rgba(' + EMBER + ',.045)'], [1, 'rgba(' + EMBER + ',0)']]);
        falloff = glow(view.r * 2, [[0, 'rgba(0,0,0,1)'], [.3, 'rgba(0,0,0,.7)'], [.7, 'rgba(0,0,0,.16)'], [1, 'rgba(0,0,0,0)']]);
      }
      patch.width = patch.height = Math.round(view.r * 2 * view.lq);
      view.q = Math.min(dpr, 3, Math.sqrt(3.4e6 / ((w - view.left) * h)));
      view.up = beside ? 100 : 64;                    // the light may reach a little past the chart
      over.width = Math.round((w - view.left) * view.q); over.height = Math.round((h + 2 * view.up) * view.q);
      over.style.width = (w - view.left) + 'px'; over.style.height = h + 2 * view.up + 'px'; over.style.left = view.left + 'px'; over.style.top = -view.up + 'px';
      fade.style.setProperty('--from', (view.left ? view.left - 40 : 0) + 'px');
      names();
      aim(true); draw();
    }

    /* Names: eight places round each mark, and the one that is free of the route, the frame and the other names wins. */
    function names(){
      var coast = [], v = view, gap = v.big ? 20 : 15, taken = [], track = route.line.map(function(p){ return [p.x * v.s + v.ox, p.y * v.s + v.oy]; });
      var spots = cities.map(function(c){ return [c.x * v.s + v.ox, c.y * v.s + v.oy]; });
      readLand().forEach(function(p){
        for (var i = 0; i < p.length; i += 2){ var x = p[i] * v.s + v.ox, y = p[i + 1] * v.s + v.oy; if (x > 0 && x < v.w && y > 0 && y < v.h) coast.push([x, y]); }
      });
      cities.map(function(c, i){ return i; }).sort(function(a, b){ return cities[a].site - cities[b].site; }).forEach(function(i){
        var c = cities[i], w = c.el.offsetWidth, h = c.el.offsetHeight, X = spots[i][0], Y = spots[i][1], best = null;
        [[1, 0], [-1, 0], [0, -1], [0, 1], [.8, .8], [.8, -.8], [-.8, .8], [-.8, -.8]].forEach(function(o, k){
          var dx = o[0] * gap + (o[0] > 0 ? 0 : o[0] < 0 ? -w : -w / 2), dy = o[1] * gap + (o[1] > 0 ? -h * .1 : o[1] < 0 ? -h * .9 : -h / 2);
          if (!o[0]) dx = clamp(X + dx, v.left + 14, v.w - w - 14) - X;      // above or below: slide in from the edge
          var a = X + dx, b = Y + dy, cost = k * .6, e = 7;
          track.forEach(function(p){ if (p[0] > a - e && p[0] < a + w + e && p[1] > b - e + 4 && p[1] < b + h + e - 4) cost += 4; });
          coast.forEach(function(p){ if (p[0] > a && p[0] < a + w && p[1] > b && p[1] < b + h) cost += .12; });
          spots.forEach(function(p, n){ if (n !== i && p[0] > a - 10 && p[0] < a + w + 10 && p[1] > b - 8 && p[1] < b + h + 8) cost += 400; });
          taken.forEach(function(t){ if (a < t[2] + 10 && a + w > t[0] - 10 && b < t[3] + 4 && b + h > t[1] - 4) cost += 900; });
          var out = Math.max(0, 14 - a + v.left, a + w + 14 - v.w, 14 + v.h * .06 - b, b + h + 14 + v.h * .04 - v.h);
          cost += out * 60;
          if (!best || cost < best.cost) best = {cost: cost, dx: dx, dy: dy, box: [a, b, a + w, b + h]};
        });
        c.dx = best.dx; c.dy = best.dy; c.w = w; c.h = h; taken.push(best.box);
      });
    }

    /* ── the view leans towards the sun, and comes back when it is home ── */
    function aim(jump, dt){
      if (!view) return false;
      var p = route.point(pos), sx = p.x * view.s + view.ox, sy = p.y * view.s + view.oy;
      var away = begun && now !== last && now ? 1 : 0;
      var want = {x: (view.cx - sx) * (view.big ? .13 : .1) * away, y: (view.cy - sy) * .075 * away, z: .075 * away}, W = 1.7, moving = false;
      ['x', 'y', 'z'].forEach(function(k){
        var u = 'v' + k;
        if (jump){ cam[k] = want[k]; cam[u] = 0; return; }
        cam[u] += (W * W * (want[k] - cam[k]) - 2 * W * cam[u]) * dt;
        cam[k] += cam[u] * dt;
        var fine = k === 'z' ? .0001 : .04;
        if (Math.abs(want[k] - cam[k]) > fine || Math.abs(cam[u]) > fine) moving = true;
      });
      return moving;
    }

    /* ── one picture ── */
    function draw(){
      if (!view) return;
      var v = view, z = 1 + cam.z, q = v.q, i, n, a, b;
      function X(x){ return (x * v.s + v.ox - v.cx) * z + v.cx + cam.x - v.left; }
      function Y(y){ return (y * v.s + v.oy - v.cy) * z + v.cy + cam.y; }
      sea.style.transform = 'translate3d(' + cam.x.toFixed(3) + 'px,' + cam.y.toFixed(3) + 'px,0) scale(' + z.toFixed(5) + ')';
      cities.forEach(function(c){
        c.el.style.transform = 'translate3d(' + clamp(X(c.x) + v.left + c.dx, 12, v.w - c.w - 12).toFixed(2) + 'px,' + (Y(c.y) + c.dy).toFixed(2) + 'px,0)';
      });
      g.setTransform(q, 0, 0, q, 0, v.up * q);
      g.clearRect(0, -v.up, v.w, v.h + 2 * v.up);
      var sun = route.point(pos), sx = X(sun.x), sy = Y(sun.y), r = v.r;

      /* the light on the water and on the coasts near the sun */
      g.drawImage(halo, sx - r, sy - r, r * 2, r * 2);
      var lq = v.lq, side = r * 2 / z, fx = (sx + v.left - cam.x - v.cx) / z + v.cx, fy = (sy - cam.y - v.cy) / z + v.cy;
      pg.globalCompositeOperation = 'copy';
      pg.drawImage(lit, (fx - side / 2 - v.lx) * lq, (fy - side / 2 + v.m) * lq, side * lq, side * lq, 0, 0, patch.width, patch.height);
      pg.globalCompositeOperation = 'destination-in';
      pg.drawImage(falloff, 0, 0, patch.width, patch.height);
      var k = patch.height / (r * 2), T = (r - sy) * k, soft = pg.createLinearGradient(0, T, 0, T + v.h * k);   // it ends where the chart ends
      soft.addColorStop(0, 'rgba(0,0,0,0)'); soft.addColorStop(80 / v.h, '#000'); soft.addColorStop(1 - 90 / v.h, '#000'); soft.addColorStop(1, 'rgba(0,0,0,0)');
      pg.fillStyle = soft; pg.fillRect(0, 0, patch.width, patch.height);
      g.drawImage(patch, sx - r, sy - r, r * 2, r * 2);

      /* the trail that stays */
      var line = route.line, end = route.point(seen), w = v.big ? 1.8 : 1.6;
      if (seen > 0 && veil > 0){
        g.lineJoin = g.lineCap = 'round';
        g.beginPath(); g.moveTo(X(line[0].x), Y(line[0].y));
        for (i = 1; i <= end.i; i++) g.lineTo(X(line[i].x), Y(line[i].y));
        g.lineTo(X(end.x), Y(end.y));
        [[7, EMBER, .07], [3.2, EMBER, .15], [1, WARM, .9]].forEach(function(l){
          g.strokeStyle = 'rgba(' + l[1] + ',' + l[2] * veil + ')'; g.lineWidth = w * l[0]; g.stroke();
        });
      }
      /* the bright wake behind the sun, as long as it is fast */
      var tail = clamp(speed * WAKE, -route.len * .16, route.len * .16);
      if (Math.abs(tail) > 2){
        var way = [], ax, ay, dl, ww;
        for (i = 0, n = 18; i <= n; i++){
          a = pos - tail * (1 - i / n);
          if (whole) a = (a + route.len) % route.len;
          else if (a < 0) continue;
          a = route.point(a); way.push([X(a.x), Y(a.y), i / n]);
        }
        if (way.length > 2){                        // one tapered shape, thin at the back and as wide as half a sun in front
          n = way.length - 1;
          var edge = [], fire = g.createLinearGradient(way[0][0], way[0][1], way[n][0], way[n][1]);
          fire.addColorStop(0, 'rgba(' + WARM + ',0)'); fire.addColorStop(.55, 'rgba(255,196,146,.5)'); fire.addColorStop(1, 'rgba(255,214,172,1)');
          for (i = 0; i <= n; i++){
            a = way[Math.max(0, i - 1)]; b = way[Math.min(n, i + 1)];
            ax = b[0] - a[0]; ay = b[1] - a[1]; dl = Math.hypot(ax, ay) || 1; ww = w / 2 + way[i][2] * way[i][2] * (v.big ? 2.4 : 1.8);
            edge.push([way[i][0] - ay / dl * ww, way[i][1] + ax / dl * ww]);
            edge.unshift([way[i][0] + ay / dl * ww, way[i][1] - ax / dl * ww]);
          }
          g.fillStyle = fire; g.beginPath();
          edge.forEach(function(e, k){ if (k) g.lineTo(e[0], e[1]); else g.moveTo(e[0], e[1]); });
          g.closePath(); g.fill();
        }
      }
      /* the marks */
      cities.forEach(function(c){
        var x = X(c.x), y = Y(c.y), m = c.site ? 2.2 : v.big ? 4 : 3.4;
        if (c.site){ g.fillStyle = 'rgba(' + FOAM + ',.6)'; g.beginPath(); g.arc(x, y, m, 0, 7); g.fill(); return; }
        g.fillStyle = DEEP; g.strokeStyle = 'rgba(' + FOAM + ',.92)'; g.lineWidth = 1.5;
        g.beginPath(); g.arc(x, y, m, 0, 7); g.fill(); g.stroke();
      });
      /* the sun */
      var R = v.big ? 10 : 8, f = g.createRadialGradient(sx, sy, 0, sx, sy, R);
      f.addColorStop(0, '#ffb066'); f.addColorStop(.55, '#ff8a35'); f.addColorStop(1, '#ff7a1f');
      g.fillStyle = f; g.beginPath(); g.arc(sx, sy, R, 0, 7); g.fill();
    }

    /* ── frames ── */
    function wake(){ if (!frame && near && !dead){ before = 0; frame = requestAnimationFrame(tick); } }
    function tick(t){
      frame = 0;
      if (dead || !near) return;
      var dt = before ? clamp((t - before) / 1000, 0, .05) : 0, p = pos, moving;
      before = t;
      try {
        if (plan){ plan.t += dt; if (!plan.at(plan.t)){ plan = null; if (pos >= route.len - 1) whole = true; } }
        if (dt){
          p = pos - p; if (Math.abs(p) > route.len / 2) p -= Math.sign(p) * route.len;
          if (veil < 1) p = 0;
          speed += (p / dt - speed) * Math.min(1, dt * 14);
        }
        moving = dt ? aim(false, dt) : true;
        draw();
      } catch (e){ finish(); return; }
      if (plan || moving || Math.abs(speed) > 4) frame = requestAnimationFrame(tick);
      else speed = 0;
    }

    var eye, wide, timer;
    function begin(){ if (begun) return; if (still.matches) finish(); else { begun = true; start(tour()); } }
    size();
    if (still.matches || !('IntersectionObserver' in window)){ near = true; finish(); }
    else {
      mark(0); draw();
      eye = new IntersectionObserver(function(es){
        var e = es[es.length - 1];
        near = e.isIntersecting;
        if (near && (e.intersectionRatio >= (view && view.w >= 700 ? .55 : .9) || e.intersectionRect.height > window.innerHeight * (view && view.w >= 700 ? .55 : .8))) begin();
        if (near && begun) wake();
      }, {threshold: [0, .2, .4, .55, .7, .9]});
      eye.observe(stage);
    }
    function resized(){ clearTimeout(timer); if (!view){ size(); return; } timer = setTimeout(function(){ if (view && stage.clientWidth === view.w && stage.clientHeight === view.h) return; size(); }, 120); }
    if ('ResizeObserver' in window){ wide = new ResizeObserver(resized); wide.observe(stage); }
    else window.addEventListener('resize', resized);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ if (!dead && view){ size(); } });
    function calm(){ if (still.matches) finish(); }
    if (still.addEventListener) still.addEventListener('change', calm);

    return {destroy: function(){
      dead = true; cancelAnimationFrame(frame); clearTimeout(timer);
      if (eye) eye.disconnect(); if (wide) wide.disconnect();
      window.removeEventListener('resize', resized);
      if (still.removeEventListener) still.removeEventListener('change', calm);
    }};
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
  var LH = { tvo: 34, neste: 17, siemens: 18, fortum: 25, winwind: 26, nokia: 17, posiva: 32, harvard: 32, imd: 26, uhelsinki: 34 };
  JJ.logoFor = function (n) { return JJ.logo(n, LH[n]); };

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
      h('div.role-txt', h('p.lead', s.role.body[0]), h('p', s.role.body[1])));

    /* The years abroad */
    var abroad = h('section.abroad');
    if (JJ.map) JJ.map(abroad, s.abroad);

    /* Three lights */
    var cards = h('ul.cards', { 'aria-label': s.priorities.title });
    s.priorities.items.forEach(function (it) {
      cards.append(card(it));
    });
    var pri = h('section.pri', h('h2', s.priorities.title), cards);

    /* Jobs before */
    var track = h('section.track', h('h2', s.track.title), h('ol', s.track.rows.map(function (r) {
      return h('li', h('span.when', r[0]), h('div', h('h3', r[1]), h('p', r[2])), h('span.marks', r[3].map(JJ.logoFor)));
    })));

    /* The rest of life */
    var pic = null;
    if (s.outside.photo) { pic = h('img', { alt: s.outside.photoAlt || '', loading: 'lazy' }); load(pic, data, s.outside.photo); }
    var out = h('section.out', pic && h('figure.out-pic', pic), h('h2', s.outside.title), h('div.out-g', s.outside.items.map(function (it) {
      return h('article', h('h3', it.title), h('p', it.body), it.tags ? h('p.tags', it.tags.join(', ')) : null);
    })));

    /* Night */
    var c = s.contact, sheet = message(s), night = h('canvas', { 'aria-hidden': 'true' });
    var touch = h('section.touch', night,
      h('div.touch-in',
        h('h2', c.title),
        h('div.touch-mid', h('a.mail', { href: 'mailto:' + c.email }, c.email), h('p', c.reply)),
        h('div.touch-do', JJ.goBtn(c.message, { onclick: function () { sheet.say.textContent = ''; sheet.showModal(); } }, '.lite'), h('button.link', { type: 'button', onclick: cv }, c.cv)),
        h('div.touch-end', h('a.link', { href: c.linkedin[1], target: '_blank', rel: 'noopener noreferrer' }, 'LinkedIn'), h('span', c.location),
          h('span.credit', s.credit))),
      sheet);

    at.rest.append(role, abroad, pri, track, out, touch);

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
  /* A photo that did not arrive comes when the connection is back; until then its place is quiet water, not a broken picture. */
  function load(img, data, name) {
    img.style.visibility = 'hidden';
    data.url(name).then(function (u) { img.src = u; img.style.visibility = ''; }, function () { addEventListener('online', function () { load(img, data, name); }, { once: true }); });
  }
  function nightState() { return { horizon: innerWidth < 760 ? .5 : .56, sun: -.1, sunX: innerWidth < 760 ? .72 : .74, mist: .1, night: 1 }; }
  function near(el, fn, m) {
    var o = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { o.disconnect(); fn(); } }, { rootMargin: m }); o.observe(el);
  }

  /* A priority: three worlds that have nothing in common but the words' place. `art` names a picture in src/img
     and, where there is one, a film in src/media whose first frame is that picture. */
  function card(it) {
    var pic = JJ.img && JJ.img[it.art], film = JJ.media && JJ.media[it.art];
    var li = h('li.card.' + it.art, h('div.art', { 'aria-hidden': 'true' }, pic ? h('img', { src: pic.src, alt: '', loading: 'lazy', decoding: 'async' }) : null, it.art === 'shore' ? h('i.mist') : null, it.art === 'shore' ? h('i.mist.b') : null),
      h('div.card-t', h('h3', it.title), h('p', it.body)));
    if (film && 'IntersectionObserver' in window) roll(li, film);
    return li;
  }
  /* The film is fetched when its card comes near and runs only while the card is seen. A tap, or its button for the keyboard, holds it.
     Whoever wants less motion or saves data keeps the picture; so does a phone that refuses to play. */
  function roll(li, src) {
    var calm = matchMedia('(prefers-reduced-motion:reduce)'), v = null, seen = false, held = false;
    var b = h('button.hold', { type: 'button', 'aria-pressed': 'false', onclick: function (e) { e.stopPropagation(); hold(); } }, 'Pause film');
    function run() {
      if (!v) return;
      if (seen && !held && !calm.matches && !document.hidden) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
    }
    function hold() { held = !held; b.setAttribute('aria-pressed', held); run(); }
    if (calm.matches || (navigator.connection && navigator.connection.saveData)) return;
    near(li, function () {
      v = h('video', { muted: '', playsinline: '', loop: '', preload: 'auto', tabindex: '-1', disablepictureinpicture: '', disableremoteplayback: '' }); v.muted = true;
      v.addEventListener('playing', function () { v.className = 'on'; });
      if (/^data:/.test(src)) { var raw = atob(src.split(',')[1]), a = new Uint8Array(raw.length); for (var i = 0; i < raw.length; i++) a[i] = raw.charCodeAt(i); src = URL.createObjectURL(new Blob([a], { type: 'video/mp4' })); }
      v.src = src; li.querySelector('.art').append(v); li.append(b); li.addEventListener('click', hold); run();
    }, '700px');
    new IntersectionObserver(function (e) { seen = e[e.length - 1].intersectionRatio > .35; run(); }, { threshold: [0, .35, .6] }).observe(li);
    document.addEventListener('visibilitychange', run);
  }

  /* The message sheet */
  function message(s) {
    var c = s.contact, say = h('p.say', { role: 'status' }), why = h('div.why', { role: 'radiogroup', 'aria-label': 'Topic' }, c.reasons.map(function (r, i) {
      var o = h('input', { type: 'radio', name: 'why', value: r }); if (!i) o.checked = true;
      return h('label', o, h('span', r));
    }));
    var f = h('form', { novalidate: '' }, why,
      field('Your name', h('input', { name: 'name', autocomplete: 'name', required: '' })),
      field('Email', h('input', { name: 'email', type: 'email', autocomplete: 'email', required: '' })),
      field('Message', h('textarea', { name: 'message', rows: 4, required: '' })),
      h('div.sheet-do', JJ.goBtn('Send', { type: 'submit' }), say));
    var d = h('dialog.sheet', { 'aria-label': c.message }, h('div.sheet-in', h('div.sheet-top', h('h3', c.message), h('button.x', { type: 'button', 'aria-label': 'Close', onclick: function () { d.close(); } }, JJ.icon('M6 6l12 12M18 6L6 18'))), f));
    d.addEventListener('click', function (e) { if (e.target === d && down === d) d.close(); }); var down = null; d.addEventListener('pointerdown', function (e) { down = e.target; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      ['name', 'message'].forEach(function (k) { f.elements[k].value = f.elements[k].value.trim(); });
      var bad = f.querySelector('input:invalid,textarea:invalid'); if (bad) { bad.focus(); say.textContent = bad.type === 'email' && bad.value ? 'Check the email address.' : 'Fill in every field.'; return; }
      var b = f.querySelector('.go'); b.disabled = true; say.textContent = 'Sending';
      fetch('https://api.web3forms.com/submit', { method: 'POST', signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: s.mailKey, subject: '[juuri.me] ' + f.why.value, from_name: 'juuri.me contact form', name: f.elements.name.value, email: f.email.value, message: f.message.value }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw 0; }); })
        .then(function () { say.textContent = 'Message sent.'; f.reset(); }, function () { say.textContent = 'Could not send. Email ' + c.email + ' directly.'; })
        .then(function () { b.disabled = false; });
    });
    d.say = say; return d;
  }
  function field(name, input) { return h('label.field', h('span', name), input); }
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
/* The CV as a page. Every word comes from content/cv.json, in its order. Nothing is folded: it is two minutes of reading.
   JJ.cv(el, data, {go}) */
(function(){
  var JJ = window.JJ = window.JJ || {};
  var SVG = 'http://www.w3.org/2000/svg';
  var ICON = {
    back: 'M19 12H5M11 6l-6 6 6 6',
    down: 'M12 5v14M6 13l6 6 6-6',
    share: 'M12 15V4M8 7.5 12 3.5l4 4M8 11H6v9.5h12V11h-2',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'
  };

  /* h('p', 'class', text | node | [text, node …]). A word with a hyphen is never broken at the hyphen. */
  function text(n, t){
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
  function icon(name){
    var s = document.createElementNS(SVG, 'svg'), p = document.createElementNS(SVG, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', ICON[name]); s.appendChild(p);
    return s;
  }
  /* Safari drops the list role from lists without markers, so it is said out loud. */
  function list(cls, items){ var n = h('ul', cls, items); n.setAttribute('role', 'list'); return n; }
  function spaced(parts, make){
    var out = [];
    parts.forEach(function(p, i){ if (i) out.push(' '); out.push(make(p, i)); });
    return out;
  }

  /* ---------- the document ---------- */

  function section(id, title, kids){
    var t = h('h2', '', title), s = h('section', 'cv-sec cv-' + id, [t, h('div', 'cv-main', kids)]);
    t.id = 'cv-' + id; s.setAttribute('aria-labelledby', t.id);
    return s;
  }

  function head(cv){
    var h1 = h('h1', '', [h('span', 'cv-name', cv.name), ' ', h('span', 'cv-title', spaced(cv.title, function(w){ return h('span', '', w); }))]);
    h1.tabIndex = -1;
    var pic = h('img', 'cv-face');
    pic.alt = cv.name; pic.width = 271; pic.height = 319; pic.decoding = 'async';
    return h('header', 'cv-head', [
      h1,
      h('div', 'cv-id', [
        pic,
        h('div', 'cv-under', cv.under.map(function(t){ return h('p', '', t); })),
        h('div', 'cv-avail', cv.availability.map(function(t){ return h('p', '', t); })),
        list('cv-contact', cv.contact.map(function(c){
          var v = h(c[2] ? 'a' : 'span', c[2] ? 'link' : '', c[1]);
          if (c[2]) v.href = c[2];
          if (/^https/.test(c[2])) { v.target = '_blank'; v.rel = 'noopener'; }
          /* A number, an address and a town say what they are. A bare path does not. */
          return h('li', '', [h('span', c[1].charAt(0) === '/' ? 'cv-soft' : 'unseen', c[0]), ' ', v]);
        }))
      ])
    ]);
  }

  /* What hangs from the years: a role, a school, a board seat, a tool. */
  function row(key, kids, tag){ return h(tag || 'li', 'cv-row', [h('p', 'cv-key', key), h('div', 'cv-text', kids)]); }

  /* Three jobs in one line break between the jobs, not inside one. */
  function jobs(t){
    var one = t.match(/[^.]+\.?/g).map(function(x){ return x.trim(); });
    return h('span', '', one.length > 1 ? spaced(one, function(x){ return h('span', 'cv-part', x); }) : t);
  }
  function role(r){
    var kids = [h('h3', '', spaced(r.titles, jobs)), h('p', 'cv-soft', r.company)];
    if (r.stat) kids.push(h('div', 'cv-stat', [h('p', 'cv-fig', r.stat[0]), h('p', '', r.stat[1])]));
    if (r.bullets) kids.push(list('cv-points', r.bullets.map(function(b){ return h('li', '', b); })));
    return row(r.dates, kids);
  }
  function plain(e){ return row(e[0], [h('p', 'cv-what', e[1]), h('p', 'cv-soft', e[2])]); }

  function page(cv){
    var ex = h('h3', 'cv-sub', cv.education.execTitle);
    return h('article', 'cv-doc', [
      head(cv),
      section('summary', cv.summary.title, [h('p', 'cv-lead', cv.summary.lead), h('p', 'cv-body', cv.summary.body)]),
      section('projects', cv.projects.title, list('cv-four', cv.projects.items.map(function(p){
        return h('li', '', [h('h3', '', [h('span', 'cv-soft', p[0]), ' ', h('span', 'cv-fig', p[1])]), h('p', '', p[2])]);
      }))),
      section('expertise', cv.expertise.title, list('cv-lines', cv.expertise.items.map(function(t){ return h('li', '', t); }))),
      section('experience', cv.experience.title, list('cv-roles', cv.experience.roles.map(role))),
      section('education', cv.education.title, [list('cv-rows', cv.education.schools.map(plain)), ex, list('cv-rows', cv.education.exec.map(plain))]),
      section('boards', cv.boards.title, list('cv-roles cv-seats', cv.boards.roles.map(role))),
      section('tools', cv.tools.title, [
        h('div', 'cv-rows', cv.tools.blocks.map(function(b){ return row(b[0], h('p', '', b[1]), 'div'); })),
        list('cv-langs', cv.tools.languages.map(function(l){ return h('li', '', [h('span', 'cv-fig', l[0]), ' ', h('span', 'cv-soft', l[1])]); }))
      ])
    ]);
  }

  /* ---------- the bar ---------- */

  function round(cls, name, label){
    var b = h('button', 'cv-act ' + cls, [icon(name), h('span', 'cv-act-t', label)]);
    b.type = 'button';
    return b;
  }

  function pdfButton(cv, data, say){
    var a = h('a', 'go', [
      h('span', 'w', h('span', '', [h('span', 'cv-long', 'Download '), 'CV (PDF)'])),
      h('span', 'o', icon('down'))
    ]);
    var url = null, file = null, asking = null;
    /* Safari on iPhone saves a blob link with a name. The browsers inside other apps, and a page opened from the
       home screen, show it with no way back or do nothing: there the phone's own sheet takes the file. */
    var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    var weak = ios && (navigator.standalone || !/Version\/.*Safari\//.test(navigator.userAgent)) && !!navigator.canShare;
    a.href = '#cv'; a.setAttribute('download', cv.pdfName);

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
    var b = round('cv-share', sheet ? 'share' : 'link', sheet ? 'Share link' : 'Copy share link');

    function copied(){ say.text('Link copied'); }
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

  /* One small answer beside the bar: "Link copied", or the link itself when the browser will not copy. */
  function answer(){
    var live = h('p', 'cv-say'), field = h('input', 'cv-link'), timer;
    live.setAttribute('role', 'status');
    field.type = 'text'; field.readOnly = true; field.hidden = true; field.setAttribute('aria-label', 'Share link');
    field.addEventListener('focus', function(){ field.select(); });
    field.addEventListener('blur', function(){ field.hidden = true; });
    field.addEventListener('keydown', function(e){ if (e.key === 'Escape') field.blur(); });
    return {
      live: live, field: field,
      text: function(t){
        clearTimeout(timer); field.hidden = true; live.textContent = t; live.classList.add('on');
        timer = setTimeout(function(){ live.classList.remove('on'); timer = setTimeout(function(){ live.textContent = ''; }, 400); }, 2400);
      },
      link: function(l){ field.value = l; field.hidden = false; field.focus(); field.setSelectionRange(0, l.length); }
    };
  }

  function bar(cv, data, go){
    var back = round('cv-back', 'back', 'Back'), say = answer();
    back.addEventListener('click', function(){ go('profile'); });
    return h('div', 'cv-bar', [back].concat(data.site.share ? h('div', 'cv-pass', [shareButton(cv, data, say), say.live]) : [], pdfButton(cv, data, say), say.field));
  }

  JJ.cv = function(el, data, opt){
    var cv = data.cv, root = h('div', 'cv', [bar(cv, data, opt.go), page(cv)]);
    el.textContent = '';
    el.appendChild(root);
    var face = root.querySelector('.cv-face');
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
