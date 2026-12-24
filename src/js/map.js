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
