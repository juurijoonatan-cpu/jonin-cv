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
