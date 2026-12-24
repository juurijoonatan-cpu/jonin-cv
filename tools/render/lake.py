"""The misty lake behind two priority cards, and the butterfly's wing. All drawn here, nothing downloaded.
python3 tools/render/lake.py   -> src/img/lake.webp, lake-sun.webp, wing.webp; /tmp-like plates for coins.py in $OUT (default /home/claude/render/lake)"""
import numpy as np, cv2, os, math
W, H = 1000, 1400
D = os.environ.get('OUT', '/home/claude/render/lake'); os.makedirs(D, exist_ok=True)
sm = lambda t, a, b: (lambda k: k * k * (3 - 2 * k))(np.clip((t - a) / (b - a), 0, 1)); blur = lambda a, x, y=None: cv2.GaussianBlur(a.astype(np.float32), (0, 0), x, sigmaY=y or x)
def noise(w, h, cx, cy, seed, oct=5):
    r = np.random.default_rng(seed); o = np.zeros((h, w), np.float32); amp = 1
    for i in range(oct):
        a = r.normal(size=(max(2, int(cy * 2 ** i)) + 3, max(2, int(cx * 2 ** i)) + 3)).astype(np.float32); o += cv2.resize(a, (w, h), interpolation=cv2.INTER_CUBIC) * amp; amp *= .5
    return o

def trees(seed, x0, x1, base, tall, dens, dip, snow=False):
    """a wooded shore as a mask: spruces and pines standing on a low line of rock. With snow: spruces only, and a second mask of what lies on their branches"""
    S = 2; m = np.zeros((H * S, W * S), np.float32); s = m.copy(); r = np.random.default_rng(seed); xs = np.sort(r.uniform(x0, x1, int((x1 - x0) * dens * 2.4)))
    line = lambda x: base - dip * math.sin(math.pi * np.clip((x - x0) / (x1 - x0), 0, 1)) ** .6
    pts = [(x * W * S, line(x) * H * S) for x in np.linspace(x0, x1, 60)]; cv2.fillPoly(m, [np.int32(pts + [(x1 * W * S, base * H * S), (x0 * W * S, base * H * S)])], 1.0)
    if snow: cv2.fillPoly(s, [np.int32(pts + [(x1 * W * S, base * H * S), (x0 * W * S, base * H * S)])], 1.0)
    for x in xs:
        e = min(1, 3.2 * min(x - x0 + .02, max(.0, x1 - x) + .02) / (x1 - x0) + .25); t = tall * H * S * r.uniform(.34, 1) * e; X, Y = x * W * S, line(x) * H * S + 4
        cv2.line(m, (int(X), int(Y)), (int(X), int(Y - t)), 1.0, max(2, int(t * .016)))
        if snow or r.random() < .8:                                        # spruce: tiers that hang a little
            n = int(13 + t / 22)
            for k in range(n):
                q = k / n; y = Y - t * (1 - q * .9); w = t * .185 * (q ** .8 + .03) * r.uniform(.6, 1.12); dl, dr = r.uniform(.6, 1.1, 2)
                cv2.fillPoly(m, [np.int32([(X, y - t * .055), (X + w * dr, y + t * .035), (X + w * .3, y + t * .02), (X, y + t * .035), (X - w * .3, y + t * .02), (X - w * dl, y + t * .035)])], 1.0)
                if snow:                                            # every tier hides the one behind it and carries its own load, broken here and there
                    cv2.fillPoly(s, [np.int32([(X, y - t * .055), (X + w * dr, y + t * .035), (X, y + t * .035), (X - w * dl, y + t * .035)])], 0.0); g = t * .020
                    for side, d in ((1, dr), (-1, dl)):
                        a = r.uniform(.0, .22); b = r.uniform(.72, 1.04); P = lambda q, o: (X + side * w * d * q, y - t * .055 + t * .09 * q + o)
                        cv2.fillPoly(s, [np.int32([P(a, 0), P((a + b) / 2, -g * .35), P(b, 0), P(b * .92, g * r.uniform(.5, 1)), P(b * .66, g * r.uniform(.9, 1.7)), P(b * .4, g * r.uniform(.5, 1.1)), P(a, g * r.uniform(.8, 1.5))])], 1.0)
        else:                                                       # pine: a crown of soft lumps high on the trunk
            t *= .86
            for k in range(44):
                a = r.uniform(0, 6.3); q = r.uniform(0, 1) ** .6; cx, cy = X + math.cos(a) * q * t * .15 * (1.25 - q * .3), Y - t * .72 + math.sin(a) * q * t * .27
                cv2.ellipse(m, (int(cx), int(cy)), (int(t * r.uniform(.03, .062)), int(t * r.uniform(.016, .034))), r.uniform(-20, 20), 0, 360, 1.0, -1)
    small = lambda a: cv2.resize(a, (W, H), interpolation=cv2.INTER_AREA)
    return (small(m), small(s)) if snow else small(m)

def plate(hz, shores, sun, sx, seed, wind=1.0, focus=1.0):
    """hz: the waterline. shores: [(mask, haze 0..1, blur)]. sun 0..1: how much of the first light has come, at sx"""
    y, x = np.mgrid[0:H, 0:W].astype(np.float32); u, v = x / W, y / H; asp = H / W
    top, low = np.float32([.735, .775, .765]), np.float32([.665, .705, .690])                    # rgb, the grey of the shore photo's mist
    sky = top + (low - top) * sm(v, 0, hz)[..., None]; sky = sky * (1 + .035 * noise(W, H, 1.4, 1.2, seed, 4))[..., None]
    d = np.sqrt((u - sx) ** 2 + ((v - hz + .045) * asp * 1.25) ** 2); glow = np.exp(-(d / .36) ** 1.35); core = np.exp(-(d / .075) ** 2)
    sky = sky * (1 - .10 * sun) + sun * (glow[..., None] * (np.float32([.99, .80, .62]) - sky * .9) * .80 + core[..., None] * np.float32([.22, .20, .14]))
    im = sky.copy()
    for m, haze, b in shores:
        a = blur(m, b * focus); mist = 1 - .5 * sm(v, hz - .05, hz)                              # the mist lies on the water
        ink = np.float32([.17, .205, .195]) * (1 - haze) + sky * haze; ink = ink + sun * .20 * glow[..., None] * np.float32([1, .55, .25])
        im = im * (1 - (a * mist)[..., None]) + ink * (a * mist)[..., None]
    bank = np.exp(-((v - hz) / .024) ** 2)[..., None]; im = im * (1 - .5 * bank) + (sky * 1.03) * .5 * bank
    # the water: the picture above turned over, broken by small waves that are long far away and wide near
    dep = np.clip(v - hz, 1e-4, 1); Z = .02 / dep; n1 = noise(2048, 2048, 34, 150, seed + 1, 4); n2 = noise(2048, 2048, 9, 40, seed + 2, 4)
    q = lambda n, a, b: cv2.remap(n, ((u - .5) * a * np.clip(Z, .035, 2) * 2048 * 5 + 1024).astype(np.float32) % 2047, (np.log(dep * 60 + .25) * b * 512).astype(np.float32) % 2047, cv2.INTER_LINEAR)
    wave = (.55 * q(n1, .34, 1.0) + .8 * q(n2, .3, 1.0)) * wind; amp = .004 + .035 * dep
    my = (2 * hz - v + wave * amp * .55); mx = u + wave * amp * .10
    ref = cv2.remap(im, (mx * W).astype(np.float32), (np.clip(my, 0, hz - .002) * H).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    k = (.93 - .42 * sm(v, hz, hz + .30))[..., None]; deep = np.float32([.105, .140, .150]); water = ref * k + deep * (1 - k); water = water * (1 + .055 * wave * sm(v, hz, hz + .12))[..., None]
    if sun: water = water + sun * (np.exp(-((u - sx) / (.035 + .22 * dep)) ** 2) * sm(wave, .1, 1.2) * np.exp(-dep / .16))[..., None] * np.float32([.42, .24, .10])
    e = sm(v, hz - .0015, hz + .0015)[..., None]; im = im * (1 - e) + water * e
    veil = np.exp(-((v - hz) / .05) ** 2) * (.55 + .16 * noise(W, H, 2.2, 5, seed + 4, 3)); veil = np.clip(veil, 0, 1)[..., None]; im = im * (1 - veil * .55) + (low * 1.05 * (1 - .3 * sun) + sun * .3 * np.float32([.95, .78, .62])) * veil * .55
    return im

def winter(hz, shores, sun, sx, seed, focus=1.0):
    """the same place in the blue hour of winter: snow on the trees, the lake frozen and white. Arguments as in plate()"""
    y, x = np.mgrid[0:H, 0:W].astype(np.float32); u, v = x / W, y / H; asp = H / W
    top, low = np.float32([.36, .455, .565]), np.float32([.655, .725, .785])
    sky = top + (low - top) * (sm(v, -.05, hz) ** 1.15)[..., None]; sky = sky * (1 + .04 * noise(W, H, 1.3, 1.6, seed, 4))[..., None]
    d = np.sqrt((u - sx) ** 2 + ((v - hz + .05) * asp * 1.2) ** 2); glow = np.exp(-(d / .40) ** 1.3); core = np.exp(-(d / .066) ** 2)
    sky = sky + sun * (glow[..., None] * (np.float32([1.0, .755, .60]) - sky * .92) * .82 + core[..., None] * np.float32([.20, .20, .16]))
    im = sky.copy()
    for (m, load), haze, b in shores:
        a = blur(m, b * focus); mist = 1 - .45 * sm(v, hz - .04, hz)
        white = blur(load, b * focus)
        dark = np.float32([.115, .165, .215]) * (1 - haze) + sky * haze; pale = np.float32([.70, .775, .85]) * (1 - haze * .8) + sky * haze * .8; pale = pale + sun * .30 * glow[..., None] * np.float32([1, .42, .12])
        w = np.clip(white / np.maximum(a, .08), 0, 1)[..., None] * .9; ink = dark * (1 - w) + pale * w; k = (a * mist)[..., None]; im = im * (1 - k) + ink * k
    # the ice under its snow: long low drifts, shaded on the side away from the light
    dep = np.clip(v - hz, 1e-4, 1); Z = .02 / dep; n1 = noise(2048, 2048, 12, 40, seed + 1, 5)
    q = lambda k: cv2.remap(n1, ((u - .5 + k) * .32 * np.clip(Z, .035, 2) * 2048 * 5 + 1024).astype(np.float32) % 2047, (np.log(dep * 60 + .25) * 512).astype(np.float32) % 2047, cv2.INTER_LINEAR)
    drift = blur(q(0), 26, 5); lit = blur(q(.02) - q(-.02), 14, 3)
    snow = np.float32([.735, .80, .86]) * (1 - .16 * sm(v, hz, hz + .30))[..., None] * (1 + .010 * drift + .016 * lit)[..., None]
    if sun: snow = snow * (1 - .05 * sun) + sun * (np.exp(-((u - sx) / (.09 + .55 * dep)) ** 2) * np.exp(-dep / .20) * (.62 + .10 * np.clip(drift, -1, 1.6)))[..., None] * np.float32([.40, .20, .06])
    e = sm(v, hz - .006, hz + .005)[..., None]; im = im * (1 - e) + snow * e
    veil = np.clip(np.exp(-((v - hz) / .04) ** 2) * (.6 + .16 * noise(W, H, 2.2, 5, seed + 4, 3)), 0, 1)[..., None]; return im * (1 - veil * .62) + (low * 1.05 * (1 - .3 * sun) + sun * .3 * np.float32([1, .78, .60])) * veil * .62

def foot(im, a=.50, b=.80):
    v = (np.mgrid[0:H, 0:W][0] / H).astype(np.float32); f = sm(v, a, b)[..., None]; return im * (1 - f) + np.float32([.046, .069, .086]) * f
def save(p, im, q=80):
    g = blur(np.random.default_rng(1).normal(0, 3.0, (H, W)), .7)[..., None]; cv2.imwrite(p, np.clip(im[..., ::-1] * 255 + g, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])

def wing(p):
    """a small pale butterfly, wing by wing: thin veins, cells one can almost see through, darker at the edge. The root is at the left, in the middle"""
    import cairo
    S = 900; s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); c = cairo.Context(s); c.scale(S / 100, S / 100)
    fore = [(2, 50), (14, 30, 48, 7, 84, 3), (95, 2, 97, 9, 92, 19), (86, 32, 76, 41, 62, 47), (42, 53, 16, 54, 2, 51)]
    hind = [(2, 51), (18, 48, 44, 49, 60, 55), (72, 60, 73, 73, 65, 82), (57, 92, 41, 95, 31, 88), (18, 79, 7, 63, 2, 52)]
    def path(q):
        c.move_to(*q[0]); [c.curve_to(*k) for k in q[1:]]; c.close_path()
    def one(q, tips, bow, col):
        c.save(); path(q); c.clip(); g = cairo.RadialGradient(2, 50, 4, 2, 50, 96); g.add_color_stop_rgba(0, .50, .47, .40, .97); g.add_color_stop_rgba(.35, *col, .84); g.add_color_stop_rgba(.8, *col, .74); g.add_color_stop_rgba(1, .35, .33, .29, .9); c.set_source(g); c.paint()
        c.set_line_cap(cairo.LINE_CAP_ROUND)
        for i, (x, y) in enumerate(tips):
            for wd, al in ((2.6, .10), (1.3, .20), (.5, .92)): c.set_source_rgba(.13, .115, .10, al); c.set_line_width(wd); c.move_to(2, 50); c.curve_to(2 + (x - 2) * .35, 50 + (y - 50) * .35 + bow, 2 + (x - 2) * .7, 50 + (y - 50) * .72 + bow * .8, x, y); c.stroke()
        path(q)
        for wd, al in ((9, .10), (5.4, .20), (3, .34), (1.5, .85)): c.set_source_rgba(.15, .13, .11, al); c.set_line_width(wd); c.stroke_preserve()
        c.new_path(); c.restore()
    one(hind, [(62, 56), (70, 64), (70, 74), (62, 85), (49, 92), (34, 90), (20, 80)], 1.6, (.80, .78, .68)); one(fore, [(60, 12), (78, 5), (92, 5), (95, 14), (89, 25), (79, 36), (66, 45), (48, 51)], -2.4, (.90, .885, .80))
    a = np.ndarray((S, S, 4), np.uint8, s.get_data()).astype(np.float32); al = a[..., 3:] / 255; rgb = a[..., :3] / np.maximum(al, 1e-3)
    rgb = rgb * (1 + .05 * noise(S, S, 7, 7, 5, 4) + .05 * noise(S, S, 120, 30, 6, 2))[..., None]; cv2.imwrite(p, cv2.resize(np.dstack([np.clip(rgb, 0, 255), a[..., 3]]).astype(np.uint8), (420, 420), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 86])

if __name__ == '__main__':
    hz = .335; far = trees(3, -.1, 1.1, hz, .045, 90, .012); isl = trees(8, .63, 1.25, hz + .003, .125, 60, .018); pen = trees(12, -.3, .30, hz + .001, .075, 70, .014)
    A = [(far, .80, 3.2), (pen, .62, 2.0), (isl, .42, 1.3)]
    for n, s in (('lake', 0), ('lake-sun', 1)): save(f'src/img/{n}.webp', foot(plate(hz, A, s, .40, 21)), 78)
    wing('src/img/wing.webp')
    hz = .30; far = trees(5, -.1, 1.1, hz, .055, 120, .012, True); isl = trees(31, -.35, .40, hz + .004, .19, 62, .018, True); rim = trees(14, .78, 1.3, hz + .002, .10, 60, .012, True); B = [(far, .74, 2.6), (rim, .55, 1.8), (isl, .30, 1.5)]
    for n, s in (('plate', 0), ('plate-sun', 1)): np.save(f'{D}/{n}.npy', winter(hz, B, s, .70, 44, 2.0))
