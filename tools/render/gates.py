"""
Capital planning: a passage of concrete gates in still water, one low sun at the end.
A loop for one card on juuri.me, 720 x 1008, 144 frames at 24 a second (6 s).

How to run (needs the Python module bpy 5.x, numpy, opencv-python and ffmpeg):

    python3 gates.py --frames all --spp 14          # about 45 s a frame on two cores; run it again and it
                                                    # goes on where it stopped (--limit 540 stops after 9 minutes)
    python3 gates.py --film                         # grade, grain, gates.mp4, gates.webp, sheet.jpg, the checks

    python3 gates.py --frames 0,48 --scale .33 --out t --tag x --set "S=8,graze=20"     # a quick try

Everything lands in --dir (default /home/claude/render/gates): np/ holds the linear frames, png/ the graded ones.

Why the loop has no seam: the camera drifts forward by exactly one gate spacing (S). The gates are copies of
one mesh, so their concrete repeats with them; haze and fading depend only on the distance to the camera; the
sun and the sky stand at infinity; every ripple has a whole number of waves in one spacing and turns a whole
number of times in one loop. Frame 144 is therefore frame 0, and --film measures it if np/0144.npy is there.
"""
import sys, os, math, time, argparse, glob, subprocess
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('--dir', default='/home/claude/render/gates')
ap.add_argument('--out', default='')               # where the linear frames go: DIR/np
ap.add_argument('--film', action='store_true')
ap.add_argument('--frames', default='0')          # "0", "0,40" or "all"
ap.add_argument('--n', type=int, default=144)     # frames in the loop
ap.add_argument('--crf', type=float, default=21)
ap.add_argument('--scale', type=float, default=1.0)
ap.add_argument('--spp', type=int, default=48)
ap.add_argument('--tag', default='')
ap.add_argument('--set', default='')              # "S=5,w=1.4": try another number
ap.add_argument('--limit', type=float, default=1e9)  # stop starting new frames after this many seconds
A = ap.parse_args()
A.out = A.out or A.dir + '/np'


# ---- grade -----------------------------------------------------------------
def smooth(x, lo, hi):
    t = np.clip((x - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t)


def grade(im):
    """Linear light to a picture: the lens's halation, a filmic shoulder, sRGB. 0..1 in and out."""
    import cv2
    s = im.shape[1] / 720
    im = im * 1.18
    hot = np.minimum(im, 12.)
    blur = lambda k: cv2.GaussianBlur(hot, (0, 0), k * s)
    im = im * .90 + blur(7) * .045 + blur(26) * .034 * np.float32([1, .78, .58]) + blur(80) * .024 * np.float32([1, .62, .36])
    def curve(x):
        x = x * .6; return np.clip((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1)
    L = (im * np.float32([.2126, .7152, .0722])).sum(2, keepdims=True)
    # mostly channel by channel, a little by luminance: ember goes to cream, never to pink
    o = .70 * curve(im) + .30 * np.clip(im / np.maximum(L, 1e-6) * curve(L), 0, 1)
    o = np.where(o <= .0031308, 12.92 * o, 1.055 * np.power(np.maximum(o, 1e-9), 1 / 2.4) - .055)
    return o.astype(np.float32)


def film():
    import cv2
    d = A.dir; os.makedirs(d + '/png', exist_ok=True)
    fs = ['%s/%04d.npy' % (A.out, k) for k in range(A.n)]
    fs = [f for f in fs if os.path.exists(f)]
    load = lambda f: grade(np.nan_to_num(np.load(f).astype(np.float32)))
    enc = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb48le', '-s', '720x1008',
        '-r', str(24 * len(fs) / A.n), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p',
        '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'veryslow', '-crf', str(A.crf), '-bf', '4',
        '-x264-params', 'aq-mode=3:aq-strength=1.0:deblock=-1,-1:psy-rd=0.8,0.0:keyint=144', '-an',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
        '-movflags', '+faststart', d + '/gates.mp4'], stdin=subprocess.PIPE)
    rng = np.random.RandomState(1); keep = []; worst = 0
    for i, f in enumerate(fs):
        o = load(f)
        cv2.imwrite('%s/png/%04d.png' % (d, i), (o[..., ::-1] * 255 + .5).astype(np.uint8))
        lum = np.where(o <= .04045, o / 12.92, ((o + .055) / 1.055) ** 2.4) @ np.float32([.2126, .7152, .0722])
        words = cv2.GaussianBlur(lum[int(.62 * 1008):], (0, 0), 2)
        worst = max(worst, float(words.max()))
        if i % max(1, len(fs) // 8) == 0: keep.append(cv2.resize(o, (360, 504), interpolation=cv2.INTER_AREA))
        # fine grain, one value for all three colours, so the dark never shows steps
        n = cv2.GaussianBlur(rng.normal(0, 1, o.shape[:2]).astype(np.float32), (0, 0), .55); n /= n.std()
        o = np.clip(o + n[..., None] * (1.15 + 1.1 * np.sqrt(lum)[..., None] * (1 - lum[..., None])) / 255, 0, 1)
        enc.stdin.write((o * 65535 + .5).astype('<u2').tobytes())
    enc.stdin.close(); enc.wait()
    # the poster is the film's own first frame, read back out of the film
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', d + '/gates.mp4', '-frames:v', '1', '-vf',
        'scale=in_color_matrix=bt709:in_range=tv:out_range=pc:flags=accurate_rnd+full_chroma_int,format=rgb24', d + '/first.png'])
    from PIL import Image
    Image.open(d + '/first.png').save(d + '/gates.webp', quality=88, method=6)
    cv2.imwrite(d + '/sheet.jpg', (np.concatenate(keep[:8], 1)[..., ::-1] * 255 + .5).astype(np.uint8), [1, 90])
    print('frames', len(fs), ' film', os.path.getsize(d + '/gates.mp4') // 1024, 'KB  poster', os.path.getsize(d + '/gates.webp') // 1024, 'KB')
    print('white words on the lower 38 %%: at least %.1f : 1' % (1.05 / (worst + .05)))
    end = '%s/%04d.npy' % (A.out, A.n)
    if os.path.exists(end) and len(fs) == A.n:
        dif = lambda p, q: np.abs(p - q) * 255
        f0, f1, fl, fe = load(fs[0]), load(fs[1]), load(fs[-1]), load(end)
        print('last + 1 against first: mean %.3f max %.1f (of 255)' % (dif(fe, f0).mean(), dif(fe, f0).max()))
        print('one step inside the film: %.3f   over the seam: %.3f' % (dif(f1, f0).mean(), dif(f0, fl).mean()))


if A.film: film(); sys.exit()
import bpy

P = dict(
    a=2.3,       # half the opening
    H=8.2,       # clear height above the water
    w=1.05,      # width of a leg
    lint=1.35,   # height of the lintel
    d=1.4,       # thickness along the passage
    S=9.0,       # spacing: the loop's drift
    z0=8.2,      # camera to the nearest gate's front at frame 0
    e=1.75,      # eye above the water
    f=1.0,       # focal length in picture widths
    vp=0.375,    # horizon, share of the height from the top
    f0=20., f1=58.,   # the haze takes a gate from f0 to f1 metres
    haze=70.,    # how fast the air thickens
    sr=0.042, sv=0.056,  # sun: radius and height, in picture widths
    sun=7., g1=1.6, g2=.5, gr=.24, band=.19, bh=.12, sky=.16,
    lift=4.0, fill=2.6,    # the glow and the cold sky as the walls see them
    graze=38., az=13., under=12., bel=14., deep=.026,
    gi=0, noise=.012, gl=1, mirror=.45,
    rough=.42, spec=.5, rip=1.2, alb=.22,
)
for kv in filter(None, A.set.split(',')):
    k, v = kv.split('='); assert k in P, k; P[k] = float(v)
a, H, w, S, d = P['a'], P['H'], P['w'], P['S'], P['d']

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


class G:
    """A few lines that make node trees readable: sums and products of sockets and numbers."""
    def __init__(s, tree): s.t = tree; s.n = tree.nodes; s.l = tree.links
    def new(s, typ, **kw):
        n = s.n.new(typ)
        for k, v in kw.items(): setattr(n, k, v)
        return n
    def put(s, sock, v):
        if isinstance(v, bpy.types.NodeSocket): s.l.new(v, sock)
        else: sock.default_value = v
    def m(s, op, *v, clamp=False):
        n = s.new('ShaderNodeMath', operation=op, use_clamp=clamp)
        for i, x in enumerate(v): s.put(n.inputs[i], x)
        return n.outputs[0]
    def add(s, *v):
        r = v[0]
        for x in v[1:]: r = s.m('ADD', r, x)
        return r
    def mul(s, *v):
        r = v[0]
        for x in v[1:]: r = s.m('MULTIPLY', r, x)
        return r
    def step(s, x, lo, hi):
        n = s.new('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP')
        for i, v in enumerate((x, lo, hi, 0., 1.)): s.put(n.inputs[i], v)
        return n.outputs[0]
    def xyz(s, v):
        n = s.new('ShaderNodeSeparateXYZ'); s.l.new(v, n.inputs[0]); return n.outputs
    def vec(s, x, y, z):
        n = s.new('ShaderNodeCombineXYZ')
        for i, v in enumerate((x, y, z)): s.put(n.inputs[i], v)
        return n.outputs[0]
    def scale(s, col, k):   # colour times a number
        n = s.new('ShaderNodeVectorMath', operation='SCALE')
        s.put(n.inputs[0], col); s.put(n.inputs['Scale'], k); return n.outputs[0]
    def vadd(s, *v):
        r = v[0]
        for x in v[1:]:
            n = s.new('ShaderNodeVectorMath', operation='ADD')
            s.put(n.inputs[0], r); s.put(n.inputs[1], x); r = n.outputs[0]
        return r


CAMY = []   # value nodes that hold the camera's place


def camera_distance(g):
    v = g.new('ShaderNodeValue'); CAMY.append(v)
    y = g.xyz(g.new('ShaderNodeNewGeometry').outputs['Position'])[1]
    return g.m('SUBTRACT', y, v.outputs[0])


# ---- sky -------------------------------------------------------------------
wd = bpy.data.worlds.new('w'); sc.world = wd
wd.use_nodes = True
g = G(wd.node_tree); g.n.clear()
D = g.xyz(g.new('ShaderNodeTexCoord').outputs['Generated'])


def sky_nodes(g, D, soft=False):
    """The evening in direction D: cold above, ember round the sun. Returns cold, glow, disc light."""
    front = g.m('GREATER_THAN', D[1], 0.02)
    yy = g.m('MAXIMUM', D[1], 0.02)
    u, v = g.m('DIVIDE', D[0], yy), g.m('DIVIDE', D[2], yy)
    dv = g.m('SUBTRACT', v, P['sv'])
    r = g.m('SQRT', g.add(g.mul(u, u), g.mul(dv, dv)))
    ex = lambda x, k: g.m('EXPONENT', g.mul(x, -1. / k))
    wide = g.mul(ex(g.m('ABSOLUTE', v), P['bh']), ex(g.m('ABSOLUTE', u), .5))
    glow = g.vadd(g.scale((1., .30, .055), g.mul(ex(r, .05), P['g1'])),
                  g.scale((1., .34, .09), g.mul(ex(r, P['gr']), P['g2'])),
                  g.scale((1., .43, .19), g.mul(wide, P['band'])))
    glow = g.scale(glow, front)
    up = g.step(D[2], -.1, .8)
    cold = g.scale((.25, .42, .52), g.mul(g.m('SUBTRACT', 1.15, up), P['sky']))
    if soft: return g.vadd(cold, glow)
    disc = g.mul(g.m('SUBTRACT', 1., g.step(r, P['sr'] * .93, P['sr'] * 1.05)), front)
    head = g.step(dv, -P['sr'], P['sr'])          # ember at the foot of the disc, cream at its head
    col = g.vadd(g.scale((.40, .095, .012), g.m('SUBTRACT', 1., head)), g.scale((1., .60, .26), head))
    return cold, glow, g.scale(col, g.mul(disc, P['sun']))


cold, glow, sun = sky_nodes(g, D)
lp = g.new('ShaderNodeLightPath')
# the disc itself is for the eye and for the mirror of the water; on the walls the lamps below do its work,
# so no stray ray ever finds it by chance and nothing sparkles
eye = g.add(lp.outputs['Is Camera Ray'], g.mul(lp.outputs['Is Singular Ray'], P['mirror']))
seen = g.vadd(cold, glow, g.scale(sun, eye))
lit = g.vadd(g.scale(cold, P['fill']), g.scale(glow, P['lift']))
mx = g.new('ShaderNodeMix', data_type='VECTOR')
g.put(mx.inputs[0], lp.outputs['Is Diffuse Ray']); g.put(mx.inputs[4], seen); g.put(mx.inputs[5], lit)
bg = g.new('ShaderNodeBackground'); g.put(bg.inputs[0], mx.outputs[1])
g.l.new(bg.outputs[0], g.new('ShaderNodeOutputWorld').inputs[0])
wd.cycles.sampling_method = 'MANUAL'; wd.cycles.sample_map_resolution = 256


# ---- concrete --------------------------------------------------------------
def concrete():
    mt = bpy.data.materials.new('concrete'); mt.use_nodes = True
    mt.use_transparent_shadow = False
    g = G(mt.node_tree); g.n.clear()
    ob = g.new('ShaderNodeTexCoord').outputs['Object']
    o = g.xyz(ob)
    def noise(scale, detail, sx=1., sy=1., sz=1.):
        n = g.new('ShaderNodeTexNoise')
        g.put(n.inputs['Vector'], g.vec(g.mul(o[0], sx), g.mul(o[1], sy), g.mul(o[2], sz)))
        n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
        return n.outputs[0]
    cloud = noise(.9, 3.); run = noise(2.6, 2., sz=.10)
    # joints of the formwork, one every 1.85 m, a finger wide
    q = g.m('PINGPONG', g.add(o[2], .0), .925)
    joint = g.m('SUBTRACT', 1., g.step(q, .008, .02))
    # the two holes the formwork ties leave in every panel, as in Ando's walls
    nx = g.m('ABSOLUTE', g.xyz(g.new('ShaderNodeNewGeometry').outputs['True Normal'])[0])
    side = g.m('GREATER_THAN', nx, .5)
    hu = g.m('SUBTRACT', g.m('ABSOLUTE', o[0]), a + w / 2)
    ju = g.m('SUBTRACT', o[1], d / 2)
    fu = g.m('SUBTRACT', g.m('ABSOLUTE', g.add(g.mul(hu, g.m('SUBTRACT', 1., side)), g.mul(ju, side))), .30)
    fz = g.m('SUBTRACT', .925, q)
    hole = g.m('SUBTRACT', 1., g.step(g.add(g.mul(fu, fu), g.mul(fz, fz)), .024 ** 2, .036 ** 2))
    wet = g.m('SUBTRACT', 1., g.step(g.add(o[2], g.mul(run, .30)), .16, .50))
    tone = g.mul(P['alb'], g.add(.45, g.mul(cloud, .62), g.mul(run, .50)),
                 g.m('SUBTRACT', 1., g.mul(g.m('MAXIMUM', joint, hole), .65)), g.m('SUBTRACT', 1., g.mul(wet, .62)))
    b = g.new('ShaderNodeBsdfPrincipled')
    g.put(b.inputs['Base Color'], g.scale((1., .97, .93), tone))
    g.put(b.inputs['Roughness'], g.add(P['rough'] - .12, g.mul(cloud, .24), g.mul(wet, -.18)))
    b.inputs['Specular IOR Level'].default_value = P['spec']
    # haze: with distance the gate takes on the light of the sky behind it, and at last gives way to it
    dist = camera_distance(g)
    inc = g.new('ShaderNodeVectorMath', operation='SCALE'); inc.inputs['Scale'].default_value = -1.
    g.l.new(g.new('ShaderNodeNewGeometry').outputs['Incoming'], inc.inputs[0])
    em = g.new('ShaderNodeEmission'); g.put(em.inputs[0], sky_nodes(g, g.xyz(inc.outputs[0]), True))
    hz = g.m('SUBTRACT', 1., g.m('EXPONENT', g.mul(g.m('MAXIMUM', dist, 0.), -1. / P['haze'])))
    fog = g.new('ShaderNodeMixShader'); g.put(fog.inputs[0], hz)
    g.l.new(b.outputs[0], fog.inputs[1]); g.l.new(em.outputs[0], fog.inputs[2])
    far = g.m('MAXIMUM', g.step(dist, P['f0'], P['f1']), g.step(g.mul(dist, -1.), S, 2 * S))
    mix = g.new('ShaderNodeMixShader'); g.put(mix.inputs[0], g.m('POWER', far, .7))
    g.l.new(fog.outputs[0], mix.inputs[1]); g.l.new(g.new('ShaderNodeBsdfTransparent').outputs[0], mix.inputs[2])
    g.l.new(mix.outputs[0], g.new('ShaderNodeOutputMaterial').inputs[0])
    return mt


def gate_mesh():
    """One portal, front face at y=0, feet under the water, a small arris on every edge."""
    ao, top, dn = a + w, H + P['lint'], -1.2
    prof = [(-ao, dn), (-ao, top), (ao, top), (ao, dn), (a, dn), (a, H), (-a, H), (-a, dn)]
    v = [(x, y, z) for y in (0., d) for x, z in prof]
    quads = [(0, 1, 6, 7), (1, 2, 5, 6), (2, 3, 4, 5)]
    f = [q for q in quads] + [tuple(i + 8 for i in reversed(q)) for q in quads]
    f += [(i, i + 8, (i + 1) % 8 + 8, (i + 1) % 8) for i in range(8)]
    me = bpy.data.meshes.new('gate'); me.from_pydata(v, [], f); me.validate()
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    ed = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > .5]
    bmesh.ops.bevel(bm, geom=ed, offset=.022, segments=2, affect='EDGES', profile=.5)
    bm.to_mesh(me); bm.free()
    return me


me = gate_mesh(); me.materials.append(concrete())
for i in range(-3, math.ceil((P['f1'] + P['z0']) / S) + 2):
    ob = bpy.data.objects.new('gate%d' % i, me); ob.location.y = i * S
    sc.collection.objects.link(ob)


# ---- water -----------------------------------------------------------------
PH = []   # (socket, whole turns in one loop, start)


def water():
    mt = bpy.data.materials.new('water'); mt.use_nodes = True
    g = G(mt.node_tree); g.n.clear()
    p = g.xyz(g.new('ShaderNodeNewGeometry').outputs['Position'])
    rng = np.random.RandomState(4)
    sx, sy = [], []
    for i in range(8):
        ny = int(rng.randint(1, 22)) * (1 if i % 2 else -1)   # whole waves in one spacing, so the water repeats with the gates
        ky = 2 * math.pi * ny / S
        kx = rng.uniform(-1, 1) * abs(ky) * .9 + rng.uniform(-.6, .6)
        k = math.hypot(kx, ky)
        turns = -max(1, round(k ** .5 * .8))
        ph = g.new('ShaderNodeValue'); PH.append((ph, turns, rng.uniform(0, 6.283)))
        c = g.m('COSINE', g.add(g.mul(p[0], kx), g.mul(p[1], ky), ph.outputs[0]))
        s = P['rip'] * .0034 * (1. if k < 10 else .7)
        sx.append(g.mul(c, -s * kx / k)); sy.append(g.mul(c, -s * ky / k))
    dist = camera_distance(g)
    calm = g.m('SUBTRACT', 1., g.mul(g.step(dist, 60., 300.), .5))
    nv = g.new('ShaderNodeVectorMath', operation='NORMALIZE')
    g.put(nv.inputs[0], g.vec(g.mul(g.add(*sx), calm), g.mul(g.add(*sy), calm), 1.))
    N = nv.outputs[0]
    gl = g.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = 0.
    gl.inputs['Color'].default_value = (.97, .98, 1., 1.); g.l.new(N, gl.inputs['Normal'])
    df = g.new('ShaderNodeEmission'); df.inputs[0].default_value = (.35, .62, .80, 1); df.inputs[1].default_value = P['deep']
    fr = g.new('ShaderNodeFresnel'); fr.inputs[0].default_value = 1.333; g.l.new(N, fr.inputs[1])
    mix = g.new('ShaderNodeMixShader'); g.l.new(fr.outputs[0], mix.inputs[0])
    g.l.new(df.outputs[0], mix.inputs[1]); g.l.new(gl.outputs[0], mix.inputs[2])
    # the far water melts into the light on the horizon
    m2 = g.new('ShaderNodeMixShader'); g.put(m2.inputs[0], g.mul(g.step(dist, 90., 900.), 1.))
    g.l.new(mix.outputs[0], m2.inputs[1]); g.l.new(g.new('ShaderNodeBsdfTransparent').outputs[0], m2.inputs[2])
    g.l.new(m2.outputs[0], g.new('ShaderNodeOutputMaterial').inputs[0])
    return mt


wm = bpy.data.meshes.new('water')
wm.from_pydata([(-900, -60, 0), (900, -60, 0), (900, 1500, 0), (-900, 1500, 0)], [], [(0, 1, 2, 3)])
wm.materials.append(water())
wo = bpy.data.objects.new('water', wm); sc.collection.objects.link(wo)
wo.visible_shadow = False       # the light that comes up from the water has to pass through it


# ---- lamps: the low light that grazes the inner faces ------------------------
def lamp(az, el, power, soft):
    """Light from the far end, az degrees to the side and el degrees up (minus: off the water)."""
    L = bpy.data.lights.new('l', 'SUN'); L.energy = power; L.angle = math.radians(soft); L.color = (1., .36, .10)
    ob = bpy.data.objects.new('l', L); sc.collection.objects.link(ob)
    ob.rotation_euler = (math.radians(-90 + el) , 0, math.radians(-az))
    ob.visible_glossy = False


for sd in (-1, 1): lamp(sd * P['az'], 5, P['graze'], 9)
lamp(0, -P['bel'], P['under'], 9)

# ---- camera ----------------------------------------------------------------
W0, H0 = 720, 1008
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36.; cd.lens = 36. * P['f']; cd.clip_end = 5000
cd.shift_y = -(.5 - P['vp']) * H0 / W0          # a shift lens: every upright stays upright
cam.rotation_euler = (math.pi / 2, 0, 0)


def place(k):
    t = k / A.n
    y = -P['z0'] + S * t
    cam.location = (0, y, P['e'])
    for n in CAMY: n.outputs[0].default_value = y
    for n, turns, p0 in PH: n.outputs[0].default_value = p0 + 2 * math.pi * turns * t


# ---- render ----------------------------------------------------------------
sc.render.engine = 'CYCLES'
c = sc.cycles
c.device = 'CPU'; c.samples = A.spp; c.use_adaptive_sampling = True; c.adaptive_threshold = P['noise']; c.adaptive_min_samples = 8
c.seed = 7; c.use_animated_seed = False
c.max_bounces = 5; c.diffuse_bounces = int(P['gi']); c.glossy_bounces = int(P['gl']); c.transparent_max_bounces = 24
c.sample_clamp_indirect = 4.; c.caustics_reflective = False; c.caustics_refractive = False; c.blur_glossy = .6
c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.denoising_prefilter = 'ACCURATE'
R = sc.render
R.use_persistent_data = True
R.resolution_x, R.resolution_y = int(W0 * A.scale), int(H0 * A.scale); R.resolution_percentage = 100
R.image_settings.file_format = 'OPEN_EXR'; R.image_settings.color_depth = '16'; R.image_settings.color_mode = 'RGB'
R.use_file_extension = True

# every 16th first, then the ones between: a rough film is there early
fr = [k for st in (16, 8, 4, 2, 1) for k in range(0, A.n, st) if st == 16 or k % (2 * st)] if A.frames == 'all' else [int(x) for x in A.frames.split(',')]
t0 = time.time()
os.makedirs(A.out, exist_ok=True)
for k in fr:
    fp = '%s/%s%04d.npy' % (A.out, A.tag, k)
    if A.frames == 'all' and os.path.exists(fp): continue
    if time.time() - t0 > A.limit: print('PAUSE'); break
    place(k)
    R.filepath = fp + '.part'
    t1, c1 = time.time(), time.process_time(); bpy.ops.render.render(write_still=True)
    done = [x for x in (fp + '.part.exr', fp + '.part') if os.path.exists(x)][0]
    im = bpy.data.images.load(os.path.abspath(done)); im.colorspace_settings.name = 'Non-Color'
    px = np.empty(len(im.pixels), np.float32); im.pixels.foreach_get(px)
    ww, hh = im.size; px = px.reshape(hh, ww, -1)[::-1, :, :3]
    bpy.data.images.remove(im); os.remove(done)
    np.save(fp + '.part.npy', px.astype(np.float16)); os.replace(fp + '.part.npy', fp)
    print('FRAME', k, round(time.time() - t1, 1), 's', round(time.process_time() - c1, 1), 'cpu', flush=True)
