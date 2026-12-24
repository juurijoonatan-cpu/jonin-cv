"""The Earth at night for the years abroad: two pictures, the whole world and Europe close by (src/img/earth.webp, europe.webp).
Baked once from free data: Natural Earth (coast, relief, roads: public domain), NASA city lights (public domain, by way of the
three.js example planets) and GeoNames towns (CC BY 4.0). The towns give the sharpness that the NASA picture lacks at this size.
Data folder: /home/claude/earth (see docs/LOG.md for where each file comes from).   python3 tools/render/earth.py [world|europe|both] [scale]"""
import sys, numpy as np, cv2, shapefile, cairocffi as cairo
D = '/home/claude/earth/'; OUT = sys.argv[3] if len(sys.argv) > 3 else 'src/img/'
which = sys.argv[1] if len(sys.argv) > 1 else 'both'; SC = float(sys.argv[2]) if len(sys.argv) > 2 else 1
rng = np.random.default_rng(7)
REL = cv2.imread(D + 'bm/mpl_toolkits/basemap_data/shadedrelief.jpg'); NASA = cv2.imread(D + 'n4.jpg')
C = np.loadtxt(D + 'cities.csv', delimiter=',')
f32 = np.float32; sm = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

def crop(im, w, e, s, n, W, H):
    h, wd = im.shape[:2]; mx = ((np.linspace(w, e, W, endpoint=False) + (e - w) / W / 2 + 180) / 360 * wd - .5); my = ((90 - (np.linspace(n, s, H, endpoint=False) - (n - s) / H / 2)) / 180 * h - .5)
    a, b = np.meshgrid(mx.astype(f32), my.astype(f32)); return cv2.remap(im, a, b, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(f32) / 255

def draw(shp, w, e, s, n, W, H, fill=True, width=1., keep=None):
    sf = cairo.ImageSurface(cairo.FORMAT_A8, W, H); g = cairo.Context(sf); g.set_fill_rule(cairo.FILL_RULE_EVEN_ODD); g.set_line_width(width); g.set_line_join(cairo.LINE_JOIN_ROUND)
    r = shapefile.Reader(D + shp)
    it = r.iterShapeRecords() if keep else ((x, None) for x in r.iterShapes())
    for q in it:
        o, rec = (q.shape, q.record) if keep else q
        if not o.points: continue
        b = o.bbox
        if b[2] < w or b[0] > e or b[3] < s or b[1] > n: continue
        if keep:
            k = keep(rec)
            if not k: continue
            g.set_line_width(width * k)
        parts = list(o.parts) + [len(o.points)]
        for a, z in zip(parts, parts[1:]):
            for i, (x, y) in enumerate(o.points[a:z]): (g.line_to if i else g.move_to)((x - w) / (e - w) * W, (n - y) / (n - s) * H)
            if fill: g.close_path()
        if keep: g.stroke()
    if not keep: g.fill() if fill else g.stroke()
    return np.frombuffer(sf.get_data(), np.uint8).reshape(H, sf.get_stride())[:, :W].astype(f32) / 255

def bake(w, e, s, n, W, H, name, q):
    k = W / (e - w); blur = lambda a, r: cv2.GaussianBlur(a, (0, 0), r) if r > .2 else a
    land = draw('ne_10m_land.shp', w, e, s, n, W, H); lake = draw('ne_10m_lakes.shp', w, e, s, n, W, H); land = land * (1 - lake)
    rel = crop(REL, w, e, s, n, W, H); L = rel @ f32([.114, .587, .299]); ml = (land > .5).astype(f32); shade = (L - blur(L * ml, k * .22) / np.maximum(blur(ml, k * .22), .02)) * blur(ml, 1.2); warm = np.clip(rel[..., 2] - rel[..., 0], -.2, .4)
    snow = sm(L, .80, .95) * sm(-warm, -.12, .05)
    # land: slate under a thin moon. Sea: the panel's own deep, a little lighter over the shelf
    base = (.70 + 3.1 * shade + .30 * np.clip(warm, 0, 1) + .5 * snow)
    shelf = blur(land, k * .55); near = blur(land, k * .10)
    ldc = f32([.100, .156, .184]) * np.clip(base, .12, 2.2)[..., None]
    sea = f32([.030, .056, .070]) * (1 + .55 * shelf + .75 * near)[..., None]
    im = sea * (1 - land[..., None]) + ldc * land[..., None]
    rim = np.clip(blur(land, 1.1) - blur(land, 2.6), 0, 1) if k > 40 else 0 * land
    im += (rim * .34)[..., None] * f32([.55, .72, .78])
    # lights
    lat = np.maximum(.25, np.cos(np.radians(np.linspace(n, s, H))))[:, None]
    nas = crop(NASA, w, e, s, n, W, H).max(2); nas = np.clip((nas - .07) / .93, 0, 1); reg = blur(nas, k * .16)
    m = (C[:, 0] > w - .5) & (C[:, 0] < e + .5) & (C[:, 1] > s - .5) & (C[:, 1] < n + .5); c = C[m]
    X, Y, P = (c[:, 0] - w) * k, (n - c[:, 1]) * H / (n - s), c[:, 2]; ky = H / (n - s)
    pts = []                                                       # a town is a cloud of small lights, denser in the middle
    num = np.clip((P / 1000) ** .74 * (k / 87) ** 1.3 * 2.2, 1, 60000).astype(int); size = .0062 * (P / 1000) ** .40
    idx = np.repeat(np.arange(len(P)), num); u = rng.random(len(idx)); rr = size[idx] * (u ** 1.35) * 2.3; an = rng.random(len(idx)) * 6.2832
    ell = rng.random(len(P))[idx] * 3.1416; dx, dy = np.cos(an) * rr * 1.25, np.sin(an) * rr * .8; dx, dy = dx * np.cos(ell) - dy * np.sin(ell), dx * np.sin(ell) + dy * np.cos(ell)
    clat = np.cos(np.radians(c[idx, 1])); px, py = X[idx] + dx / clat * k, Y[idx] + dy * ky
    amp = ((.35 + .9 * rng.random(len(idx)) ** 2) * (1.25 - .7 * u) * np.clip((P[idx] / 2500) ** .22, .55, 1.6)).astype(f32)
    ok = (px >= 0) & (px < W - 1) & (py >= 0) & (py < H - 1); px, py, amp = px[ok], py[ok], amp[ok]
    A = np.zeros((H, W), f32); ix, iy = px.astype(int), py.astype(int); fx, fy = (px - ix).astype(f32), (py - iy).astype(f32)
    for ox, oy, ww in ((0, 0, (1 - fx) * (1 - fy)), (1, 0, fx * (1 - fy)), (0, 1, (1 - fx) * fy), (1, 1, fx * fy)): np.add.at(A, (iy + oy, ix + ox), amp * ww)
    mod = (.42 + 2.1 * np.sqrt(np.clip(reg, 0, 1))); A *= mod * (.15 + .85 * land) * (1 if k > 40 else .62)
    if k > 40:
        rd = draw('ne_10m_roads.shp', w, e, s, n, W, H, False, 1.0, lambda r: {'Major Highway': 1.25, 'Secondary Highway': .8}.get(r['type'], 0))
        grain = blur(rng.random((H, W)).astype(f32), .8); road = rd * np.clip(grain * 2.4 - .7, 0, 1.4) * np.clip(reg * 5, .06, 1) * .34
    else: road = 0
    pt = blur(A, .62) * 1.5 + blur(A, 1.5) * .55 + road; glow = blur(A, 5) * .5 + blur(A, 16) * .42 + blur(A, 40) * .25
    nm = nas * (.16 if k > 40 else .22) * land
    pt = pt / (1 + pt * .28); lt = 1 - np.exp(-(pt * .92 + nm)); gl = 1 - np.exp(-glow * .5)
    hot = sm(lt, .35, .98)[..., None]; col = f32([1., .55, .22]) * (1 - hot) + f32([1., .86, .62]) * hot
    im = im + lt[..., None] * col * 1.02 + gl[..., None] * f32([1., .48, .17]) * .42
    im = np.clip(im, 0, 1.6); im = np.where(im > .8, .8 + (1 - np.exp(-(im - .8) * 2.2)) * .2, im)
    o = (np.clip(im, 0, 1) * 255 + rng.random((H, W, 1)) - .5).clip(0, 255).astype(np.uint8)
    cv2.imwrite(OUT + name + '.webp', o[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, q]); print(name, W, H)

if which != 'europe': bake(-180, 180, -90, 90, int(4096 * SC), int(2048 * SC), 'earth', 80)
if which != 'world': bake(-13, 42, 35, 67, int(4096 * SC), int(3584 * SC), 'europe', 80)
