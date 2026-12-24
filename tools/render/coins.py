"""Capital planning: one stack of coins that becomes three projects. Our own scene, own coin, in the cards' common light.
Three pictures from one fixed camera without perspective, so a coin drawn once fits every place:
  before (few coins), after (all of them) and one coin alone on nothing. The page lets the coins land over
  `before` and fades `after` in under them, so the shadows are true at both ends.
python3 tools/render/coins.py <before|after|coin> [scale] [samples]   (needs bpy 5, about a minute each)
python3 tools/render/coins.py finish   grades, writes src/img/coins.webp, coins-after.webp, coin.webp and prints the places"""
import sys, os, math, json, random
import numpy as np
D = os.environ.get('OUT', '/home/claude/render/coins'); W, H = 912, 1277
R, T, EL = 1.0, .185, math.radians(31)               # a coin's radius and thickness, how far the camera looks down
WIDE = 9.0; SHIFT = 1.62                             # how much floor fits across; how far up the picture the scene sits
# where a stack stands, coins before, coins after
S = {'src': (0, 2.45, 12, 12), 'l': (-2.5, .1, 3, 7), 'r': (2.45, -.45, 2, 5), 'f': (-.2, -2.6, 1, 3)}
# the gold lines on the floor, from the first stack to each of the others
LINES = {'l': [(0, 1.36), (-.05, .5), (-.5, .15), (-1.38, .22)], 'r': [(0, 1.36), (.05, .2), (.5, -.25), (1.33, -.36)], 'f': [(0, 1.36), (0, .4), (-.2, -.2), (-.2, -1.2)]}
rnd = random.Random(4); JIT = {k: [(rnd.uniform(-.035, .035), rnd.uniform(-.03, .03), rnd.uniform(0, 6)) for _ in range(20)] for k in S}

def px(x, y, z):
    """floor to picture, in parts of its width and height"""
    return .5 + x / WIDE, .5 - (y * math.sin(EL) + z * math.cos(EL) + SHIFT) / (WIDE * H / W)

def render(what, scale, spp):
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    def mat(name, col, rough, metal, extra=None):
        m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
        if extra: extra(m.node_tree, b)
        return m
    def scratch(nt, b):
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 9; n.inputs['Detail'].default_value = 6
        r = nt.nodes.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = .2; r.inputs['To Max'].default_value = .36
        nt.links.new(n.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Roughness'])
    gold = mat('gold', (.83, .45, .15), .27, 1, scratch)
    def grain(nt, b):
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 26; n.inputs['Detail'].default_value = 8
        c = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(c.outputs['Object'], n.inputs['Vector'])
        u = nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .12; u.inputs['Distance'].default_value = .02
        nt.links.new(n.outputs[0], u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal'])
    slate = mat('slate', (.035, .043, .05), .3, 0, grain)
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
            for i in range(a if what == 'after' else b): j = JIT[k][i]; put(x + j[0], y + j[1], i * T, j[2])
    bpy.ops.mesh.primitive_plane_add(size=80); fl = bpy.context.object; fl.data.materials.append(slate); fl.visible_camera = what != 'coin'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']
    g = nt.nodes.new('ShaderNodeTexCoord'); se = nt.nodes.new('ShaderNodeSeparateXYZ'); cr = nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(g.outputs['Generated'], se.inputs[0]); nt.links.new(se.outputs[2], cr.inputs[0]); nt.links.new(cr.outputs[0], bg.inputs[0])
    e = cr.color_ramp.elements; e[0].position = 0; e[0].color = (.30, .35, .37, 1); e[1].position = 1; e[1].color = (.035, .042, .05, 1); m = e.new(.42); m.color = (.10, .12, .135, 1)
    bg.inputs[1].default_value = 1
    def lamp(loc, at, size, power, col, sy=None):
        l = bpy.data.lights.new('l', 'AREA'); l.energy = power; l.color = col; l.shape = 'RECTANGLE'; l.size = size; l.size_y = sy or size
        o = bpy.data.objects.new('l', l); o.location = loc; sc.collection.objects.link(o)
        import mathutils
        o.rotation_euler = (mathutils.Vector(at) - mathutils.Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    lamp((-5, 9, 8.5), (0, 0, .5), 5, 1650, (.93, .98, 1))            # the mist's light, from behind on the left
    lamp((8, -3, 5), (0, 0, .6), 2.2, 330, (1, .72, .46), 5)        # ember, low from the right
    lamp((-6, -7, 3.2), (0, 0, .8), 2, 120, (.85, .94, 1), 6)       # a thin cool edge
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.sensor_fit = 'HORIZONTAL'; cam.ortho_scale = WIDE; co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
    up = (0, math.sin(EL), math.cos(EL)); back = (0, -math.cos(EL), math.sin(EL))
    co.location = [-SHIFT * up[i] + 30 * back[i] for i in range(3)]; co.rotation_euler = (math.pi / 2 - EL, 0, 0)
    r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y = W, H; r.resolution_percentage = int(scale * 100); r.film_transparent = what == 'coin'
    if what == 'coin':                                              # only the part of the picture the coin is in, at twice the size
        r.resolution_percentage = 200; r.use_border = r.use_crop_to_border = True; (cx, cy) = px(0, 0, 3 * T + T / 2); r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = cx - .15, cx + .15, 1 - cy - .07, 1 - cy + .07
    c = sc.cycles; c.samples = spp; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 6; c.use_adaptive_sampling = True; c.adaptive_threshold = .02
    sc.view_settings.view_transform = 'Standard'
    r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '32'; r.image_settings.color_mode = 'RGBA'; r.filepath = D + '/' + what + '.exr'; bpy.ops.render.render(write_still=True)
    i = bpy.data.images.load(r.filepath); a = np.empty(i.size[0] * i.size[1] * 4, np.float32); i.pixels.foreach_get(a); np.save(D + '/' + what + '.npy', a.reshape(i.size[1], i.size[0], 4)[::-1]); os.remove(r.filepath)
    if what != 'coin':                                              # where the coins are, for the grade
        fl.visible_camera = False; r.film_transparent = True; c.samples = 12; c.use_denoising = False; bpy.ops.render.render(write_still=True)
        i = bpy.data.images.load(r.filepath); i.reload(); i.pixels.foreach_get(a); np.save(D + '/' + what + '-mask.npy', a.reshape(i.size[1], i.size[0], 4)[::-1][..., 3]); os.remove(r.filepath)

def curve(x):
    x = np.maximum(x, 0) * .95; o = np.clip((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1)
    return np.where(o <= .0031308, 12.92 * o, 1.055 * np.maximum(o, 1e-9) ** (1 / 2.4) - .055)

def finish(out):
    import cv2
    rd = lambda n: np.load(D + '/' + n + '.npy').astype(np.float32)
    for n, name in (('before', 'coins'), ('after', 'coins-after')):
        im = curve(rd(n)[..., :3]); h, w = im.shape[:2]; y, x = np.mgrid[0:h, 0:w].astype(np.float32); u, v = x / w, y / h
        far = np.clip(1 - v / .52, 0, 1) ** 1.5 * (1 - .3 * np.abs(u - .36) * 2)
        far = (far * (1 - .86 * np.clip(rd(n + '-mask'), 0, 1)))[..., None]            # the mist takes the floor and leaves the gold
        im = im * (1 - far) + np.array([196, 208, 209.]) / 255 * far
        sm = lambda t: t * t * (3 - 2 * t); side = sm(np.clip((.52 - u) / .52, 0, 1)) * sm(np.clip((v - .30) / .26, 0, 1)) * (1 - np.clip(rd(n + '-mask'), 0, 1))
        im = im * (1 - .80 * side)[..., None]                                          # the window's reflection stays behind the coins
        foot = np.clip((v - .60) / .24, 0, 1)[..., None]; im = im * (1 - foot) + np.array([13, 19, 24.]) / 255 * foot
        im = cv2.resize(im.astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC) * 255
        im += cv2.GaussianBlur(np.random.default_rng(1).normal(0, 3.4, (H, W)).astype(np.float32), (0, 0), .7)[..., None]
        cv2.imwrite(out + '/' + name + '.webp', np.clip(im[..., ::-1], 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
    c = rd('coin'); a = np.clip(c[..., 3:], 0, 1); rgb = curve(c[..., :3] / np.maximum(a, 1e-4)); o = (np.concatenate([rgb, a], 2) * 255).astype(np.uint8)
    ys, xs = np.where(o[..., 3] > 2); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    cv2.imwrite(out + '/coin.webp', o[y0:y1, x0:x1][..., [2, 1, 0, 3]], [cv2.IMWRITE_WEBP_QUALITY, 86])
    # where the coin's cut-out sits when its foot is at (x, y, z), in per cent of the picture
    import json
    cw, ch = (x1 - x0) / (2 * W) * 100, (y1 - y0) / (2 * H) * 100; X, Y = px(0, 0, 3 * T + T / 2); full = (int((X - .15) * 2 * W), int((Y - .07) * 2 * H))
    ox, oy = (full[0] + x0) / (2 * W) - px(0, 0, 3 * T)[0], (full[1] + y0) / (2 * H) - px(0, 0, 3 * T)[1]
    print('coin %.2f%% x %.2f%%' % (cw, ch))
    for k, (x, y, b, n) in S.items():
        for i in range(b, n): j = JIT[k][i]; p = px(x + j[0], y + j[1], i * T); print(k, i, '%.2f %.2f' % ((p[0] + ox) * 100, (p[1] + oy) * 100))

    for k, q in LINES.items(): print(k, 'M%.0f %.0fC%.0f %.0f %.0f %.0f %.0f %.0f' % tuple(t for a in q for t in (px(*a, 0)[0] * W, px(*a, 0)[1] * H)))

if __name__ == '__main__':
    if sys.argv[1] == 'finish': finish(sys.argv[2] if len(sys.argv) > 2 else 'src/img')
    else: render(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 1, int(sys.argv[3]) if len(sys.argv) > 3 else 96)
