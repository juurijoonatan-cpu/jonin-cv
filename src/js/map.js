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
