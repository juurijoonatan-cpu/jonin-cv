"""The pictures of "Enterprise transformation": a butterfly that throws the shadow of an eagle. python3 tools/render/flight.py
-> src/img/flight.webp (the light), wing.webp and its shadow (right wings, seen from above), eagle-wing.webp, eagle-body.webp (soft shadows). All drawn here. The page moves them."""
import cairocffi as cairo, numpy as np, cv2, math
R = np.random.default_rng(5)
def surf(w, h): s = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h); return s, cairo.Context(s)
def arr(s): return np.frombuffer(s.get_data(), np.uint8).reshape(s.get_height(), s.get_width(), 4).astype(np.float32).copy()
def save(n, a, q=90): cv2.imwrite(f"src/img/{n}.webp", np.clip(a, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); print(n, a.shape)
def straight(a): al = a[..., 3:] / 255; a[..., :3] = np.where(al > 0, a[..., :3] / np.maximum(al, 1e-3), 0); return a

# ---- the light: mist above, a beam from the upper left, a pool on the ground, a dark foot
W, H = 912, 1272; y, x = np.mgrid[0:H, 0:W].astype(np.float32); u, v = x / W, y / H
def bump(cx, cy, rx, ry): return np.exp(-(((u - cx) / rx) ** 2 + ((v - cy) / ry) ** 2))
L = .50 - .20 * v + .34 * bump(.12, -.05, .62, .42) + .10 * bump(.42, .30, .5, .22)
ang = (u - .02) * .86 - (v + .15) * .62; L += .10 * np.exp(-(ang / .16) ** 2) * np.clip(1.05 - v * 1.25, 0, 1)      # the beam
g = 1 / (1 + np.exp(-(v - .435) * 60)); L -= .085 * g                                                                # where the wall of mist meets the ground
L += .34 * g * bump(.50, .575, .56, .125)                                                                            # the pool of light
foot = np.clip((v - .60) / .30, 0, 1); foot = foot * foot * (3 - 2 * foot); L = L * (1 - foot) + .055 * foot
L *= 1 - .30 * np.clip(np.abs(u - .46) * 1.9 - .45, 0, 1)
lo, hi = np.array([22, 17, 11.]), np.array([224, 224, 212.])                                                         # BGR: deep water to mist
im = lo + (hi - lo) * np.clip(L, 0, 1)[..., None] ** 1.02
im += cv2.GaussianBlur(R.normal(0, 4.2, (H, W)).astype(np.float32), (0, 0), .7)[..., None]
save("flight", im, 82)

# ---- the wings. Body axis is the left edge, head up. Units of one wing length.
S = 760; P = 24
def wing_path(c, k):
    if k == "fore": c.move_to(.0, .46); c.curve_to(.10, .34, .42, .06, .78, .015); c.curve_to(.93, .0, .985, .06, .955, .14); c.curve_to(.91, .27, .83, .37, .70, .455); c.curve_to(.48, .555, .20, .56, .0, .53)
    else: c.move_to(.0, .50); c.curve_to(.18, .47, .46, .49, .63, .585); c.curve_to(.735, .65, .73, .765, .655, .845); c.curve_to(.55, .945, .37, .985, .245, .92); c.curve_to(.13, .85, .04, .70, .0, .575)
    c.close_path()
VEIN = {"fore": [((.02, .47), (.32, .27), (.80, .03)), ((.02, .48), (.36, .31), (.90, .05)), ((.05, .48), (.46, .33), (.93, .15)), ((.08, .49), (.50, .38), (.875, .27)), ((.10, .50), (.46, .43), (.78, .385)), ((.06, .51), (.38, .50), (.62, .485)), ((.36, .285), (.42, .33), (.46, .40))],
        "hind": [((.02, .53), (.34, .54), (.66, .62)), ((.03, .54), (.36, .60), (.705, .73)), ((.04, .56), (.32, .66), (.655, .83)), ((.05, .57), (.26, .72), (.52, .93)), ((.05, .59), (.18, .74), (.35, .955)), ((.04, .61), (.11, .74), (.20, .87)), ((.30, .575), (.33, .62), (.29, .675))]}
s, c = surf(S + 2 * P, S + 2 * P); c.translate(P * .5, P); c.scale(S, S); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND)
INK = (.075, .062, .058)
for k in ("hind", "fore"):
    c.save(); wing_path(c, k); c.clip()
    cx, cy = (.10, .47) if k == "fore" else (.08, .57)
    p = cairo.RadialGradient(cx, cy, .02, cx, cy, .95 if k == "fore" else .72)
    for t, col in ((0, (.80, .30, .05)), (.30, (1., .50, .12)), (.62, (1., .60, .20)), (1, (.93, .36, .07))): p.add_color_stop_rgb(t, *col)
    c.set_source(p); c.paint()
    if k == "fore":                                                                                                   # the dark tip
        p = cairo.LinearGradient(.60, .34, .86, .06); p.add_color_stop_rgba(0, *INK, 0); p.add_color_stop_rgba(.42, *INK, .12); p.add_color_stop_rgba(.60, *INK, 1); c.set_source(p); c.paint()
    for a, b, d in VEIN[k]:
        for w, al in ((.022, .22), (.0085, 1)):
            c.set_line_width(w); c.set_source_rgba(*INK, al); c.move_to(*a); c.curve_to(a[0] + (b[0] - a[0]) * .7, a[1] + (b[1] - a[1]) * .7, b[0], b[1], *d); c.stroke()
    wing_path(c, k); c.set_source_rgb(*INK); c.set_line_width(.088 if k == "hind" else .068); c.stroke()
    c.restore(); c.save(); wing_path(c, k); pts = [q for _, q in [(t, q) for t, q in c.copy_path_flat() if t < 2]]; c.new_path(); c.restore()
    # pale dots inside the dark rim, two loose rows
    seg = np.array(pts); d = np.r_[0, np.cumsum(np.hypot(*np.diff(seg, axis=0).T))]; mid = np.array([.42, .32]) if k == "fore" else np.array([.36, .72])
    for row, off, r0 in ((0, .016, .0062), (1, .036, .0088)):
        for t in np.arange(.02 + .5 * row * .033, d[-1], .033):
            q = np.array([np.interp(t, d, seg[:, 0]), np.interp(t, d, seg[:, 1])])
            if q[0] < (.70 if k == "fore" else .30) or (k == "hind" and q[1] < .60): continue
            n = mid - q; n /= np.hypot(*n); q = q + n * off; r = r0 * (1 + R.uniform(-.25, .25)); c.arc(q[0], q[1], r, 0, 7); c.set_source_rgba(.96, .93, .86, .95); c.fill()
for q, r in (((.735, .135), .019), ((.79, .175), .016), ((.70, .19), .013), ((.80, .09), .012)): c.arc(*q, r, 0, 7); c.set_source_rgba(1, .80, .52, .95); c.fill()
a = arr(s); n = cv2.GaussianBlur(R.normal(0, 1, a.shape[:2]).astype(np.float32), (0, 0), 1.1); a[..., :3] *= (1 + n * .10)[..., None]
save("wing", straight(a), 88)

m = cv2.GaussianBlur(a[..., 3], (0, 0), 14)
save("wing-shadow", np.dstack([np.full_like(m, 24), np.full_like(m, 18), np.full_like(m, 14), m]), 80)

# ---- the eagle, as a shadow: soft, softer towards the wing tips
D = (24, 18, 14)
def shadow(n, w, h, draw, near, far):
    s, c = surf(w, h); c.set_source_rgb(0, 0, 0); draw(c); m = arr(s)[..., 3] / 255
    t = np.linspace(0, 1, w)[None, :]; m = cv2.GaussianBlur(m, (0, 0), near) * (1 - t) + cv2.GaussianBlur(m, (0, 0), far) * t if far else cv2.GaussianBlur(m, (0, 0), near)
    save(n, np.dstack([np.full_like(m, D[0]), np.full_like(m, D[1]), np.full_like(m, D[2]), m * 255]), 86)
def ewing(c):                                                                                                         # right wing from above, shoulder at the left edge
    c.translate(20, 40); c.scale(900, 900); c.move_to(-.03, .10); c.curve_to(.10, .02, .22, -.005, .34, .015); c.curve_to(.45, .035, .55, .045, .64, .06)
    tips = [(.965, .125, .74, .10), (.985, .185, .735, .145), (.965, .245, .71, .185), (.915, .295, .67, .22), (.845, .325, .62, .245), (.765, .335, .575, .262)]
    for tx, ty, bx, by in tips: c.curve_to(tx - .16, ty - .035, tx - .05, ty - .015, tx, ty); c.curve_to(tx - .06, ty + .012, tx - .15, ty + .006, bx, by)
    for i in range(9):
        a0 = .56 - i * .062; c.curve_to(a0 - .004, .335 - .004 * i, a0 - .028, .345 - .003 * i, a0 - .052, .285 - .002 * i)
    c.line_to(-.03, .29); c.close_path(); c.fill()
shadow("eagle-wing", 960, 400, ewing, 5, 13)
def ebody(c):                                                                                                         # head up, tail fanned
    c.translate(200, 40); c.scale(600, 600); c.move_to(-.012, .0); c.curve_to(.02, -.01, .05, .03, .052, .08); c.curve_to(.09, .14, .10, .26, .085, .42); c.curve_to(.075, .52, .06, .58, .055, .62)
    for i in range(7):
        t = .5 - i / 6.; r = .30; ax, ay = math.sin(t * 1.15) * r, .60 + math.cos(t * 1.15) * r; t2 = .5 - (i + .5) / 6.; c.line_to(ax, ay)
        if i < 6: c.line_to(math.sin(t2 * 1.15) * (r - .035), .60 + math.cos(t2 * 1.15) * (r - .035))
    c.line_to(-.055, .62); c.curve_to(-.06, .58, -.075, .52, -.085, .42); c.curve_to(-.10, .26, -.09, .14, -.052, .08); c.curve_to(-.05, .04, -.04, .02, -.012, .0); c.fill()
shadow("eagle-body", 400, 620, ebody, 6, 0)
