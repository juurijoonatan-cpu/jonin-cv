import bpy, sys, os, math, time, argparse
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('--out', default='/home/claude/render/gates/exr')
ap.add_argument('--frames', default='0')          # "0", "0,40" or "all"
ap.add_argument('--n', type=int, default=144)     # frames in the loop
ap.add_argument('--scale', type=float, default=1.0)
ap.add_argument('--spp', type=int, default=48)
ap.add_argument('--tag', default='')
ap.add_argument('--set', default='')              # "S=5,w=1.4": try another number
ap.add_argument('--limit', type=float, default=1e9)  # stop starting new frames after this many seconds
A = ap.parse_args()

P = dict(
    a=2.0,       # half the opening
    H=7.4,       # clear height above the water
    w=1.5,       # width of a leg
    lint=1.7,    # height of the lintel
    d=1.1,       # thickness along the passage
    S=6.0,       # spacing: the loop's drift
    z0=4.2,      # camera to the nearest gate's front at frame 0
    e=1.75,      # eye above the water
    f=1.0,       # focal length in picture widths
    vp=0.375,    # horizon, share of the height from the top
    f0=30., f1=78.,   # the haze takes a gate from f0 to f1 metres
    sr=0.040, sv=0.030,  # sun: radius and height, in picture widths
    sun=16., g1=2.2, g2=.42, band=.16, sky=.05, cold=1.,
    lift=3.0,    # the glow as the walls see it
    rough=.42, spec=.5, rip=1.0, alb=.16,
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
front = g.m('GREATER_THAN', D[1], 0.02)
yy = g.m('MAXIMUM', D[1], 0.02)
u, v = g.m('DIVIDE', D[0], yy), g.m('DIVIDE', D[2], yy)
dv = g.m('SUBTRACT', v, P['sv'])
r = g.m('SQRT', g.add(g.mul(u, u), g.mul(dv, dv)))
disc = g.mul(g.m('SUBTRACT', 1., g.step(r, P['sr'] * .93, P['sr'] * 1.05)), front)
ex = lambda x, k: g.m('EXPONENT', g.mul(x, -1. / k))
wide = g.mul(ex(g.m('ABSOLUTE', v), .10), ex(g.m('ABSOLUTE', u), .55))
glow = g.vadd(g.scale((1., .30, .055), g.mul(ex(r, .055), P['g1'])),
              g.scale((1., .24, .075), g.mul(ex(r, .21), P['g2'])),
              g.scale((1., .34, .17), g.mul(wide, P['band'])))
up = g.step(D[2], -.05, .9)
cold = g.scale((.30, .43, .55), g.mul(g.m('SUBTRACT', 1.12, up), P['sky'] * P['cold']))
warm_up = g.step(dv, -P['sr'], P['sr'])          # ember at the foot of the disc, cream at its head
suncol = g.vadd(g.scale((1., .30, .05), g.m('SUBTRACT', 1., warm_up)), g.scale((1., .60, .26), warm_up))
seen = g.vadd(cold, g.scale(glow, front), g.scale(suncol, g.mul(disc, P['sun'])))
lit = g.vadd(cold, g.scale(glow, g.mul(front, P['lift'])), g.scale(suncol, g.mul(disc, P['sun'])))
lp = g.new('ShaderNodeLightPath')
mx = g.new('ShaderNodeMix', data_type='VECTOR')
g.put(mx.inputs[0], lp.outputs['Is Diffuse Ray']); g.put(mx.inputs[4], seen); g.put(mx.inputs[5], lit)
bg = g.new('ShaderNodeBackground'); g.put(bg.inputs[0], mx.outputs[1])
g.l.new(bg.outputs[0], g.new('ShaderNodeOutputWorld').inputs[0])
wd.cycles.sampling_method = 'MANUAL'; wd.cycles.sample_map_resolution = 2048


# ---- concrete --------------------------------------------------------------
def concrete():
    mt = bpy.data.materials.new('concrete'); mt.use_nodes = True
    g = G(mt.node_tree); g.n.clear()
    ob = g.new('ShaderNodeTexCoord').outputs['Object']
    o = g.xyz(ob)
    def noise(scale, detail, sx=1., sy=1., sz=1.):
        n = g.new('ShaderNodeTexNoise')
        g.put(n.inputs['Vector'], g.vec(g.mul(o[0], sx), g.mul(o[1], sy), g.mul(o[2], sz)))
        n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
        return n.outputs[0]
    cloud = noise(.9, 4.); run = noise(2.6, 3., sz=.10); pore = noise(26., 3.)
    # joints of the formwork, one every 1.85 m, a finger wide
    q = g.m('PINGPONG', g.add(o[2], .0), .925)
    joint = g.m('SUBTRACT', 1., g.step(q, .008, .02))
    wet = g.m('SUBTRACT', 1., g.step(g.add(o[2], g.mul(run, .30)), .16, .50))
    tone = g.mul(P['alb'], g.add(.45, g.mul(cloud, .62), g.mul(run, .50)),
                 g.m('SUBTRACT', 1., g.mul(joint, .6)), g.m('SUBTRACT', 1., g.mul(wet, .62)))
    b = g.new('ShaderNodeBsdfPrincipled')
    g.put(b.inputs['Base Color'], g.scale((1., .97, .93), tone))
    g.put(b.inputs['Roughness'], g.add(P['rough'] - .12, g.mul(cloud, .24), g.mul(wet, -.18)))
    b.inputs['Specular IOR Level'].default_value = P['spec']
    bp = g.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .35; bp.inputs['Distance'].default_value = .012
    g.put(bp.inputs['Height'], g.add(g.mul(cloud, .8), g.mul(pore, .22), g.mul(joint, -1.)))
    g.l.new(bp.outputs[0], b.inputs['Normal'])
    # haze: the gate gives way to the sky behind it
    far = g.step(camera_distance(g), P['f0'], P['f1'])
    mix = g.new('ShaderNodeMixShader'); g.put(mix.inputs[0], g.m('POWER', far, .7))
    g.l.new(b.outputs[0], mix.inputs[1]); g.l.new(g.new('ShaderNodeBsdfTransparent').outputs[0], mix.inputs[2])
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
for i in range(-4, 16):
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
    for i in range(14):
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
    calm = g.m('SUBTRACT', 1., g.mul(g.step(dist, 10., 60.), .85))
    nv = g.new('ShaderNodeVectorMath', operation='NORMALIZE')
    g.put(nv.inputs[0], g.vec(g.mul(g.add(*sx), calm), g.mul(g.add(*sy), calm), 1.))
    N = nv.outputs[0]
    gl = g.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .035
    gl.inputs['Color'].default_value = (.97, .98, 1., 1.); g.l.new(N, gl.inputs['Normal'])
    df = g.new('ShaderNodeBsdfDiffuse'); df.inputs['Color'].default_value = (.004, .007, .009, 1)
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
sc.collection.objects.link(bpy.data.objects.new('water', wm))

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
c.device = 'CPU'; c.samples = A.spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .012; c.adaptive_min_samples = 16
c.seed = 7; c.use_animated_seed = False
c.max_bounces = 7; c.diffuse_bounces = 3; c.glossy_bounces = 5; c.transparent_max_bounces = 24
c.sample_clamp_indirect = 4.; c.caustics_reflective = False; c.caustics_refractive = False; c.blur_glossy = .6
c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.denoising_prefilter = 'ACCURATE'
R = sc.render
R.use_persistent_data = True
R.resolution_x, R.resolution_y = int(W0 * A.scale), int(H0 * A.scale); R.resolution_percentage = 100
R.image_settings.file_format = 'OPEN_EXR'; R.image_settings.color_depth = '16'; R.image_settings.color_mode = 'RGB'
R.use_file_extension = True

fr = range(A.n) if A.frames == 'all' else [int(x) for x in A.frames.split(',')]
t0 = time.time()
os.makedirs(A.out, exist_ok=True)
for k in fr:
    fp = '%s/%s%04d.npy' % (A.out, A.tag, k)
    if A.frames == 'all' and os.path.exists(fp): continue
    if time.time() - t0 > A.limit: print('PAUSE'); break
    place(k)
    R.filepath = fp + '.part'
    t1 = time.time(); bpy.ops.render.render(write_still=True)
    done = [x for x in (fp + '.part.exr', fp + '.part') if os.path.exists(x)][0]
    im = bpy.data.images.load(os.path.abspath(done)); im.colorspace_settings.name = 'Non-Color'
    px = np.empty(len(im.pixels), np.float32); im.pixels.foreach_get(px)
    ww, hh = im.size; px = px.reshape(hh, ww, -1)[::-1, :, :3]
    bpy.data.images.remove(im); os.remove(done)
    np.save(fp + '.part.npy', px.astype(np.float16)); os.replace(fp + '.part.npy', fp)
    print('FRAME', k, round(time.time() - t1, 1), flush=True)
