"""Green finance, in depth: cuts tools/render/in/shore.webp (see shore.py) into far, middle and near, each in grey mist and in the first sun,
so that the page can walk into the picture while the light comes. python3 tools/render/shore_depth.py -> shore-{far,mid,near}{,-sun}.webp"""
import cv2, numpy as np
im = cv2.imread('tools/render/in/shore.webp').astype(np.float32) / 255; h, w = im.shape[:2]; y, x = np.mgrid[0:h, 0:w].astype(np.float32); u, v = x / w, y / h
sm = lambda t, a, b: (lambda k: k * k * (3 - 2 * k))(np.clip((t - a) / (b - a), 0, 1)); blur = lambda a, r: cv2.GaussianBlur(a, (0, 0), r)
L = im @ np.float32([.114, .587, .299])
# the first sun: low, behind the mist on the right
dx, dy = (u - .60) * .72, v - .275; r = np.sqrt(dx * dx + dy * dy); glow = np.exp(-(r / .30) ** 1.5); core = np.exp(-(r / .062) ** 2.4)
land = np.clip(sm(np.interp(v, [0, .3, .45, 1], [.72, .66, .60, .60]) - L, .05, .16) + sm(v, .44, .5), 0, 1) * sm(v, .235, .262); dry = 1 - sm(v, .70, .73)
mean = L[..., None]; sat = mean + (im - mean) * (1 + .30 * land[..., None])
grow = blur(cv2.dilate(land, np.ones((13, 13))) * (.5 + .5 * sm(v, .36, .44)) * dry * (1 - .8 * sm(v, .52, .60)), 6)                                                             # everything that grows, evenly; the rock keeps its own red
s = sat * (1 + grow[..., None] * np.float32([-.17, .085, -.045])) * (1 + (.10 + .16 * glow) * land)[..., None]
sky = (1 - land) * (1 - sm(v, .60, .70))
s = s * (1 - (.62 * glow * sky)[..., None]) + np.float32([.70, .84, .985]) * (.62 * glow * sky)[..., None]              # peach where the sun comes through, cool mist elsewhere
hit = np.maximum(core, .55 * np.exp(-(r / .13) ** 2)) * (1 - .75 * land); s = s + (np.float32([.90, .965, 1.0]) - s) * hit[..., None]
s = s * (1 + (.20 * glow * land * sm(v, .30, .36))[..., None] * np.float32([.2, .85, 1.0]))
water = sm(v, .72, .76) * np.exp(-((u - .60) / .17) ** 2) * sm(blur(L, .8), .28, .52); s = s + water[..., None] * np.float32([.16, .28, .42])
s = np.where(s > .85, .85 + .15 * (1 - np.exp(-(s - .85) / .15)), s)
# depth: the mist is far, what is darker than the mist is nearer, the blurred grass is at the reader's feet
fog = np.interp(v, [0, .3, .45, 1], [.72, .66, .60, .60]); mid = blur(sm(fog - L, .07, .17), 1.0) * sm(v, .235, .262); mid = np.maximum(mid, sm(v, .44 + .03 * np.sin(u * 9), .50))
edge = .875 - .10 * sm(u, .72, 1) - .02 * np.sin(u * 21); near = sm(v, edge, edge + .06); near = np.maximum(near, sm(.125 - .03 * np.sin(v * 40) - u, 0, .06) * sm(v, .62, .70))
Q = [cv2.IMWRITE_WEBP_QUALITY, 74]
def out(n, a, m=None):
    a = np.clip(a, 0, 1)
    if m is not None: a = np.dstack([a, m])
    cv2.imwrite(f'src/img/shore-{n}.webp', (a * 255 + .5).astype(np.uint8), Q)
for tag, p in (('', im), ('-sun', s)): out('far' + tag, p); out('mid' + tag, p, mid); out('near' + tag, blur(p, 1.2), near)
