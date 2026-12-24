/* Makes src/js/land.js: the coastline under the map. Run by hand, only when the view or the detail changes.
   node tools/land.mjs [folder that has node_modules with world-atlas, d3-geo and topojson-client]
   Source: Natural Earth 1:10m land, public domain, through the npm package world-atlas. */
import {createRequire} from 'node:module';
import {readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL, fileURLToPath} from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(process.argv[2] || path.join(here, '..'));
const mods = path.join(dir, 'node_modules');
const req = createRequire(path.join(dir, 'x.js'));
const {geoMercator, geoPath} = await import(pathToFileURL(req.resolve('d3-geo')));
const {feature} = req('topojson-client');
const topo = JSON.parse(readFileSync(path.join(mods, 'world-atlas/land-10m.json')));

/* Mercator, K units to a radian. One unit is about a third of a pixel on a phone and half a pixel on a desktop. */
const K = 2600, WEST = -24, EAST = 48, NORTH = 68.5, SOUTH = 37;
const rad = Math.PI / 180, my = lat => Math.log(Math.tan(Math.PI / 4 + lat * rad / 2));
const W = Math.round((EAST - WEST) * rad * K), H = Math.round((my(NORTH) - my(SOUTH)) * K);
const proj = geoMercator().scale(K).translate([-WEST * rad * K, my(NORTH) * K]).precision(0).clipExtent([[0, 0], [W, H]]);

const rings = []; let r;
geoPath(proj, {
  moveTo(x, y) { rings.push(r = [[x, y]]); }, lineTo(x, y) { r.push([x, y]); }, closePath() {}, arc() {}
})(feature(topo, topo.objects.land));

/* Fine where the route runs, coarse far away. */
const px = (lon, lat) => [(lon - WEST) * rad * K, (my(NORTH) - my(lat)) * K];
const [ax, ay] = px(3, 61.5), [bx, by] = px(27, 50.5);
const far = ([x, y]) => 1 + Math.max(0, ax - x, x - bx, ay - y, y - by) / 110;
const tri = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
const area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const TRI = 2.2, ISLE = 3;

function thin(p) {                       // Visvalingam: drop the point that matters least, again and again
  p = p.slice();
  for (;;) {
    let least = Infinity, at = -1;
    for (let i = 0; i < p.length; i++) {
      const a = tri(p[(i + p.length - 1) % p.length], p[i], p[(i + 1) % p.length]) / far(p[i]) ** 2;
      if (a < least) { least = a; at = i; }
    }
    if (least > TRI || p.length <= 4) return p;
    p.splice(at, 1);
  }
}
// the clip can leave the bare frame behind as a ring of its own: that is sea, not land
const kept = rings.filter(p => area(p) < W * H * .98 && area(p) > ISLE * far(p[0]) ** 2).map(thin).filter(p => p.length > 3);

/* Each ring: the first point, then steps, as base 36 whole numbers. */
let n = 0;
const text = kept.sort((a, b) => area(b) - area(a)).map(p => {
  let x = 0, y = 0, out = [];
  for (const q of p) {
    const X = Math.round(q[0]), Y = Math.round(q[1]);
    if (out.length && X === x && Y === y) continue;
    out.push((X - x).toString(36), (Y - y).toString(36)); x = X; y = Y; n++;
  }
  return out.join(' ').replace(/ -/g, '-');
}).join('|');
const js = `/* Made by tools/land.mjs. Coastline: Natural Earth, public domain. */
(function(){var JJ=window.JJ=window.JJ||{};JJ.land={k:${K},west:${WEST},north:${NORTH},w:${W},h:${H},d:"${text}"}})();
`;
writeFileSync(path.join(here, '../src/js/land.js'), js);
console.log(`${kept.length} shores, ${n} points, ${(js.length / 1024).toFixed(1)} KB, ${W} x ${H}`);
