"""AI: a robot hand, closed round a small sun, opens and lets it rise. Our own model, every part made here from numbers.
python3 tools/render/hand.py render [frames, "0,20,39" or "all"] [scale] [samples]   -> /home/claude/render/hand/NN.npy (goes on where it stopped)
python3 tools/render/hand.py finish [folder]                                          -> src/hand/NN.webp, graded on the page's own dark
Needs bpy 5, about 12 s a frame. The hand's own axes: x to the fingertips, y to the thumb's side, z out of the back of the hand."""
import sys, os, math, glob
import numpy as np
D = os.environ.get('OUT', '/home/claude/render/hand'); N = 48; SIZE = 1000
BG = np.float32([.0275, .0510, .0650])
ease = lambda t: (lambda k: k * k * k * (k * (k * 6 - 15) + 10))(min(1, max(0, t)))
mix = lambda a, b, t: a + (b - a) * t

FING = {  # knuckle, lengths, half width, spread when open, when it starts to open
    'index': ((9.15, 3.05, .10), (4.7, 2.9, 2.35), .93, 7, .15), 'middle': ((9.6, 1.02, .34), (5.2, 3.25, 2.5), .96, 1.5, .10),
    'ring': ((9.2, -1.02, .22), (4.8, 3.0, 2.45), .92, -4.5, .05), 'pinky': ((8.4, -2.95, -.12), (3.8, 2.25, 2.15), .82, -12, 0)}
SHUT, OPEN = (72, 98, 52), (13, 25, 17)

def pose(t):
    p = {}
    for k, (_, _, _, spread, start) in FING.items():
        q = [ease((t - start - i * .05) / .60) for i in range(3)]
        p[k] = [mix(a, b, e) for a, b, e in zip(SHUT, OPEN, q)] + [mix(0, spread, q[0])]
    p['thumb'] = ease((t - .02) / .50)
    p['sun'] = ease((t - .30) / .70); p['light'] = ease(t / .8); return p

def scene(t, res, spp):
    import bpy, mathutils as mu
    from mathutils import Matrix as M, Vector as V
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; col = sc.collection
    def mat(name, c, rough, metal=0., coat=0., bump=0.):
        m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
        b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .12
        if bump:
            n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 14; u = nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = bump; u.inputs['Distance'].default_value = .02
            nt.links.new(n.outputs[0], u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal'])
        return m
    WHITE = mat('shell', (.86, .87, .87), .27, 0, .6); DARK = mat('core', (.028, .032, .036), .42, .3); STEEL = mat('steel', (.42, .44, .46), .26, 1); PAD = mat('pad', (.085, .092, .098), .62, 0, 0, .25)
    def obj(name, vs, fs, m, at, thick=0, bev=.045, smooth=True):
        me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.validate(); me.materials.append(m)
        import bmesh
        bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
        for p in me.polygons: p.use_smooth = smooth
        o = bpy.data.objects.new(name, me); o.matrix_world = at; col.objects.link(o)
        if thick: s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = thick; s.offset = -1
        if bev:
            b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 3; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(40)
        try: me.set_sharp_from_angle(angle=math.radians(50))
        except Exception: pass
        return o
    def loft(name, rings, m, at, a0=0., a1=360., n=56, thick=0, bev=.045, ex=2.5, cap=True):
        """rings: (x, half width y, half height z, centre z). The angle is measured from the back of the hand (z), so -110..110 is a shell over the back."""
        vs, fs = [], []; full = abs(a1 - a0) >= 359.9; k = n if full else n + 1
        for r in rings:
            x, w, h, cz = r[:4]
            for i in range(k):
                a = math.radians(a0 + (a1 - a0) * i / n); s, c = math.sin(a), math.cos(a)
                vs.append((x, w * math.copysign(abs(s) ** (2 / ex), s), cz + h * math.copysign(abs(c) ** (2 / ex), c)))
        for j in range(len(rings) - 1):
            for i in range(n):
                a, b = j * k + i, j * k + (i + 1) % k; fs.append((a, b, b + k, a + k))
        if full and cap: fs.append(tuple(range(k))[::-1]); fs.append(tuple(range((len(rings) - 1) * k, len(rings) * k)))
        return obj(name, vs, fs, m, at, thick, bev)
    def cyl(r, half, m, at, axis='y', n=48, bev=.05):
        vs, fs = [], []
        for s in (-half, half):
            for i in range(n):
                a = 2 * math.pi * i / n; u, v = r * math.cos(a), r * math.sin(a); vs.append((u, s, v) if axis == 'y' else (s, u, v))
        fs += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]; fs += [tuple(range(n))[::-1], tuple(range(n, 2 * n))]
        return obj('cyl', vs, fs, m, at, 0, bev)
    def bone(at, L, w0, w1, tip=False):
        """one link of a finger: hinge, dark core, white shell on the back, soft pad on the inside"""
        h0, h1 = w0 * 1.0, w1 * 1.0; g = w0 * .74                                     # the shell leaves the hinge free
        cyl(w0 * .80, w0 * .70, STEEL, at, bev=.06); cyl(w0 * .60, w0 * .90, DARK, at, bev=.05); cyl(w0 * .26, w0 * .945, STEEL, at, bev=.03)
        prof = lambda x: mix(w0, w1, x) * (1 - .055 * math.sin(math.pi * x))           # a waist, so that it does not look like a pipe
        e = L if not tip else L - w1 * .15
        core = [(x * e, prof(x) * .80, prof(x) * .80, 0) for x in np.linspace(.0, 1, 9)]
        if tip:
            for a in np.linspace(12, 88, 8): r = math.radians(a); core.append((e + w1 * .95 * math.sin(r), w1 * .82 * math.cos(r), w1 * .82 * math.cos(r), 0))
        loft('core', core, DARK, at, bev=0)
        s0, s1 = g, (L - w1 * .74 if not tip else L + w1 * .30); xs = np.linspace(0, 1, 15); rs = []
        for x in xs:
            X = mix(s0, s1, x); q = prof(min(1, X / L)); near = 1 - .20 * (1 - min(1, x / .13)) ** 2 - (.20 if not tip else .55) * (1 - min(1, (1 - x) / (.13 if not tip else .34))) ** 2; rs.append((X, q * 1.0 * (near * .5 + .5), q * 1.02 * near, 0))
        loft('shell', rs, WHITE, at, -112, 112, thick=.10, bev=.035)
        p0, p1 = g * 1.05, (L - w1 * .82 if not tip else L + w1 * .62); rs = []
        for x in xs:
            X = mix(p0, p1, x); q = prof(min(1, X / L)); near = math.sqrt(max(0, 1 - (2 * abs(x - .5)) ** 6)) if not tip else math.sqrt(max(0, 1 - max(0, (x - .45) / .55) ** 2.4)) * math.sqrt(min(1, x / .06)); rs.append((X, q * .80 * (.35 + .65 * near), q * (.80 + .17 * near), 0))
        loft('pad', rs, PAD, at, 124, 236, thick=.12, bev=.05)
    P = pose(t); rot = lambda a, ax: M.Rotation(math.radians(a), 4, ax); I = M.Identity(4)
    # palm: dark body, a white back in two plates, pads inside
    body = [(-.2, 2.35, 1.05, 0), (.5, 2.65, 1.18, 0), (2.2, 3.35, 1.36, .02), (4.6, 3.88, 1.42, .06), (7.0, 4.02, 1.30, .08), (8.3, 3.96, 1.10, .08), (8.9, 3.80, .86, .08)]
    loft('palm', body, DARK, I, ex=3.0, n=96, bev=0)
    big = lambda k, a=0., b=9.: [(x, w * k, h * k, z) for x, w, h, z in body if a <= x <= b]
    dens = lambda a, b, k: [(X, *[np.interp(X, [r[0] for r in body], [r[i] for r in body]) * (k if i < 3 else 1) for i in (1, 2, 3)]) for X in np.linspace(a, b, 16)]
    loft('back', dens(.55, 8.55, 1.045), WHITE, I, -101, 101, ex=3.0, n=96, thick=.11)
    for y0, y1, a, b in ((.18, .88, 4.9, 8.1), (-.88, .08, 4.9, 8.1), (-.86, .30, 1.2, 4.6)):   # three soft pads in the palm
        vs, fs, nx, ny = [], [], 18, 18
        for i in range(nx + 1):
            for j in range(ny + 1):
                X = mix(a, b, i / nx); v = mix(y0, y1, j / ny); w, h = [np.interp(X, [r[0] for r in body], [r[m] for r in body]) for m in (1, 2)]
                e = (1 - (2 * i / nx - 1) ** 8) * (1 - (2 * j / ny - 1) ** 8); vs.append((X, v * w, .05 - h * (1 - abs(v) ** 3.0) ** (1 / 3.0) - .02 - .20 * max(0, e) ** .5))
        for i in range(nx):
            for j in range(ny): q = i * (ny + 1) + j; fs.append((q, q + 1, q + ny + 2, q + ny + 1))
        obj('pp', vs, fs, PAD, I, .05, 0)
    # fingers
    for k, (at, L, w, _, _) in FING.items():
        a = P[k]; m = M.Translation(V(at)) @ rot(a[3], 'Z'); m0 = m @ M.Translation(V((-.95, 0, 0))); cyl(w * .62, .9, STEEL, m0, 'x'); ws = (w, w * .93, w * .86, w * .74)
        for i in range(3):
            m = m @ rot(a[i], 'Y'); bone(m, L[i], ws[i], ws[i + 1], i == 2); m = m @ M.Translation(V((L[i], 0, 0)))
    # thumb: two poses, every link turns from one to the other
    def frame(d, b): x = V(d).normalized(); z = (V(b) - x * V(b).dot(x)).normalized(); y = z.cross(x); return M((x, y, z)).transposed().to_quaternion()
    TH = [((3.0, .9, -2.7), (-.55, .75, .2), (.74, .66, -.10), (-.5, .62, .55), 4.3, 1.18, 1.08), ((2.3, -2.0, -1.5), (.0, .35, -.9), (.93, .30, -.20), (-.2, .62, .7), 3.5, 1.04, .94), ((.9, -2.6, -.3), (.55, .1, -.85), (.985, .02, -.17), (.05, .5, .8), 2.75, .94, .82)]
    at = V((2.35, 3.0, -.45)); cyl(1.2, .55, STEEL, M.Translation(at) @ rot(35, 'Z'), 'y')
    for i, (d0, b0, d1, b1, L, wa, wb) in enumerate(TH):
        q = frame(d0, b0).slerp(frame(d1, b1), P['thumb']); m = M.Translation(at) @ q.to_matrix().to_4x4(); bone(m, L, wa, wb, i == 2); at = at + q @ V((L, 0, 0))
    # wrist and forearm
    for i, (x, r) in enumerate(((-.55, 1.62), (-1.0, 1.78), (-1.45, 1.62), (-1.9, 1.78), (-2.35, 1.62))): loft('w', [(x - .20, r * 1.22, r * .82, 0), (x + .20, r * 1.22, r * .82, 0)], STEEL if i % 2 else DARK, I, ex=2.3, bev=.08)
    arm = [(-2.75 - q * 22, 2.2 + 1.5 * ease(q * 1.7), 1.55 + 1.3 * ease(q * 1.7), 0) for q in np.linspace(0, 1, 26)]
    loft('arm', [(x, w * .9, h * .9, 0) for x, w, h, _ in arm], DARK, I, bev=0); loft('sleeve', arm, WHITE, I, -128, 128, n=80, thick=.14, bev=.06); loft('under', [(x - .25, w * .985, h * .985, 0) for x, w, h, _ in arm], WHITE, I, 133, 227, n=60, thick=.14, bev=.06)
    # the sun
    s = P['sun']; at = V((7.3 + .3 * s, .35 - .1 * s, -2.55 - 6.0 * s)); rad = mix(.78, 1.36, s)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=rad, location=at); so = bpy.context.object
    for p in so.data.polygons: p.use_smooth = True
    m = bpy.data.materials.new('sun'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (1, .27, .055, 1); e.inputs[1].default_value = mix(17, 25, P['light']); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0]); so.data.materials.append(m)
    # light
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.020, .030, .038, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 1
    def lamp(loc, to, sx, sy, power, c):
        l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y, l.energy, l.color = sx, sy, power, c; o = bpy.data.objects.new('l', l); o.location = loc
        o.rotation_euler = (V(to) - V(loc)).to_track_quat('-Z', 'Y').to_euler(); col.objects.link(o)
    lamp((16, -16, -15), (5, 0, 0), 7, 22, 9500, (.74, .89, 1)); lamp((-9, -14, 11), (3, 0, 0), 5, 24, 4200, (.72, .87, 1)); lamp((4, 24, -6), (5, 0, -1), 16, 9, 900, (.80, .90, 1))
    # the camera stands on the thumb's side, above, and the palm looks up: "up" is -z
    cam = bpy.data.cameras.new('c'); cam.lens = 70; cam.sensor_width = 36; co = bpy.data.objects.new('c', cam); col.objects.link(co); sc.camera = co
    to = V((mix(6.2, 7.9, ease(t)), .3, mix(-1.3, -3.0, ease(t)))); d = V((mix(.62, .50, ease(t)), 1.0, mix(-.40, -.72, ease(t)))).normalized(); co.location = to + d * mix(42, 50, ease(t))
    z = d; x = V((0, 0, -1)).cross(z).normalized(); y = z.cross(x); co.matrix_world = M.Translation(co.location) @ M((x, y, z)).transposed().to_4x4()
    r = sc.render; r.engine = 'CYCLES'; r.resolution_x = r.resolution_y = SIZE; r.resolution_percentage = int(res * 100); r.film_transparent = True
    c = sc.cycles; c.samples = spp; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 5; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.sample_clamp_indirect = 6
    sc.view_settings.view_transform = 'Standard'; r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '16'; r.image_settings.color_mode = 'RGBA'
    # where the sun is in the picture, for the glow
    v = co.matrix_world.inverted() @ at; f = cam.lens / cam.sensor_width; return bpy, (.5 + v.x / -v.z * f, .5 - v.y / -v.z * f, rad / -v.z * f, s)

def render(which, res, spp):
    for i in which:
        p = f'{D}/{i:02d}.npy'
        if os.path.exists(p) and res == 1: continue
        bpy, sun = scene(i / (N - 1), res, spp); f = f'{D}/{i:02d}.exr'; bpy.context.scene.render.filepath = f; bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(f); a = np.empty(im.size[0] * im.size[1] * 4, np.float32); im.pixels.foreach_get(a); os.remove(f)
        np.save(p, a.reshape(im.size[1], im.size[0], 4)[::-1].astype(np.float16)); np.save(p[:-4] + '.sun.npy', np.float32(sun))

def grade(a, sun):
    import cv2
    a = a.astype(np.float32); h = a.shape[0]; rgb, al = a[..., :3], np.clip(a[..., 3:], 0, 1); s = h / 960
    hot = np.minimum(rgb, 14.); B = lambda r: cv2.GaussianBlur(cv2.resize(hot, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA), (0, 0), r * s / 4)
    up = lambda x: cv2.resize(x, (h, h), interpolation=cv2.INTER_CUBIC)
    glow = up(B(9)) * .045 * np.float32([1, .8, .7]) + up(B(32)) * .05 * np.float32([1, .62, .4]) + up(B(120)) * .075 * np.float32([1, .55, .32])
    x = (rgb + BG ** 2.2 * (1 - al) * 1.0 + glow) * .92
    f = lambda v: np.clip((v * (2.51 * v + .03)) / (v * (2.43 * v + .59) + .14), 0, 1)
    L = (x * np.float32([.2126, .7152, .0722])).sum(2, keepdims=True); o = .72 * f(x) + .28 * np.clip(x / np.maximum(L, 1e-6) * f(L), 0, 1)
    o = np.where(o <= .0031308, 12.92 * o, 1.055 * np.maximum(o, 1e-9) ** (1 / 2.4) - .055)
    lift = 1 - np.clip(al * 1.0 + glow.max(2, keepdims=True) * 3, 0, 1); return np.maximum(o, BG * lift)

def finish(out):
    import cv2
    os.makedirs(out, exist_ok=True); y, x = np.mgrid[0:SIZE, 0:SIZE].astype(np.float32) / SIZE; e = lambda t, a, b: (lambda k: k * k * (3 - 2 * k))(np.clip((t - a) / (b - a), 0, 1))
    edge = (e(x, 0, .10) * e(y, 0, .14) * (1 - e(y, .90, 1)))[..., None]; rng = np.random.default_rng(2); g = cv2.GaussianBlur(rng.normal(0, 2.0, (SIZE, SIZE)).astype(np.float32), (0, 0), .7)[..., None] / 255; tot = 0
    for i in range(N):
        o = grade(np.load(f'{D}/{i:02d}.npy'), None)[:, ::-1]; o = BG + (o + g * 1.2 - BG) * edge; p = f'{out}/{i:02d}.webp'
        cv2.imwrite(p, (np.clip(o[..., ::-1], 0, 1) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 72]); tot += os.path.getsize(p)
    print(N, 'frames', tot // 1024, 'KB')

if __name__ == '__main__':
    if sys.argv[1] == 'finish': finish(sys.argv[2] if len(sys.argv) > 2 else 'src/hand')
    else:
        w = sys.argv[2] if len(sys.argv) > 2 else 'all'; w = range(N) if w == 'all' else [int(i) for i in w.split(',')]
        render(w, float(sys.argv[3]) if len(sys.argv) > 3 else 1, int(sys.argv[4]) if len(sys.argv) > 4 else 48)
