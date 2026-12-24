"""The robot hand: frames for src/hand/ out of the film Joonatan made in Higgsfield (docs/IMAGES.md), 1280x720, 120 frames.
Picks frames so that every step moves about as much as the next, sharpens them (sharpen.py), turns them over so that the arm comes from the right,
puts the site's own small sun over the film's yellow one and lays everything on the section's dark.
python3 tools/render/hand_film.py <film.mp4> pick|grade   sharpened frames wait in $OUT (default /home/claude/render/film)"""
import sys, os, glob, numpy as np, cv2
D = os.environ.get('OUT', '/home/claude/render/film'); CW, CH, W, H = 1040, 720, 1300, 900      # the part of the film that is used, and what the page gets
PICK = [0, 4, 7, 10, 12, 14, 16, 17, 18, 20, 21, 22, 24, 25, 26, 28, 29, 30, 32, 33, 34, 36, 37, 38, 39, 41, 42, 43, 45, 46, 48, 49, 51, 52, 54, 56, 58, 60, 63, 66, 68, 70, 73, 75, 77, 79, 82, 84, 88]
# the sun in the film: frame, x, y, radius
SUN = np.float32([[45, 638, 434, 0], [48, 638, 432, 13], [52, 637, 420, 27], [56, 641, 396, 40], [60, 645, 368, 48], [63, 645, 346, 53], [66, 645, 323, 58], [70, 643, 291, 63], [73, 641, 270, 65], [77, 640, 244, 67], [82, 639, 223, 69], [88, 639, 212, 70]])
sm = lambda t, a, b: (lambda k: k * k * (3 - 2 * k))(np.clip((t - a) / (b - a), 0, 1))
BG = np.float32([7, 13, 17]) / 255

def film(p):
    v = cv2.VideoCapture(p); F = []
    while True:
        k, f = v.read()
        if not k: return F
        F.append(f)

def grade(f, i):
    """f: rgb 0..1, 1560 x 1080, as in the film"""
    h, w = f.shape[:2]; k = w / CW; y, x = np.mgrid[0:h, 0:w].astype(np.float32); f = f.astype(np.float32)
    sx, sy, r = [np.interp(i, SUN[:, 0], SUN[:, j]) * k for j in (1, 2, 3)]
    if r > 2:
        d = np.sqrt((x - sx) ** 2 + (y - sy) ** 2); ring = (sm(d, 1.62 * r, 1.18 * r))[..., None]; f = f * (1 - ring) + cv2.GaussianBlur(f, (0, 0), max(1, r * .30)) * ring      # flames become a glow
    warm = np.clip((f[..., 0] - f[..., 2]) * 2.2, 0, 1)[..., None]; cool = f @ np.float32([.3, .59, .11])
    c = (cool[..., None] * .55 + f * .45) * np.float32([.93, .985, 1.02]); c = np.clip(c, 0, 1) ** 1.26 * .98                                      # the shells: calmer, a little deeper
    e = f * np.float32([1.0, .80, .60]); e = np.clip(e, 0, 1) ** 1.12
    o = c * (1 - warm) + e * warm
    o = o * (1 - .62 * sm((w - x) / w * .85 + y / h, .98, 1.72))[..., None]                                                                        # the arm goes into the dark
    if r > 2:
        g = np.exp(-(d / (2.1 * r)) ** 1.15); up = sm(i, 45, 60); o = o + (1 - o) * (g * .34 * up)[..., None] * np.float32([1, .42, .10])
        core = sm(d, 1.035 * r, .955 * r)[..., None]; disc = np.float32([1, .945, .82]) * (1 - .10 * np.clip(d / r, 0, 1) ** 3)[..., None]; o = o * (1 - core) + disc * core
        rim = np.exp(-np.clip(d - r, 0, None) / (.16 * r)) * (d > r * .97); o = o + (1 - o) * (rim * .75)[..., None] * np.float32([1, .58, .20]) * (1 - core)
    o = BG + (1 - BG) * np.clip(o, 0, 1); o = cv2.resize(o[:, ::-1], (W, H), interpolation=cv2.INTER_AREA)
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    edge = sm(x, 0, 90) * sm(y, 0, 110); return BG + (o - BG) * edge[..., None]

if __name__ == '__main__':
    os.makedirs(D, exist_ok=True)
    if sys.argv[2] == 'pick':
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import sharpen; F, s = film(sys.argv[1]), sharpen.session(.35)
        for i in PICK: y = cv2.resize(sharpen.up(s, F[i][:CH, :CW]), (1560, 1080), interpolation=cv2.INTER_AREA); cv2.imwrite(f'{D}/{i:03d}.png', (y * 255 + .5).astype(np.uint8))
    else:
        [os.remove(p) for p in glob.glob('src/hand/*.webp')]; grain = np.random.default_rng(2).normal(0, 1.1, (H, W, 1)); size = 0
        for n, i in enumerate(PICK):
            o = grade(cv2.imread(f'{D}/{i:03d}.png')[..., ::-1] / 255., i); b = cv2.imencode('.webp', np.clip(o[..., ::-1] * 255 + grain, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 74])[1]; size += len(b); open(f'src/hand/{n:02d}.webp', 'wb').write(b)
        print(len(PICK), 'frames', size // 1024, 'KB')
