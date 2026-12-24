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
