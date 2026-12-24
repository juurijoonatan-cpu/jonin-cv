"""Capital planning: three stacks in the snow, by the frozen lake of lake.py (winter()). Our own scene and coin.
Pictures from one fixed low camera without perspective, so a coin drawn once fits every place:
  before (few coins), after (all of them), sun (all of them, only the first light) and one coin alone.
python3 tools/render/coins.py <before|after|sun|coin> [scale] [samples]   (needs bpy 5; run lake.py first)
python3 tools/render/coins.py finish   puts them before the lake, writes src/img/coins.webp, coins-after.webp, coins-sun.webp, coin.webp and prints the coins' places"""
import sys, os, math, random
import numpy as np
D = os.environ.get('OUT', '/home/claude/render/coins'); W, H = 1000, 1400
R, T, EL = 1.0, .185, math.radians(11)
WIDE = 10.6; SHIFT = -.35                            # how much fits across; where the foot of the stacks sits
S = {'a': (-3.05, .5, 5, 5), 'b': (-.25, 0, 7, 10), 'c': (2.6, .35, 10, 17)}   # a stack's place, its coins before and after
rnd = random.Random(4); JIT = {k: [(rnd.uniform(-.045, .045), rnd.uniform(-.04, .04), rnd.uniform(0, 6)) for _ in range(20)] for k in S}

def px(x, y, z):
    """scene to picture, in parts of its width and height"""
    return .5 + x / WIDE, .5 - (y * math.sin(EL) + z * math.cos(EL) + SHIFT) / (WIDE * H / W)

def render(what, scale, spp):
    import bpy, bmesh, mathutils
    from mathutils import noise as mn
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    def mat(name, col, rough, metal, extra=None):
        m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
        if extra: extra(m.node_tree, b)
        return m
    def ramp(nt, src, stops):
        r = nt.nodes.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position, e[0].color = stops[0][0], (*stops[0][1], 1); e[1].position, e[1].color = stops[-1][0], (*stops[-1][1], 1)
        for q, c in stops[1:-1]: m = e.new(q); m.color = (*c, 1)
        nt.links.new(src, r.inputs[0]); return r.outputs[0]
    def tex(nt, kind, scale, detail=6, out=0):
        n = nt.nodes.new(kind); n.inputs['Scale'].default_value = scale; c = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(c.outputs['Object'], n.inputs['Vector'])
        if 'Detail' in n.inputs: n.inputs['Detail'].default_value = detail
        return n.outputs[out]
    def worn(nt, b):                                                # nickel that has been in many pockets, no two alike
        i = nt.nodes.new('ShaderNodeObjectInfo'); mx = nt.nodes.new('ShaderNodeMixRGB'); mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1
        nt.links.new(ramp(nt, i.outputs['Random'], [(0, (.50, .455, .38)), (.5, (.62, .585, .52)), (1, (.56, .47, .35))]), mx.inputs[1])
        nt.links.new(ramp(nt, tex(nt, 'ShaderNodeTexNoise', 3.4, 8), [(.3, (.42, .40, .38)), (.62, (1, 1, 1))]), mx.inputs[2]); nt.links.new(mx.outputs[0], b.inputs['Base Color'])
        nt.links.new(ramp(nt, tex(nt, 'ShaderNodeTexNoise', 11, 8), [(.3, (.24,) * 3), (.7, (.46,) * 3)]), b.inputs['Roughness'])
        u = nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .12; u.inputs['Distance'].default_value = .02; nt.links.new(tex(nt, 'ShaderNodeTexNoise', 40, 6), u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal'])
    gold = mat('coin', (.6, .55, .48), .3, 1, worn)
    def rock(nt, b):                                                # grey and red granite, wet in the hollows
        mx = nt.nodes.new('ShaderNodeMixRGB'); mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1
        nt.links.new(ramp(nt, tex(nt, 'ShaderNodeTexNoise', .55, 8), [(.34, (.15, .155, .15)), (.52, (.24, .215, .195)), (.68, (.31, .215, .165))]), mx.inputs[1])
        nt.links.new(ramp(nt, tex(nt, 'ShaderNodeTexVoronoi', 15, 0), [(.0, (.35, .35, .36)), (.35, (1, 1, 1)), (.8, (1.0, .97, .93))]), mx.inputs[2]); nt.links.new(mx.outputs[0], b.inputs['Base Color'])
        nt.links.new(ramp(nt, tex(nt, 'ShaderNodeTexNoise', .8, 9), [(.36, (.10,) * 3), (.50, (.40,) * 3), (.7, (.62,) * 3)]), b.inputs['Roughness'])
        u = nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .30; u.inputs['Distance'].default_value = .02; nt.links.new(tex(nt, 'ShaderNodeTexNoise', 14, 12), u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal'])
    stone = mat('rock', (.15, .15, .15), .3, 0, rock)
    def white(nt, b):                                               # wind-packed snow: soft light inside, a fine grain on top
        nt.links.new(ramp(nt, tex(nt, 'ShaderNodeTexNoise', .7, 5), [(.3, (.80, .855, .92)), (.7, (.90, .925, .955))]), b.inputs['Base Color']); b.inputs['Subsurface Weight'].default_value = .35; b.inputs['Subsurface Radius'].default_value = (.10, .16, .24); b.inputs['Subsurface Scale'].default_value = .5
        n1, n2 = tex(nt, 'ShaderNodeTexNoise', 26, 10), tex(nt, 'ShaderNodeTexNoise', 90, 3); a = nt.nodes.new('ShaderNodeMath'); a.operation = 'ADD'; nt.links.new(n1, a.inputs[0]); nt.links.new(n2, a.inputs[1])
        u = nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .45; u.inputs['Distance'].default_value = .03; nt.links.new(a.outputs[0], u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal'])
    snow = mat('snow', (.88, .91, .95), .62, 0, white)
    # the coin: a turned profile, a raised rim, a dished face with one fine ring, a milled edge
    prof = [(0, .150), (.50, .150), (.53, .160), (.57, .160), (.60, .150), (.80, .150), (.835, .178), (.93, .185), (.968, .176), (.985, .160), (.985, .025), (.968, .009), (.93, 0), (0, 0)]
    N = 288; vs, fs = [], []
    for i in range(N):
        a = 2 * math.pi * i / N; tooth = .013 * (.5 + .5 * math.cos(a * 96))
        for r, z in prof: vs.append(((r - (tooth if .98 < r else 0)) * math.cos(a), (r - (tooth if .98 < r else 0)) * math.sin(a), z))
    P = len(prof)
    for i in range(N):
        for j in range(P - 1):
            a, b, c, d = i * P + j, i * P + j + 1, ((i + 1) % N) * P + j + 1, ((i + 1) % N) * P + j
            fs.append((a, b, c, d))
    me = bpy.data.meshes.new('coin'); me.from_pydata(vs, [], fs); me.validate(); me.materials.append(gold)
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    try: me.set_sharp_from_angle(angle=math.radians(28))
    except Exception: pass
    def put(x, y, z, a):
        o = bpy.data.objects.new('c', me); o.location = (x, y, z); o.rotation_euler = (0, 0, a); sc.collection.objects.link(o); return o
    if what == 'coin': put(0, 0, 3 * T, .4)
    else:
        for k, (x, y, b, a) in S.items():
            for i in range(b if what == 'before' else a): j = JIT[k][i]; put(x + j[0], y + j[1], i * T, j[2])
    # the ground: long low drifts, flat where the stacks stand, pressed up a little round them
    nx, ny = 420, 420; vs, fs = [], []
    for j in range(ny):
        for i in range(nx):
            x = -9 + 18 * i / (nx - 1); y = 5 - 33 * (j / (ny - 1)) ** 1.25; p = mathutils.Vector((x * .3, y * .3, 1.7))
            flat = max(math.exp(-(((x - q[0]) ** 2 + (y - q[1]) ** 2) / 1.9) ** 2) for q in S.values())
            z = .42 * mn.fractal(p * .75, 2.2, 2.0, 3) + .10 * mn.noise(mathutils.Vector((x * .55 + y * .5, y * 1.5, 4))) + .02 * mn.noise(mathutils.Vector((x * 2.2 + y, y * 4.5, 8))) - .06
            edge = 2.6 + .30 * x - .02 * x * x + 1.1 * mn.noise(mathutils.Vector((x * .35, 9, 0))); z -= .5 * max(0, y - edge) ** 1.5
            near = min(math.hypot(x - q[0], y - q[1]) for q in S.values()); rim = .055 * math.exp(-((near - 1.17) / .13) ** 2) * (.6 + .8 * mn.noise(mathutils.Vector((x * 3, y * 3, 2))))
            vs.append((x, y, z * (1 - flat) - .004 * flat + max(0, rim)))
    for j in range(ny - 1):
        for i in range(nx - 1): a = j * nx + i; fs.append((a, a + nx, a + nx + 1, a + 1))
    rm = bpy.data.meshes.new('rock'); rm.from_pydata(vs, [], fs); rm.materials.append(snow)
    for p in rm.polygons: p.use_smooth = True
    ro = bpy.data.objects.new('rock', rm); sc.collection.objects.link(ro); ro.visible_camera = what != 'coin'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']
    g = nt.nodes.new('ShaderNodeTexCoord'); se = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Generated'], se.inputs[0])
    nt.links.new(ramp(nt, se.outputs[2], [(0, (.10, .13, .16)), (.02, (.40, .47, .54)), (.25, (.46, .55, .66)), (1, (.24, .33, .46))]), bg.inputs[0]); bg.inputs[1].default_value = 0 if what == 'sun' else .92
    def lamp(loc, at, size, power, col, sy=None):
        l = bpy.data.lights.new('l', 'AREA'); l.energy = power; l.color = col; l.shape = 'RECTANGLE'; l.size = size; l.size_y = sy or size
        o = bpy.data.objects.new('l', l); o.location = loc; sc.collection.objects.link(o); o.rotation_euler = (mathutils.Vector(at) - mathutils.Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    if what == 'sun':
        lamp((11, 13, 4.2), (1.6, 0, 2.2), 1.6, 5200, (1, .47, .17)); lamp((13, -2, 5), (2.4, 0, 2.9), 1.2, 1150, (1, .50, .20))    # low through the mist, from behind on the right
    else: lamp((-9, 12, 11), (0, 0, .5), 8, 1100, (.82, .91, 1)); lamp((9, 6, 5), (0, 0, 1), 5, 200, (.90, .95, 1))
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.sensor_fit = 'HORIZONTAL'; cam.ortho_scale = WIDE; co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
    up = (0, math.sin(EL), math.cos(EL)); back = (0, -math.cos(EL), math.sin(EL))
    co.location = [-SHIFT * up[i] + 60 * back[i] for i in range(3)]; co.rotation_euler = (math.pi / 2 - EL, 0, 0); cam.clip_end = 200
    r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y = W, H; r.resolution_percentage = int(scale * 100); r.film_transparent = True
    r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = 0, 1, .14, .80
    if what == 'coin': r.resolution_percentage = 200; (cx, cy) = px(0, 0, 3 * T + T / 2); r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = cx - .12, cx + .12, 1 - cy - .04, 1 - cy + .04
    c = sc.cycles; c.samples = spp; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 5; c.use_adaptive_sampling = True; c.adaptive_threshold = .03
    sc.view_settings.view_transform = 'Standard'; os.makedirs(D, exist_ok=True)
    r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '32'; r.image_settings.color_mode = 'RGBA'; r.filepath = D + '/' + what + '.exr'; bpy.ops.render.render(write_still=True)
    i = bpy.data.images.load(r.filepath); a = np.empty(i.size[0] * i.size[1] * 4, np.float32); i.pixels.foreach_get(a); np.save(D + '/' + what + '.npy', a.reshape(i.size[1], i.size[0], 4)[::-1]); os.remove(r.filepath)

def curve(x):
    x = np.maximum(x, 0) * .95; o = np.clip((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1)
    return np.where(o <= .0031308, 12.92 * o, 1.055 * np.maximum(o, 1e-9) ** (1 / 2.4) - .055)

def finish(out):
    import cv2; sys.path.insert(0, os.path.dirname(__file__)); import lake
    def rd(n):
        a = np.load(D + '/' + n + '.npy').astype(np.float32); o = np.zeros((H, W, 4), np.float32); y0, y1 = round(.20 * H), round(.86 * H); o[y0:y1] = cv2.resize(a, (W, y1 - y0), interpolation=cv2.INTER_AREA if a.shape[1] > W else cv2.INTER_CUBIC); return o
    b, a, s = rd('before'), rd('after'), rd('sun'); P = lambda n: np.load('/home/claude/render/lake/' + n + '.npy')
    def comp(front, plate):
        al = np.clip(front[..., 3:], 0, 1); return lake.foot(curve(front[..., :3] / np.maximum(al, 1e-3)) * al + plate * (1 - al), .56, .84)
    sun = a.copy(); sun[..., :3] = a[..., :3] * .86 + s[..., :3]
    for n, f, p in (('coins', b, 'plate'), ('coins-after', a, 'plate'), ('coins-sun', sun, 'plate-sun')): lake.save(f'{out}/{n}.webp', comp(f, P(p)), 80)
    c = np.load(D + '/coin.npy').astype(np.float32); al = np.clip(c[..., 3:], 0, 1); o = (np.concatenate([curve(c[..., :3] / np.maximum(al, 1e-4)), al], 2) * 255).astype(np.uint8)
    ys, xs = np.where(o[..., 3] > 2); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; cv2.imwrite(out + '/coin.webp', o[y0:y1, x0:x1][..., [2, 1, 0, 3]], [cv2.IMWRITE_WEBP_QUALITY, 86])
    X, Y = px(0, 0, 3 * T + T / 2); q = px(0, 0, 3 * T); ox, oy = (int((X - .12) * 2 * W) + x0) / (2 * W) - q[0], (int((Y - .04) * 2 * H) + y0) / (2 * H) - q[1]
    print('coin %.2f%% wide' % ((x1 - x0) / (2 * W) * 100))
    for k, (x, y, b, n) in S.items():
        for i in range(b, n): j = JIT[k][i]; p = px(x + j[0], y + j[1], i * T); print(k, i, '%.2f, %.2f' % ((p[0] + ox) * 100, (p[1] + oy) * 100))

if __name__ == '__main__':
    if sys.argv[1] == 'finish': finish(sys.argv[2] if len(sys.argv) > 2 else 'src/img')
    else: render(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 1, int(sys.argv[3]) if len(sys.argv) > 3 else 96)
