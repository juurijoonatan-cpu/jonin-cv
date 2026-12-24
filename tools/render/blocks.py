"""PLAN -> MAKE: the film on the "Enterprise transformation" card.

Four solid oak cubes stand in a stair on white paper and spell PLAN. One after the other
each rolls a quarter turn to the right over its bottom edge, and the row reads MAKE.

Run (Python with Blender as a module, `pip install bpy fonttools brotli skia-pathops`, and ffmpeg):

    python3 blocks.py font  <albert-sans-latin-wght-normal.woff2>   # once: a 500 weight ttf
    python3 blocks.py still <frame> [scale %] [samples] [out.png]   # one picture to judge
    python3 blocks.py film  [first] [last]                          # the frames; skips those on disk
    python3 blocks.py pack                                          # blocks.mp4, blocks.webp, sheet.jpg

Everything lands in $OUT (default /home/claude/render/blocks), nothing in the repo.

How it is built
- The letters lie on the top faces. The next letter waits on the left side of its cube with the
  same "up", so both words stand upright after a roll to the right and nothing has to be turned.
- The camera looks straight along the axis the cubes roll about. PLAN stands left of its middle
  and MAKE right of it, so the sides it sees are always the blank ones: right sides before the
  roll, left sides after it. The two words never show at once in a hold.
- A roll is a real one: the rounded edge rolls on the paper without slipping (`pose`).
- The wood is one solid texture cut by the faces: long grain on top and on the sides, end grain
  with its rings and rays on the front.
"""
import math, os, subprocess, sys

OUT = os.environ.get('OUT', '/home/claude/render/blocks')
FONT = os.path.join(OUT, 'AlbertSans-500.ttf')
W, H = 720, 1008
FPS = 30
ROLL, LAG = 33, 13              # frames one roll takes, frames between two starts
LAST = ROLL + 3 * LAG           # frame 0 is PLAN, frame LAST is MAKE
HOLD = 2.6                      # seconds each word rests
SPP = 48
CAP = .62                       # height of the letters, in cubes

PITCH_Y, PITCH_X = 1.025, .315  # the stair: depth and side step between two cubes
WORDS = ('PLAN', 'MAKE')
# per cube: edge radius, size, turn (degrees), pith of the tree (x, z), ring width, lightness, seed
CUBES = [
    (.040, 1.000,  0.5, (-1.7, -2.3), .070, 1.00, 1.3),
    (.046, 0.996, -0.7, ( 2.4, -1.2), .060, 0.94, 4.7),
    (.038, 1.003,  0.3, (-0.5, -2.9), .076, 1.04, 8.1),
    (.044, 0.998, -0.4, ( 1.3, -1.9), .066, 0.97, 12.9),
]


# ---------------------------------------------------------------- motion

def smooth(a, b, x):
    x = min(1, max(0, (x - a) / (b - a)))
    return x * x * (3 - 2 * x)


def angle(f):
    """Quarter turn in degrees for frame f of one roll: a slow lift, over the balance point at
    about 58 % of the time, down faster, then one small rock of half a degree and rest."""
    t = f / ROLL
    if t <= 0:
        return 0.0
    if t >= 1:
        return 90.0
    # cubic Hermite pieces through (time, angle, speed)
    keys = [(0, 0, 0), (.30, 11, 84), (.56, 45, 178), (.80, 88.2, 88), (.86, 90, 0), (.925, 89.45, 0), (1, 90, 0)]
    for (t0, a0, v0), (t1, a1, v1) in zip(keys, keys[1:]):
        if t <= t1:
            h = t1 - t0
            s = (t - t0) / h
            return ((2*s**3 - 3*s**2 + 1) * a0 + (s**3 - 2*s**2 + s) * h * v0
                    + (3*s**2 - 2*s**3) * a1 + (s**3 - s**2) * h * v1)


def pose(i, f):
    """Centre (x, y, z) and turn about Y for cube i at film frame f."""
    r, size, _, _, _, _, _ = CUBES[i]
    th = math.radians(angle(f - i * LAG))
    a = size / 2 - r                                  # from the centre to the edge's own axis
    travel = 2 * a + r * math.pi / 2
    x0 = -travel + i * PITCH_X
    y = (1.5 - i) * PITCH_Y
    cx, cz = x0 + a + r * th, r                       # the edge's axis rolls along the paper
    return (cx - a * math.cos(th) + a * math.sin(th), y, cz + a * math.sin(th) + a * math.cos(th)), th


# ---------------------------------------------------------------- scene

def build(scale=100, spp=SPP):
    import bmesh, bpy
    from mathutils import Euler, Matrix, Vector
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    col = sc.collection.objects

    # ---- materials
    def nodes(name):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        t = m.node_tree
        bsdf = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED')
        return m, t, bsdf

    class G:
        """A few helpers that make node trees readable."""
        def __init__(s, tree): s.t = tree
        def new(s, kind, **kw):
            n = s.t.nodes.new(kind)
            for k, v in kw.items(): setattr(n, k, v)
            return n
        def put(s, sock, v):
            if hasattr(v, 'links'): s.t.links.new(v, sock)
            else: sock.default_value = v
        def m(s, op, *a, clamp=False):
            n = s.new('ShaderNodeMath', operation=op, use_clamp=clamp)
            for k, v in enumerate(a): s.put(n.inputs[k], v)
            return n.outputs[0]
        def xyz(s, x, y, z):
            n = s.new('ShaderNodeCombineXYZ')
            for k, v in enumerate((x, y, z)): s.put(n.inputs[k], v)
            return n.outputs[0]
        def noise(s, vec, scale, detail=2, rough=.5, w=0.0):
            n = s.new('ShaderNodeTexNoise', noise_dimensions='3D')
            v = s.new('ShaderNodeVectorMath', operation='ADD')       # w moves to another patch of noise
            s.put(v.inputs[0], vec); v.inputs[1].default_value = (w * 7.13, w * 3.71, w * 5.37)
            s.put(n.inputs['Vector'], v.outputs[0])
            s.put(n.inputs['Scale'], scale); s.put(n.inputs['Detail'], detail); s.put(n.inputs['Roughness'], rough)
            return n.outputs[0]
        def step(s, v, a, b, lo=0.0, hi=1.0):
            n = s.new('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP')
            for k, x in enumerate((v, a, b, lo, hi)): s.put(n.inputs[k], x)
            return n.outputs[0]
        def mix(s, f, a, b, mode='MIX'):
            n = s.new('ShaderNodeMix', data_type='RGBA', blend_type=mode)
            s.put(n.inputs[0], f)
            for k, v in ((6, a), (7, b)):
                s.put(n.inputs[k], v if hasattr(v, 'links') else (*v, 1))
            return n.outputs[2]

    def oak(name, pith, ring, light, seed):
        m, t, bsdf = nodes(name)
        g = G(t)
        tc = g.new('ShaderNodeTexCoord')
        s = g.new('ShaderNodeSeparateXYZ'); g.put(s.inputs[0], tc.outputs['Object'])
        x, y, z = s.outputs
        n = g.new('ShaderNodeSeparateXYZ'); g.put(n.inputs[0], tc.outputs['Normal'])
        end = g.step(g.m('ABSOLUTE', n.outputs[1]), .5, .9)          # 1 on the end grain
        # the trunk runs along y; it wanders slowly, so the lines on the long faces are never ruled
        slow = g.xyz(x, g.m('MULTIPLY', y, .55), z)
        wx = g.m('MULTIPLY', g.m('SUBTRACT', g.noise(slow, 1.3, 2, w=seed), .5), .34)
        wz = g.m('MULTIPLY', g.m('SUBTRACT', g.noise(slow, 1.3, 2, w=seed + 31), .5), .34)
        dx = g.m('SUBTRACT', g.m('ADD', x, wx), pith[0])
        dz = g.m('SUBTRACT', g.m('ADD', z, wz), pith[1])
        r = g.m('SQRT', g.m('ADD', g.m('MULTIPLY', dx, dx), g.m('MULTIPLY', dz, dz)))
        ang = g.m('ARCTAN2', dz, dx)
        # good years and lean years
        years = g.m('MULTIPLY', g.m('SUBTRACT', g.noise(g.xyz(r, 0, 0), 5.5, 1, w=seed + 5), .5), .16)
        phase = g.m('DIVIDE', g.m('ADD', r, years), ring)
        fr = g.m('FRACT', phase)
        # a ring: open early wood with pores, then it closes slowly into a darker late line
        late = g.m('MULTIPLY', g.step(fr, .35, .93), g.step(fr, .955, 1.0, 1.0, 0.0))
        early = g.m('ADD', g.step(fr, .0, .28, 1.0, 0.0), g.step(fr, .97, 1.0))
        # fibres: noise drawn out along the trunk
        fib = g.noise(g.xyz(x, g.m('MULTIPLY', y, .035), z), 95, 3, .62, w=seed)
        fib2 = g.noise(g.xyz(x, g.m('MULTIPLY', y, .06), z), 26, 2, .5, w=seed + 9)
        cloud = g.noise(g.xyz(x, g.m('MULTIPLY', y, .35), z), 2.2, 2, w=seed + 17)
        # pores: short dark strokes along the trunk, dots on the end grain
        po = g.noise(g.xyz(x, g.m('MULTIPLY', y, .05), z), 62, 1, .4, w=seed + 23)
        pores = g.m('MULTIPLY', g.step(po, .56, .66), g.m('ADD', g.m('MULTIPLY', early, .9), .10, clamp=True))
        # rays: thin pale lines from the middle of the trunk outwards
        ra = g.noise(g.xyz(g.m('MULTIPLY', ang, r), g.m('MULTIPLY', y, .4), g.m('MULTIPLY', r, .10)), 42, 1, .4, w=seed + 41)
        rays = g.step(ra, .60, .70)

        late = g.m('MULTIPLY', late, g.m('SUBTRACT', 1, g.m('MULTIPLY', end, .08)))
        c = g.mix(late, (.660, .485, .315), (.520, .350, .205))
        c = g.mix(g.m('MULTIPLY', g.step(fib, .32, .72), .42), c, (.745, .585, .405))
        c = g.mix(g.m('MULTIPLY', g.step(fib2, .45, .8), .28), c, (.42, .270, .150))
        c = g.mix(g.m('MULTIPLY', rays, g.m('ADD', .14, g.m('MULTIPLY', end, .20))), c, (.80, .655, .47))
        c = g.mix(g.m('MULTIPLY', pores, .72), c, (.245, .150, .080))
        c = g.mix(g.m('MULTIPLY', g.step(cloud, .35, .75), .16), c, (.52, .345, .20))
        hsv = g.new('ShaderNodeHueSaturation')
        g.put(hsv.inputs['Color'], c)
        hsv.inputs['Value'].default_value = 1.14 * light
        hsv.inputs['Saturation'].default_value = .74
        hsv.inputs['Hue'].default_value = .506
        g.put(bsdf.inputs['Base Color'], hsv.outputs[0])
        g.put(bsdf.inputs['Roughness'], g.m('ADD', .44, g.m('MULTIPLY', fib, .22)))
        bsdf.inputs['Specular IOR Level'].default_value = .38
        h = g.m('SUBTRACT', g.m('ADD', g.m('MULTIPLY', fib, .35), g.m('MULTIPLY', late, .08)), pores)
        b = g.new('ShaderNodeBump'); g.put(b.inputs['Strength'], g.m('SUBTRACT', .16, g.m('MULTIPLY', end, .09))); b.inputs['Distance'].default_value = .006
        g.put(b.inputs['Height'], h)
        g.put(bsdf.inputs['Normal'], b.outputs[0])
        return m

    # letters: stained, almost black wood, a hair below the surface
    ink, t, bsdf = nodes('letter')
    g = G(t)
    p = g.new('ShaderNodeTexCoord').outputs['Object']
    s = g.new('ShaderNodeSeparateXYZ'); g.put(s.inputs[0], p)
    f = g.noise(g.xyz(s.outputs[0], g.m('MULTIPLY', s.outputs[1], .05), s.outputs[2]), 60, 2, .6)
    g.put(bsdf.inputs['Base Color'], g.mix(f, (.010, .012, .014), (.030, .029, .028)))
    bsdf.inputs['Roughness'].default_value = .62
    bsdf.inputs['Specular IOR Level'].default_value = .25

    paper, t, bsdf = nodes('paper')
    g = G(t)
    p = g.new('ShaderNodeTexCoord').outputs['Object']
    bsdf.inputs['Base Color'].default_value = (.80, .805, .80, 1)
    bsdf.inputs['Roughness'].default_value = .85
    bsdf.inputs['Specular IOR Level'].default_value = .2

    # ---- cubes
    font = bpy.data.fonts.load(FONT)

    def letter(ch, m):
        """The solid that cuts one letter .016 deep into a face; m puts the face's plane in place."""
        cu = bpy.data.curves.new(ch, 'FONT')
        cu.body, cu.font, cu.size, cu.resolution_u = ch, font, .92, 12
        cu.extrude = .016
        o = bpy.data.objects.new(ch, cu); col.link(o)
        bpy.context.view_layer.update()
        me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        bpy.data.objects.remove(o)
        xs = [v.co.x for v in me.vertices]; ys = [v.co.y for v in me.vertices]
        k = CAP / (max(ys) - min(ys))                 # all these letters are as tall as the capitals
        mid = Matrix.Translation((-(min(xs) + max(xs)) / 2 * k, -(min(ys) + max(ys)) / 2 * k, 0))
        me.transform(m @ mid @ Matrix.Diagonal((k, k, 1, 1)))
        bm = bmesh.new(); bm.from_mesh(me)             # one closed solid, or the cut fails
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(me); bm.free()
        me.materials.clear(); me.materials.append(ink)
        o = bpy.data.objects.new('cut ' + ch, me); col.link(o)
        return o

    cubes = []
    for i, (rad, size, turn, pith, ring, light, seed) in enumerate(CUBES):
        bpy.ops.mesh.primitive_cube_add(size=size)
        o = bpy.context.object
        o.name = 'cube %d' % i
        o.data.materials.append(oak('oak %d' % i, pith, ring, light, seed))
        b = o.modifiers.new('edge', 'BEVEL'); b.width = rad; b.segments = 6; b.harden_normals = False
        bpy.ops.object.modifier_apply(modifier='edge')
        for poly in o.data.polygons: poly.use_smooth = True
        a = size / 2
        top = Matrix.Translation((0, 0, a))
        side = Matrix(((0, 0, -1, -a), (0, 1, 0, 0), (1, 0, 0, 0), (0, 0, 0, 1)))   # right = +z, up = +y
        for ch, m in ((WORDS[0][i], top), (WORDS[1][i], side)):
            cut = letter(ch, m)
            md = o.modifiers.new('cut', 'BOOLEAN'); md.object = cut; md.solver = 'MANIFOLD'
            md.operation = 'DIFFERENCE'; md.material_mode = 'TRANSFER'
            bpy.context.view_layer.objects.active = o
            bpy.ops.object.modifier_apply(modifier='cut')
            bpy.data.objects.remove(cut)
        # flat faces and letter walls stay crisp, only the edge round is smooth
        o.data.set_sharp_from_angle(angle=math.radians(24))
        wn = o.modifiers.new('n', 'WEIGHTED_NORMAL'); wn.keep_sharp = True
        o.rotation_mode = 'QUATERNION'
        base = Euler((0, 0, math.radians(turn))).to_quaternion()
        for fr in range(-1, LAST + 2):
            loc, th = pose(i, fr)
            o.location = loc
            o.rotation_quaternion = base @ Euler((0, th, 0)).to_quaternion()
            o.keyframe_insert('location', frame=fr)
            o.keyframe_insert('rotation_quaternion', frame=fr)
        for lay in o.animation_data.action.layers:
            for strip in lay.strips:
                for bag in strip.channelbags:
                    for fc in bag.fcurves:
                        for k in fc.keyframe_points: k.interpolation = 'LINEAR'
        cubes.append(o)

    # ---- paper
    bpy.ops.mesh.primitive_plane_add(size=120)
    bpy.context.object.data.materials.append(paper)

    # ---- light
    def area(name, at, to, size, power, colour, shape='RECTANGLE'):
        l = bpy.data.lights.new(name, 'AREA')
        l.shape, l.size, l.size_y, l.energy, l.color = shape, size[0], size[1], power, colour
        o = bpy.data.objects.new(name, l); col.link(o)
        o.location = at
        o.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()
        return o
    area('window', (-10.5, 6.2, 14.0), (0, 0, .3), (7.5, 8.5), 3000, (1, .965, .915))
    area('bounce', (6.5, -2.0, 2.2), (0, 0, .4), (4, 3), 95, (1, .84, .68))
    ember = area('ember', (4.2, -2.6, 1.0), (.3, -.6, .5), (.5, .5), 34, (1, .23, .035))
    only = bpy.data.collections.new('wood')           # the ember touches the wood, not the paper
    for o in cubes: only.objects.link(o)
    ember.light_linking.receiver_collection = only
    wo = bpy.data.worlds.new('sky'); sc.world = wo; wo.use_nodes = True
    bg = next(n for n in wo.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs[0].default_value = (.84, .92, 1.0, 1); bg.inputs[1].default_value = .50

    # ---- camera: straight along the roll axis, 50 degrees down
    el, dist = math.radians(50), 12.5
    look = Vector((0, .05, .45))
    cam = bpy.data.cameras.new('cam'); co = bpy.data.objects.new('cam', cam); col.link(co)
    co.location = look + dist * Vector((0, -math.cos(el), math.sin(el)))
    co.rotation_euler = (math.pi / 2 - el, 0, 0)
    cam.sensor_fit, cam.sensor_width = 'HORIZONTAL', 36
    cam.lens = 36 * dist / 4.85                      # 4.85 cubes across the picture
    cam.shift_y, cam.shift_x = -.264, .012           # the row lives in the upper part, still in perspective
    cam.dof.use_dof = True
    cam.dof.focus_distance = dist - .3
    cam.dof.aperture_fstop = .75
    sc.camera = co

    # ---- render
    r = sc.render
    r.engine = 'CYCLES'
    r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, scale
    r.fps = FPS
    r.use_persistent_data = True
    r.use_motion_blur, r.motion_blur_shutter = True, .36
    r.image_settings.file_format = 'PNG'
    r.image_settings.color_mode = 'RGB'
    r.image_settings.color_depth = '16'
    c = sc.cycles
    c.device = 'CPU'
    c.samples, c.seed, c.use_animated_seed = spp, 7, False
    c.use_adaptive_sampling, c.adaptive_threshold, c.adaptive_min_samples = True, .03, 12
    c.use_denoising, c.denoiser = True, 'OPENIMAGEDENOISE'
    c.denoising_input_passes, c.denoising_prefilter = 'RGB_ALBEDO_NORMAL', 'ACCURATE'
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces = 4, 3, 1
    c.caustics_reflective = c.caustics_refractive = False
    c.sample_clamp_indirect = 4
    sc.view_settings.view_transform = 'AgX' if os.environ.get('AGX') else 'Khronos PBR Neutral'
    sc.view_settings.exposure = float(os.environ.get('EXPO', .04))
    return sc


def still(frame, scale=50, spp=24, out=None):
    import bpy
    sc = build(scale, spp)
    sc.frame_set(frame)
    sc.render.filepath = out or os.path.join(OUT, 'test', 'f%03d.png' % frame)
    bpy.ops.render.render(write_still=True)


def film(first=0, last=LAST):
    import bpy
    sc = None
    for f in range(first, last + 1):
        path = os.path.join(OUT, 'frames', '%03d.png' % f)
        if os.path.exists(path):
            continue
        sc = sc or build()
        sc.frame_set(f)
        sc.render.filepath = path + '.part.png'
        bpy.ops.render.render(write_still=True)
        os.rename(path + '.part.png', path)
        print('frame', f, flush=True)


def pack(crf=20):
    """The loop: PLAN, hold, roll, MAKE, hold, the same frames backwards."""
    fr = lambda f: os.path.join(OUT, 'frames', '%03d.png' % f)
    hold = round(HOLD * FPS)
    order = [0] * hold + list(range(1, LAST)) + [LAST] * hold + list(range(LAST - 1, 0, -1))
    lst = os.path.join(OUT, 'loop.txt')
    with open(lst, 'w') as t:
        for f in order: t.write("file '%s'\nduration %.6f\n" % (fr(f), 1 / FPS))
    ff = ['ffmpeg', '-v', 'error', '-y']
    # 16 bit frames go to 8 bit with error diffusion, so the paper does not band
    tags = ['-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv']
    vf = 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int:sws_dither=ed,format=yuv420p'
    subprocess.run(ff + ['-r', str(FPS), '-f', 'concat', '-safe', '0', '-i', lst, '-vf', vf, '-r', str(FPS), '-frames:v', str(len(order)),
                         '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'veryslow', '-crf', str(crf),
                         '-x264-params', 'aq-mode=3:aq-strength=1.0:deblock=-1,-1:keyint=300:colorprim=bt709:transfer=bt709:colormatrix=bt709',
                         '-pix_fmt', 'yuv420p', *tags, '-an', '-movflags', '+faststart', os.path.join(OUT, 'blocks.mp4')], check=True)
    # the poster is the film's own first frame, so nothing jumps when the film takes over
    first = os.path.join(OUT, 'first.png')
    subprocess.run(ff + ['-i', os.path.join(OUT, 'blocks.mp4'), '-frames:v', '1', '-vf',
                         'scale=in_color_matrix=bt709:in_range=tv:flags=accurate_rnd+full_chroma_int,format=rgb24', first], check=True)
    from PIL import Image
    Image.open(first).save(os.path.join(OUT, 'blocks.webp'), quality=88, method=6)
    pick = [round(k * LAST / 11) for k in range(12)]
    sheet = Image.new('RGB', (12 * 240, 336))
    for k, f in enumerate(pick):
        tmp = os.path.join(OUT, 'test', 's.png')
        subprocess.run(ff + ['-i', fr(f), '-vf', 'scale=240:336:flags=lanczos,format=rgb24', tmp], check=True)
        sheet.paste(Image.open(tmp), (k * 240, 0))
    sheet.save(os.path.join(OUT, 'sheet.jpg'), quality=90)
    print(len(order) / FPS, 's', os.path.getsize(os.path.join(OUT, 'blocks.mp4')) // 1000, 'KB')


def make_font(src):
    from fontTools.ttLib import TTFont
    from fontTools.varLib.instancer import OverlapMode, instantiateVariableFont
    f = instantiateVariableFont(TTFont(src), {'wght': 500}, overlap=OverlapMode.REMOVE)
    f.flavor = None
    f.save(FONT)


if __name__ == '__main__':
    cmd, a = sys.argv[1], sys.argv[2:]
    if cmd == 'font': make_font(a[0])
    if cmd == 'still': still(int(a[0]), *map(int, a[1:3]), *a[3:4])
    if cmd == 'film': film(*map(int, a))
    if cmd == 'pack': pack(*a)
