"""
The objects in "Where our materials go": one small scene per industry. Each one
stands on a drill core, a round piece of the same ground the island is cut from.

    blender -b --factory-startup -P objects.py -- <out folder> [names or all] [height] [samples]

The pictures have a clear background. objects.mjs turns them into small WebP
files in ghanshyam-group/assets/img/uses/.
"""
import sys, os, time, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gg import *

E, EL, G, W, INK = '#0B7453', '#12946b', '#D9A21F', '#F4F3EE', '#12333b'


def P(name, col, rough=.5, metal=0.0, trans=0.0, coat=0.0, sss=0.0, sheen=0.0, ior=1.45, bump=None, speck=None):
    """One surface: a colour (or a function of the material), and how it takes light."""
    m = Mat(name, rough, metal); b = m.b.inputs
    m.color(col(m) if callable(col) else col)
    b['Transmission Weight'].default_value = trans; b['Coat Weight'].default_value = coat; b['Coat Roughness'].default_value = .06
    b['Subsurface Weight'].default_value = sss; b['Subsurface Radius'].default_value = (.12, .08, .06); b['Sheen Weight'].default_value = sheen
    b['IOR'].default_value = ior; b['Specular IOR Level'].default_value = .5
    if bump: m.bump(bump(m), .5, .02)
    return m.m


def thin(name, tint=(.93, 1, .985), edge=.5, body=None):
    """Thin clear glass: you see straight through it, and it shines at the edges."""
    m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    out, mix, t, g, f, k = (n.new('ShaderNode' + k) for k in ('OutputMaterial', 'MixShader', 'BsdfTransparent', 'BsdfGlossy', 'LayerWeight', 'MapRange'))
    t.inputs[0].default_value = (*tint, 1); g.inputs['Roughness'].default_value = .04; f.inputs['Blend'].default_value = edge
    k.interpolation_type = 'SMOOTHSTEP'; k.inputs['From Min'].default_value = .30; k.inputs['From Max'].default_value = 1.05; k.inputs['To Min'].default_value = .035; k.inputs['To Max'].default_value = .62
    l.new(f.outputs['Facing'], k.inputs['Value']); l.new(k.outputs['Result'], mix.inputs[0]); l.new(t.outputs[0], mix.inputs[1]); l.new(g.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], out.inputs[0])
    if body:      # a little colour in the glass itself
        d, x = n.new('ShaderNodeBsdfTranslucent'), n.new('ShaderNodeMixShader'); d.inputs[0].default_value = hexc(body[0]); x.inputs[0].default_value = body[1]
        l.new(mix.outputs[0], x.inputs[1]); l.new(d.outputs[0], x.inputs[2]); l.new(x.outputs[0], out.inputs[0])
    return m


def glow(name, col, s):
    m = Mat(name, .6); m.color(col); m.emit(col, s); return m.m


def speckled(base, bits, scale=55):
    def f(m):
        c = m.mix(m.rng(m.noise(6, 5, .6), .35, .7, 0, .35), base, '#ffffff', 'SOFT_LIGHT')
        for i, (col, lo) in enumerate(bits):
            c = m.mix(m.rng(m.voro(scale * (1 + .37 * i), rand=1.0, vec=m.vec(1 + .1 * i, 1, 1)), lo, lo * .72), c, col)
        return c
    return f


def core():
    """The drill core: uneven beds of rock, with a clean salt-white top."""
    N = Noise(4); seg, nz = 220, 150; v, f = [], []; a = np.linspace(0, TAU, seg, endpoint=False); z = -np.linspace(0, 1, nz) ** 1.1 * 3.2
    for k, h in enumerate(z):
        rel = 0
        for i, (d0, _, out) in enumerate(STRATA[:-1]):
            d1 = STRATA[i + 1][0]; rel += out * smooth(d0 - .02, d0 + .02, -h) * (1 - smooth(d1 - .02, d1 + .02, -h))
        r = 1 + rel * .42 + .020 * N.fbm(np.cos(a) * 3, np.sin(a) * 3, h * 5 * np.ones_like(a), oct=4) - .045 * np.exp(-(-h) / .018)
        v += [(math.cos(t) * q, math.sin(t) * q, h) for t, q in zip(a, r)]
    f += [(k * seg + i, (k + 1) * seg + i, (k + 1) * seg + (i + 1) % seg, k * seg + (i + 1) % seg) for k in range(nz - 1) for i in range(seg)]
    M = Mesh('core'); M.add(v, f, strata_material('core', 1.3, soil='#efe6d2'), True)
    top = Mat('top', .9); n = top.noise(26, 6, .7); top.color(top.mix(top.rng(top.noise(3.2, 5, .6), .35, .7), '#f1ede4', '#fbf8f1')); top.bump(top.add(n, top.mul(top.noise(3, 4, .6), .8)), .35, .02)
    M.add([(math.cos(t) * .957, math.sin(t) * .957, 0) for t in a], [tuple(range(seg))], top.m); M.make()


def place(o, loc=(0, 0, 0), rot=(0, 0, 0), s=1): o.location = loc; o.rotation_euler = rot; o.scale = (s, s, s); return o


def bev(o, w=.012, n=3):
    b = o.modifiers.new('bev', 'BEVEL'); b.width = w; b.segments = n; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(40)
    b.harden_normals = False; [setattr(p, 'use_smooth', True) for p in o.data.polygons]; s = o.modifiers.new('wn', 'WEIGHTED_NORMAL'); s.keep_sharp = True; return o


def blob(M, c, r, mat, sq=(1, 1, 1), rot=(0, 0, 0), seg=20):
    """An egg, a fruit, a nut."""
    old = M.push(Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((*sq, 1)))
    M.lathe([(max(1e-4, r * math.sin(math.pi * i / 12)), -r * math.cos(math.pi * i / 12)) for i in range(13)], mat, seg, cap=False); M.M = old


def heap(n, R, h, seed, minr=0.0):
    """Points on a small hill, from the outside in."""
    rng = random.Random(seed); out = []
    for i in range(n):
        q = math.sqrt(minr + (1 - minr) * (1 - i / n)); a = i * 2.39996 + rng.random() * .5; r = R * q
        out.append((r * math.cos(a), r * math.sin(a), h * (1 - q ** 1.7) + rng.random() * .01, rng))
    return out


# ------------------------------------------------------------------ the scenes
def glass():
    clear = thin('clear', (.985, 1, .995), body=('#9fe6d2', .16)); edge = P('edge', '#2aa283', .12, trans=.35, coat=.6); base = P('base', E, .38, coat=.5); lid = P('lid', G, .28, 1)
    M = Mesh('rack'); M.box((0, .16, .06), (1.5, .62, .12), base); bev(M.make(), .02)
    for i, (x, y, w, h, t) in enumerate(((-.10, .33, 1.16, 1.40, -.05), (.05, .15, 1.10, 1.14, -.05), (-.12, -.03, .98, .86, -.05))):
        S = Mesh('sheet'); S.at((x, y, .10), (t, 0, .04 * (i - 1))); th = .032; z = h
        S.add([(-w / 2, -th / 2, 0), (w / 2, -th / 2, 0), (w / 2, th / 2, 0), (-w / 2, th / 2, 0), (-w / 2, -th / 2, z), (w / 2, -th / 2, z), (w / 2, th / 2, z), (-w / 2, th / 2, z)], [(0, 1, 5, 4), (2, 3, 7, 6)], clear)
        S.add([(-w / 2, -th / 2, 0), (w / 2, -th / 2, 0), (w / 2, th / 2, 0), (-w / 2, th / 2, 0), (-w / 2, -th / 2, z), (w / 2, -th / 2, z), (w / 2, th / 2, z), (-w / 2, th / 2, z)], [(4, 5, 6, 7), (1, 2, 6, 5), (3, 0, 4, 7), (0, 3, 2, 1)], edge); S.make()
    B = Mesh('bottle'); green = P('green', '#7fd1ae', .02, trans=1, ior=1.5)
    prof = [(0, .0), (.15, 0), (.17, .02), (.17, .46), (.155, .55), (.07, .70), (.058, .74), (.058, .90), (.068, .905), (.068, .945), (.046, .945), (.046, .74), (.058, .69), (.143, .54), (.156, .45), (.156, .035), (0, .03)]
    B.lathe(prof, green, 64, (.58, -.40, 0), cap=False); B.make()
    J = Mesh('jar'); J.lathe([(0, 0), (.19, 0), (.21, .03), (.21, .34), (.17, .40), (.17, .44), (.155, .44), (.155, .39), (.194, .33), (.194, .04), (0, .03)], clear, 64, (-.52, -.50, 0), cap=False); J.cyl((-.52, -.50, .43), .18, .07, lid, 64, bevel=.012); J.make()


def gear(M, r, teeth, w, mat, face, hole=.17, spokes=6, y=0):
    pts = []
    for i in range(teeth):
        for a, q in ((.0, r * .87), (.16, r * .88), (.27, r), (.56, r), (.67, r * .88), (.83, r * .87)): t = TAU * (i + a) / teeth; pts.append((q * math.cos(t), q * math.sin(t)))
    n = len(pts); ri = r * .70; v = [(x, y - w / 2, z) for x, z in pts] + [(x, y + w / 2, z) for x, z in pts] + [(ri * math.cos(TAU * i / n), y - w / 2, ri * math.sin(TAU * i / n)) for i in range(n)] + [(ri * math.cos(TAU * i / n), y + w / 2, ri * math.sin(TAU * i / n)) for i in range(n)]
    M.add(v, [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], face); M.add(v, [(2 * n + i, 2 * n + (i + 1) % n, (i + 1) % n, i) for i in range(n)] + [(3 * n + i, n + i, n + (i + 1) % n, 3 * n + (i + 1) % n) for i in range(n)] + [(2 * n + i, 3 * n + i, 3 * n + (i + 1) % n, 2 * n + (i + 1) % n) for i in range(n)], mat)
    for k in range(spokes): t = TAU * k / spokes; M.beam((hole * math.cos(t), y, hole * math.sin(t)), (ri * 1.03 * math.cos(t), y, ri * 1.03 * math.sin(t)), w * .42, mat, h=r * .15)
    M.lathe([(hole * .55, -w * .75), (hole * 1.5, -w * .75), (hole * 1.6, -w * .66), (hole * 1.6, w * .66), (hole * 1.5, w * .75), (hole * .55, w * .75), (hole * .55, -w * .75)], face, 48, (0, y, 0), 'y', cap=False)


def foundry():
    iron = P('iron', lambda m: m.mix(m.rng(m.noise(14, 5, .65), .35, .7), '#30383d', '#525b60'), .52, .85, bump=lambda m: m.noise(46, 5, .7)); steel = P('steel', '#cdd3d6', .24, 1); clay = P('clay', lambda m: m.mix(m.rng(m.noise(9, 5, .65), .3, .7), '#8d7b6b', '#b5a28e'), .9, bump=lambda m: m.noise(20, 5, .7))
    M = Mesh('gear'); M.at((-.14, .22, .75), (-.10, 0, -.34)); gear(M, .76, 22, .24, iron, steel); bev(M.make(), .010, 2)
    S = Mesh('small'); S.at((.50, .10, .10), (math.pi / 2 - .02, .25, .3)); gear(S, .34, 14, .17, iron, steel, .09, 5); bev(S.make(), .007, 2)
    C = Mesh('crucible'); c = (.42, -.52, 0); C.lathe([(0, 0), (.17, 0), (.20, .03), (.265, .36), (.275, .44), (.245, .44), (.235, .37), (0, .37)], clay, 64, c, cap=False); C.make()
    L = Mesh('melt'); L.lathe([(0, .385), (.236, .385)], glow('melt', '#ff7a1e', 9), 48, c, cap=False); L.make()
    l = bpy.data.lights.new('hot', 'POINT'); l.energy = 9; l.color = (1, .42, .12); l.shadow_soft_size = .15; o = bpy.data.objects.new('hot', l); o.location = (.42, -.52, .62); bpy.context.collection.objects.link(o)


def construction():
    mort = P('mortar', '#cfc8bb', .95, bump=lambda m: m.noise(60, 4, .7)); bricks = [P('b%d' % i, (lambda c: lambda m: m.mix(m.rng(m.noise(11, 6, .7, seed=i), .35, .72), c, '#8c3f28'))(c), .88, bump=lambda m: m.noise(30, 6, .72)) for i, c in enumerate(('#c8663f', '#b95a37', '#d27a50', '#c06d4a'))]
    wood = P('wood', lambda m: m.mix(m.rng(m.noise(5, 5, .6, vec=m.vec(1, 1, 12)), .35, .7), '#a56a35', '#d09a5a'), .5, coat=.3); steel = P('steel', '#d5dadd', .2, 1); rng = random.Random(3)
    bl, bh, bd, j = .46, .15, .22, .028; M = Mesh('wall'); K = Mesh('mortar')
    for r in range(6):
        z = r * (bh + j) + bh / 2 + .01; n = [3, 3, 3, 2.5, 2, 1][r]; o = 0 if r % 2 else bl / 2
        for i in range(4):
            x = -.80 + o + i * (bl + j) + (0 if r % 2 else -bl / 2 + (bl / 2 if i == 0 else 0)); w = bl
            if not r % 2 and i == 0: x, w = -.80 + bl / 4 - .005, bl / 2 - .01
            if x + w / 2 > -.92 + n * (bl + j) + .12: continue
            M.box((x, .12 + rng.uniform(-.006, .006), z), (w, bd, bh), bricks[rng.randrange(4)], (0, rng.uniform(-.008, .008), rng.uniform(-.012, .012)))
        top = -.92 + n * (bl + j); K.box(((-.90 + min(top, .78)) / 2 - .02, .12, z - bh / 2 - j / 2 + .008), (min(top, .78) + .84, bd - .035, j + .03), mort)
        if r < 5: K.box(((-.90 + min(top, .74)) / 2 - .06, .12, z), (min(top, .74) + .72, bd - .05, bh), mort)
    bev(M.make(), .014, 3); K.make()
    H = Mesh('heap'); H.lathe([(.30, 0), (.27, .05), (.17, .13), (.06, .17), (0, .175)], mort, 40, (.44, -.42, 0), cap=False); H.make()
    T = Mesh('trowel'); T.at((.30, -.52, .20), (.30, .12, -.7)); T.add([(-.0, -.32, -.012), (.15, .14, -.012), (-.15, .14, -.012), (-.0, -.32, .004), (.15, .14, .004), (-.15, .14, .004)], [(2, 1, 0), (3, 4, 5), (0, 1, 4, 3), (1, 2, 5, 4), (2, 0, 3, 5)], steel)
    T.tube([(0, .10, .01), (0, .20, .05), (0, .25, .13), (0, .30, .15)], .016, steel, 12)
    T.push(Matrix.Translation((0, .29, .148)) @ Vector((0, 1, .10)).to_track_quat('Z', 'Y').to_matrix().to_4x4()); T.lathe([(.026, 0), (.036, .03), (.032, .16), (.042, .28), (.03, .32), (0, .325)], wood, 24, cap=False); T.make()


def stone():
    a = P('white', speckled('#eceae4', (('#b9b6ae', .25), ('#8f8c86', .14), ('#ffffff', .22))), .16, coat=.8); b = P('green', speckled('#0d5743', (('#2f8f73', .24), ('#d9d3bf', .12), ('#06382b', .25))), .14, coat=.9); c = P('sand', speckled('#d9bf97', (('#a8875b', .24), ('#fff3da', .22), ('#6f5637', .10))), .16, coat=.8)
    for m, x, y, h, t, r in ((b, -.18, .34, 1.42, -.10, .10), (a, .10, .16, 1.10, -.10, .04), (c, -.12, -.03, .78, -.10, -.02)):
        M = Mesh('slab'); M.at((x, y, 0), (t, 0, r)); M.box((0, 0, h / 2), (1.12, .10, h), m); bev(M.make(), .012, 4)
    for m, x, y, r in ((a, .52, -.52, .4), (b, .18, -.60, -.25)):
        M = Mesh('chip'); M.at((x, y, .035), (0, 0, r)); M.box((0, 0, 0), (.30, .30, .07), m); bev(M.make(), .010, 3)


def water():
    clear = thin('clear'); cap = P('cap', E, .34, coat=.6); brass = P('brass', G, .24, 1); wat = P('water', '#a9dfe8', .03, trans=.45, ior=1.33, sss=.2)
    g1 = P('gravel', speckled('#9a948a', (('#5e5a55', .35), ('#d8d3c8', .3)), 16), .9, bump=lambda m: m.voro(16)); g2 = P('coarse', speckled('#cf9f5c', (('#8c6330', .3), ('#f1d7a3', .3)), 34), .92, bump=lambda m: m.voro(34)); g3 = P('fine', lambda m: m.mix(m.rng(m.noise(120, 3, .7), .35, .65), '#e6dcc6', '#fffaf0'), .95)
    c = (-.16, .10, 0); r = .46; M = Mesh('column')
    M.cyl(c, r + .07, .13, cap, 72, bevel=.02); M.cyl((c[0], c[1], 1.38), r + .07, .12, cap, 72, bevel=.02); M.cyl((c[0], c[1], 1.50), .10, .10, brass, 32, bevel=.012)
    for z0, z1, m in ((.13, .30, g1), (.30, .52, g2), (.52, .90, g3)): M.lathe([(0, z0), (r - .03, z0), (r - .03, z1), (0, z1)], m, 72, c, cap=False)
    M.make(); Q = Mesh('water'); Q.lathe([(0, .902), (r - .031, .902), (r - .031, 1.24), (0, 1.24)], wat, 72, c, cap=False); Q.make()
    T = Mesh('tube'); T.lathe([(r, .13), (r, 1.38), (r - .026, 1.38), (r - .026, .13), (r, .13)], clear, 72, c, cap=False); T.make()
    for a in (.6, 2.2, 3.9, 5.4): B = Mesh('rod'); B.cyl((c[0] + math.cos(a) * (r + .045), c[1] + math.sin(a) * (r + .045), .10), .013, 1.32, brass, 16); B.make()
    X = Mesh('tap'); X.tube([(c[0] + r + .02, -.02, .07), (c[0] + r + .20, -.08, .07), (c[0] + r + .24, -.10, .035)], .030, brass, 20); X.make()
    g = (.52, -.40, 0); H = Mesh('glass'); H.lathe([(0, 0), (.145, 0), (.155, .015), (.185, .42), (.173, .42), (.146, .04), (0, .035)], clear, 64, g, cap=False); H.make(); I = Mesh('drink'); I.lathe([(0, .037), (.1455, .042), (.168, .33), (0, .33)], wat, 64, g, cap=False); I.make()


def ceramics():
    white = P('glaze', '#f7f6f1', .10, coat=1, sss=.05); em = P('emerald', lambda m: m.mix(m.rng(m.noise(3, 4, .6), .3, .7), '#0b6b4d', '#17926b'), .10, coat=1); ter = P('terra', '#c9744b', .38, coat=.25); sand = P('sand', '#e2cda5', .22, coat=.5); clay = P('body', '#d8c4ab', .85); brass = P('brass', G, .2, 1)
    rng = random.Random(8); z = 0
    for i, m in enumerate((ter, white, em, sand, white, em)):
        M = Mesh('tile'); M.at((rng.uniform(-.02, .02) - .02, .04 + rng.uniform(-.02, .02), z), (0, 0, rng.uniform(-.10, .10) + .12)); M.box((0, 0, .022), (1.20, 1.20, .044), clay); M.box((0, 0, .053), (1.20, 1.20, .020), m); bev(M.make(), .007, 3); z += .066
    B = Mesh('basin'); B.lathe([(0, .02), (.22, 0), (.25, .015), (.37, .12), (.47, .30), (.495, .385), (.485, .405), (.462, .39), (.43, .30), (.33, .14), (.20, .065), (0, .055)], white, 96, (-.02, .0, z), cap=False); B.make()
    T = Mesh('tap'); T.tube([(-.02, .50, z), (-.02, .50, z + .62), (-.02, .47, z + .70), (-.02, .38, z + .745), (-.02, .24, z + .74), (-.02, .16, z + .69), (-.02, .15, z + .64)], .034, brass, 24); T.cyl((-.02, .50, z), .06, .03, brass, 32, bevel=.008); T.cyl((.10, .50, z), .032, .12, brass, 24, bevel=.008); T.make()


def paint():
    tin = P('tin', '#d8dcdd', .22, 1); lab = P('label', '#fbfaf5', .5); em = P('paint', '#0c8a61', .08, coat=1); go = P('paint2', '#e6ad24', .08, coat=1); wood = P('wood', lambda m: m.mix(m.rng(m.noise(5, 5, .6, vec=m.vec(10, 1, 1)), .35, .7), '#b87c40', '#dcaa6a'), .42, coat=.4); br = P('bristle', '#e9d9b6', .9, bump=lambda m: m.noise(20, 2, .6, vec=m.vec(1, 6, 1)))
    c = (-.18, .16, 0); r, h = .50, .98; M = Mesh('tin'); M.lathe([(0, 0), (r - .015, 0), (r, .012), (r, .03), (r - .012, .045), (r - .012, h - .05), (r + .008, h - .03), (r + .008, h), (r - .03, h + .004), (r - .045, h - .02), (r - .045, h - .07), (0, h - .07)], tin, 96, c, cap=False)
    M.lathe([(r - .009, .16), (r - .007, .16), (r - .007, h - .17), (r - .009, h - .17)], lab, 96, c, cap=False); M.make()
    L = Mesh('pool'); L.lathe([(0, h - .045), (r - .046, h - .045)], em, 96, c, cap=False); rng = random.Random(5)
    n = 200; rows = []
    # one coat of paint running over the edge, longer here and there
    def drip(a): return .10 + .10 * math.sin(a * 2 + 1) + .30 * max(0, math.sin(a * 3 + 4.4)) ** 6 + .46 * max(0, math.sin(a * 5 + 1.1)) ** 10 + .16 * max(0, math.sin(a * 9 + 2.2)) ** 6
    A = [-2.75 + 2.35 * i / (n - 1) for i in range(n)]; K = 22; v = []
    for i, a in enumerate(A):
        fade = smooth(0, .12, i / n) * (1 - smooth(.88, 1, i / n)); d = drip(a) * fade
        for k in range(K):
            t = k / (K - 1); s = t * (.10 + d); q = r + .012 + .014 * math.sin(math.pi * min(1, t * 1.02)) ** .5 + .010 * t * (d > .25)
            if s < .06: x = s / .06; v.append((c[0] + math.cos(a) * (r - .046 + (q - r + .046) * x), c[1] + math.sin(a) * (r - .046 + (q - r + .046) * x), h - .04 + .055 * math.sin(math.pi * .5 * min(1, x * 1.3)) * fade))
            else: v.append((c[0] + math.cos(a) * q, c[1] + math.sin(a) * q, h + .012 - (s - .06)))
    L.add(v, [(i * K + k, i * K + k + 1, (i + 1) * K + k + 1, (i + 1) * K + k) for i in range(n - 1) for k in range(K - 1)], em, True); o = L.make(); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .012; s.offset = 1
    H = Mesh('handle'); H.tube([(c[0] + (r + .02) * math.cos(t) * (1 if abs(math.cos(t)) > .01 else 1), c[1] - .10 - .32 * math.sin(t), h - .20 - .30 * math.sin(t) ** 1.0) for t in np.linspace(0, math.pi, 40)], .011, tin, 12); H.make()
    B = Mesh('brush'); B.at((-.02, .06, h + .085), (.02, -.06, .52)); B.box((-.44, 0, 0), (.24, .20, .055), br, taper=(1, 1)); B.box((-.535, 0, 0), (.09, .19, .062), em); B.box((-.24, 0, 0), (.17, .215, .066), P('ferrule', G, .25, 1)); B.lathe([(.05, -.16), (.052, -.08), (.034, .06), (.040, .34), (.030, .46), (0, .47)], wood, 32, (.0, 0, 0), 'x', cap=True); bev(B.make(), .008, 2)
    S = Mesh('small'); q = (.54, -.40, 0); S.lathe([(0, 0), (.235, 0), (.245, .01), (.245, .38), (.25, .40), (.232, .41), (.225, .395), (0, .395)], tin, 72, q, cap=False); S.lathe([(.246, .07), (.248, .07), (.248, .33), (.246, .33)], go, 72, q, cap=False); S.lathe([(0, .397), (.224, .397)], go, 72, q, cap=False); S.make()


def fibre():
    wool = P('wool', lambda m: m.mix(m.rng(m.noise(26, 6, .75), .3, .7), '#e8b64a', '#fbe08d'), 1, sheen=.6, bump=lambda m: m.add(m.noise(48, 6, .8), m.noise(11, 4, .7))); foil = P('foil', '#e4e9ea', .32, 1); yarn = P('yarn', '#f8f8f4', .55, sheen=.4, bump=lambda m: m.math('SINE', m.mul(m.z, 330))); em = P('spool', E, .4, coat=.4)
    M = Mesh('roll'); n = 260; tn = 3.55; r0, r1, w, th = .10, .58, .98, .108; cx, cz = -.20, .60; pin, pout = [], []
    for i in range(n + 1): t = tn * TAU * i / n; r = r0 + (r1 - r0) * i / n; pin.append((math.cos(t) * (r - th / 2), math.sin(t) * (r - th / 2))); pout.append((math.cos(t) * (r + th / 2), math.sin(t) * (r + th / 2)))
    v = []
    for y in (-w / 2, w / 2): v += [(cx + x, y + .12, cz + z) for x, z in pin] + [(cx + x, y + .12, cz + z) for x, z in pout]
    m = n + 1; F = [(i, i + 1, m + i + 1, m + i) for i in range(n)] + [(2 * m + i, 3 * m + i, 3 * m + i + 1, 2 * m + i + 1) for i in range(n)]; M.add(v, F, wool, False); M.add(v, [(m + i, m + i + 1, 3 * m + i + 1, 3 * m + i) for i in range(n)], foil, True); M.add(v, [(i, 2 * m + i, 2 * m + i + 1, i + 1) for i in range(n)], wool, True); o = place(M.make(), (.02, .0, 0), (0, 0, -.38))
    for x, y, s in ((.58, -.28, 1), (.34, -.62, .78)):
        S = Mesh('spool'); S.at((x, y, 0), (0, 0, 0), s); S.lathe([(.07, 0), (.21, 0), (.225, .02), (.225, .44), (.21, .46), (.07, .46)], yarn, 64); S.lathe([(.05, -.0), (.072, 0), (.072, .50), (.05, .50), (.05, 0)], em, 40, cap=False); S.make()


def paper():
    wh = P('paper', lambda m: m.mix(m.rng(m.noise(2.5, 3, .6), .3, .7), '#f6f4ee', '#ffffff'), .82, sss=.08); ed = P('edges', lambda m: m.mix(m.rng(m.noise(1, 2, .7, vec=m.vec(.2, .2, 170)), .4, .6), '#e6e2d8', '#ffffff'), .9); end = P('end', lambda m: m.mix(m.rng(m.math('SINE', m.mul(m.math('SQRT', m.add(m.mul(m.add(m.x, .22), m.add(m.x, .22)), m.mul(m.sub(m.y, .22), m.sub(m.y, .22)))), 420)), -1, 1, 0, .4), '#fdfcf8', '#d9d3c5'), .9); card = P('card', '#b98a55', .9); em = P('band', E, .5)
    c = (-.22, .22, 0); r, h = .52, 1.42; M = Mesh('roll'); M.lathe([(r - .006, 0), (r, .006), (r, h - .006), (r - .006, h)], wh, 120, c, cap=False); M.lathe([(r - .006, h), (.10, h)], end, 120, c, cap=False); M.lathe([(.10, h + .006), (.10, h - .4), (.075, h - .4), (.075, h + .006), (.10, h + .006)], card, 60, c, cap=False)
    M.lathe([(r + .001, .60), (r + .003, .60), (r + .003, .78), (r + .001, .78)], em, 120, c, cap=False)
    M.make()
    S = Mesh('stack'); S.at((.47, -.40, 0), (0, 0, .26)); S.box((0, 0, .15), (.62, .46, .30), ed); S.box((0, 0, .302), (.62, .46, .004), wh); S.box((0, 0, .15), (.10, .464, .306), em); S.make()


def rubber():
    blk = P('tyre', lambda m: m.mix(m.rng(m.noise(18, 5, .7), .35, .7), '#17191b', '#2a2d30'), .62, bump=lambda m: m.noise(70, 4, .7)); al = P('alloy', '#d7dcde', .2, 1); em = P('ring', E, .42); go = P('ring2', G, .42); dark = P('dark', '#0d1012', .8)
    M = Mesh('tyre'); w, R = .40, .78; M.at((-.08, .16, R), (-.03, 0, -.62)); prof = [(R - .27, -w * .40), (R - .24, -w * .47), (R - .12, -w * .54), (R - .04, -w * .48), (R - .012, -w * .40), (R - .004, 0), (R - .012, w * .40), (R - .04, w * .48), (R - .12, w * .54), (R - .24, w * .47), (R - .27, w * .40), (R - .24, w * .30), (R - .10, w * .30), (R - .10, -w * .30), (R - .24, -w * .30), (R - .27, -w * .40)]
    M.lathe(prof, blk, 140, axis='y', cap=False); n = 44
    for k in range(n):
        a = TAU * k / n
        for s in (-1, 1):
            old = M.push(Matrix.Rotation(-a - s * .02, 4, 'Y') @ Matrix.Translation((R - .002, s * w * .235, 0)) @ Matrix.Rotation(s * .38, 4, 'X')); M.box((0, 0, 0), (.030, w * .30, .070), blk); M.M = old
        old = M.push(Matrix.Rotation(-a, 4, 'Y') @ Matrix.Translation((R + .000, 0, 0))); M.box((0, 0, 0), (.026, w * .11, .085), blk); M.M = old
        for s in (-1, 1): old = M.push(Matrix.Rotation(-a, 4, 'Y') @ Matrix.Translation((R - .030, s * w * .475, 0))); M.box((0, 0, 0), (.07, .030, .050), blk); M.M = old
    M.make(); V = Mesh('wheel'); V.M = M.M; V.lathe([(R - .245, -w * .42), (R - .262, -w * .43), (R - .285, -w * .36), (R - .30, 0), (R - .285, w * .36), (R - .245, w * .42)], al, 120, axis='y', cap=False); V.lathe([(0, -w * .16), (R - .30, -w * .02)], dark, 80, axis='y', cap=False)
    for k in range(5):
        a = TAU * k / 5 + .3; d = Vector((math.cos(a), 0, math.sin(a))); t = Vector((-math.sin(a), 0, math.cos(a)))
        for s in (-1, 1): V.beam(d * .07 + t * .035 * s + Vector((0, -w * .33, 0)), d * (R - .285) + t * .085 * s + Vector((0, -w * .36, 0)), .055, al, h=.05)
    V.lathe([(0, -w * .43), (.07, -w * .43), (.10, -w * .37), (.105, -w * .2)], al, 48, axis='y', cap=False); V.lathe([(0, -w * .44), (.045, -w * .44), (.05, -w * .42)], em, 40, axis='y', cap=False); bev(V.make(), .006, 2)
    z = 0
    for r, m, x in ((.27, em, 0), (.245, go, .012), (.225, em, -.008)):
        T = Mesh('ringg'); T.lathe([(r - .055 + .045 * math.cos(q), .045 + .045 * math.sin(q)) for q in np.linspace(0, TAU, 21)], m, 72, (.56 + x, -.46, z), cap=False); T.make(); z += .084


def fruit(M, c, r, red, dark, rng):
    q = Matrix.Translation(c) @ Euler((rng.uniform(-.9, .9), rng.uniform(-.7, .7), rng.random() * 6)).to_matrix().to_4x4(); old = M.push(q)
    M.lathe([(max(1e-4, r * math.sin(math.pi * i / 14) * (1 + .03 * math.sin(i))), -r * .93 * math.cos(math.pi * i / 14)) for i in range(15)], red, 28, cap=False)
    M.lathe([(r * .20, r * .86), (r * .17, r * 1.02), (r * .28, r * 1.24), (r * .22, r * 1.22), (r * .12, r * 1.0)], dark, 6, cap=False, smooth=False); M.M = old


def store():
    wood = P('wood', lambda m: m.mix(m.rng(m.noise(4, 5, .65, vec=m.vec(1, 9, 9)), .33, .7), '#b98148', '#e2b77b'), .72, bump=lambda m: m.noise(5, 5, .7, vec=m.vec(1, 12, 12))); red = P('pom', lambda m: m.mix(m.rng(m.noise(5, 5, .65), .35, .7), '#a31722', '#d8443a'), .28, coat=.5, sss=.05); dk = P('crown', '#8d1f1c', .5); date = P('date', lambda m: m.mix(m.rng(m.noise(7, 4, .6), .3, .7), '#c9741a', '#efb22e'), .22, coat=.7, sss=.1); stem = P('stem', '#a07b3b', .8); em = P('tag', E, .5)
    rng = random.Random(6); M = Mesh('crate'); X, Y, H = 1.36, .84, .50; oy = .22
    for k in range(3):
        z = .085 + k * .165
        for s in (-1, 1): M.box((0, oy + s * Y / 2, z), (X, .034, .135), wood); M.box((s * X / 2, oy, z), (.034, Y - .03, .135), wood)
    for sx in (-1, 1):
        for sy in (-1, 1): M.box((sx * (X / 2 - .05), oy + sy * (Y / 2 - .045), H / 2 + .02), (.075, .06, H + .04), wood)
    M.box((0, oy, .03), (X, Y, .03), wood); M.box((0, oy - Y / 2 - .019, .25), (.36, .006, .20), em); bev(M.make(), .008, 2)
    F = Mesh('fruit')
    for lvl, z, n, m in ((0, .40, 5, 3), (1, .56, 4, 2), (2, .71, 3, 1)):
        for i in range(n):
            for j in range(m): fruit(F, ((i - (n - 1) / 2) * .262 + rng.uniform(-.018, .018), oy + (j - (m - 1) / 2) * .262 + rng.uniform(-.015, .015) - (.02 if lvl else 0), z + rng.uniform(-.015, .015)), .136 + rng.uniform(-.008, .006), red, dk, rng)
    F.make(); D = Mesh('dates')
    for i in range(34):
        q = i / 34; a = i * 2.4; r = .33 * math.sqrt(1 - q); c = (.36 + r * math.cos(a), -.55 + r * .72 * math.sin(a), .045 + .15 * q)
        blob(D, c, .062, date, (1, 1, 1.55), (math.pi / 2 + rng.uniform(-.4, .4), rng.uniform(-.3, .3), rng.random() * 6), 18)
    D.tube([(.10, -.42, .10), (.28, -.50, .20), (.48, -.60, .19), (.68, -.62, .12)], .012, stem, 10); D.make()


def ship():
    def paintm(n, c, d): return P(n, lambda m: m.mix(m.rng(m.noise(5, 6, .7), .45, .8, 0, .55), c, d), .46, coat=.12, bump=lambda m: m.noise(40, 4, .7))
    em, go, wh = paintm('em', '#0f7d5a', '#084d38'), paintm('go', '#dda726', '#a87a15'), paintm('wh', '#e9e8e2', '#b9b5aa'); st = P('steel', '#aeb6b9', .35, .9); mk, wv = P('mark', '#F3F5F0', .5), P('wave', '#E7B93B', .5)
    def box(M, c, L, D, H, m, rot=0, mark=False):
        M.at(c, (0, 0, rot)); f = .05
        for sx in (-1, 1):
            for sy in (-1, 1): M.box((sx * (L / 2 - f / 2), sy * (D / 2 - f / 2), H / 2), (f, f, H), m)
            for z in (f / 2, H - f / 2): M.box((sx * (L / 2 - f / 2), 0, z), (f, D, f), m)
        for sy in (-1, 1):
            for z in (f / 2, H - f / 2): M.box((0, sy * (D / 2 - f / 2), z), (L, f, f), m)
            n = 26; q = (L - 2 * f) / n
            for i in range(n):
                x = -L / 2 + f + (i + .5) * q; o = .012 if i % 2 else .030; M.box((x, sy * (D / 2 - o), H / 2), (q * 1.02, .012, H - 2 * f), m)
        M.box((0, 0, H - .014), (L - f, D - f, .016), m)
        M.box((L / 2 - .02, 0, H / 2), (.02, D - 2 * f, H - 2 * f), m)
        for y in (-.36, -.12, .12, .36): M.box((L / 2 - .004, y * D, H / 2), (.014, .014, H - .06), st)
        M.box((L / 2 - .006, 0, H / 2), (.01, .010, H - 2 * f), st)
        for sx in (-1, 1):
            for sy in (-1, 1):
                for z in (.028, H - .028): M.box((sx * (L / 2 - .028), sy * (D / 2 - .028), z), (.062, .062, .062), st)
    M = Mesh('boxes'); box(M, (-.04, .30, 0), 1.52, .52, .54, wh, .16); box(M, (.04, -.28, 0), 1.44, .50, .54, em, .16); box(M, (-.03, .06, .545), 1.48, .52, .54, go, .22); bev(M.make(), .005, 2)
    # the group's mark on the front container, exactly as on the silos
    K = Mesh('mark'); K.at((.04, -.28, 0), (0, 0, .16)); K.push(Matrix.Translation((0, -.256, .275)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
    for part, mt in (('BODY', mk), ('WAVE', wv)): K.add(*solid(path_loops(logo_paths()[part], 14), .006, 0, .40 / 1000, (500, -500)), mt)
    K.make()


def mill():
    clear = thin('clear', (.95, 1, .97)); oil = P('oil', '#e3a01b', .06, trans=.30, sss=.35, ior=1.47); cork = P('cork', speckled('#c79a62', (('#8a6235', .25),), 40), .9); lab = P('lab', '#fbf8ee', .6); em = P('em', E, .5)
    nut = P('nut', lambda m: m.mix(m.rng(m.noise(9, 5, .7), .3, .7), '#b9854a', '#e3bd83'), .85, bump=lambda m: m.add(m.voro(26), m.noise(30, 4, .7))); ker = P('ker', '#b5573a', .5); bowl = P('bowl', G, .3, 1); rng = random.Random(4)
    def bottle(c, s):
        k = lambda q: [(r * s, z * s) for r, z in q]
        out = [(.0, 0), (.20, 0), (.23, .03), (.23, .70), (.21, .82), (.10, 1.02), (.075, 1.08), (.075, 1.26), (.09, 1.265), (.09, 1.32), (.06, 1.32)]; inn = [(.06, 1.08), (.085, 1.01), (.194, .81), (.213, .69), (.213, .045), (0, .04)]
        B = Mesh('b'); B.lathe(k(out + inn), clear, 72, c, cap=False); B.make(); O = Mesh('o'); O.lathe(k([(0, .043), (.2125, .048), (.2125, .69), (.1935, .809), (.098, .985), (0, .985)]), oil, 72, c, cap=False); O.make()
        C = Mesh('c'); C.lathe(k([(.058, 1.20), (.062, 1.33), (.070, 1.42), (.064, 1.44), (0, 1.445)]), cork, 40, c, cap=False); C.lathe(k([(.2305, .22), (.2325, .22), (.2325, .58), (.2305, .58)]), lab, 72, c, cap=False); C.lathe(k([(.2328, .27), (.2338, .27), (.2338, .31), (.2328, .31)]), em, 72, c, cap=False); C.make()
    bottle((-.34, .24, 0), 1.06); bottle((.20, .36, 0), .80)
    N = Mesh('nuts')
    def pea(c, s, r, open_=False):
        old = N.push(Matrix.Translation(c) @ Euler(r).to_matrix().to_4x4() @ Matrix.Diagonal((s, s, s, 1))); q = []
        for i in range(25): t = i / 24; x = -.115 + .23 * t; q.append((max(1e-4, (.052 + .012 * math.cos((t - .5) * TAU * 1.0 + math.pi) * -1 - .010 * math.exp(-((t - .5) / .14) ** 2)) * math.sqrt(max(0, 1 - ((t - .5) * 2) ** 4))), x))
        N.lathe(q, nut, 22, cap=False); N.M = old
    for i in range(54):
        q = i / 54; a = i * 2.4; r = .50 * math.sqrt(1 - q); pea((.40 + r * math.cos(a), -.46 + r * .74 * math.sin(a), .05 + .24 * q ** .9 + rng.uniform(0, .015)), 1.05, (math.pi / 2 + rng.uniform(-.35, .35), rng.uniform(-.4, .4), rng.random() * 6.28))
    for i in range(7): a = rng.uniform(2.4, 3.9); r = rng.uniform(.55, .78); blob(N, (.40 + r * math.cos(a), -.46 + r * .6 * math.sin(a), .036), .042, ker, (1, 1, 1.3), (1.57, 0, rng.random() * 6))
    N.make()


def leaf():
    jute = P('jute', lambda m: m.mix(m.rng(m.math('SINE', m.mul(m.z, 210)), -1, 1, 0, .55), '#c39a62', '#8f6a3b'), .95, bump=lambda m: m.add(m.math('SINE', m.mul(m.z, 210)), m.math('SINE', m.mul(m.math('ARCTAN2', m.y, m.x), 150)))); brass = P('brass', '#dca42c', .24, 1); seeds = [P('s%d' % i, c, .75) for i, c in enumerate(('#8d6a35', '#a9833f', '#6f5326', '#c09a55'))]; base = P('seedbase', '#7a5a2b', .95, bump=lambda m: m.noise(60, 5, .8)); chil = P('turmeric', lambda m: m.mix(m.rng(m.noise(50, 4, .7), .35, .65), '#d98a12', '#f3b32f'), .95, bump=lambda m: m.noise(70, 4, .8)); red = P('red', lambda m: m.mix(m.rng(m.noise(50, 4, .7), .35, .65), '#a5301a', '#cf4d28'), .95, bump=lambda m: m.noise(70, 4, .8)); rng = random.Random(2); N = Noise(2)
    def sack(c, s):
        v = []; seg = 120; prof = [(.0, 0), (.36, 0), (.44, .05), (.485, .20), (.47, .42), (.43, .60), (.42, .68), (.47, .735), (.525, .715), (.53, .65), (.50, .615), (.475, .63), (.455, .67), (.405, .69), (.385, .60)]
        for r, z in prof:
            for k in range(seg): a = TAU * k / seg; q = r * (1 + (.045 * math.sin(a * 7 + z * 3) + .025 * math.sin(a * 13 + 1)) * (z > .02) * (.6 + z)); v.append((c[0] + math.cos(a) * q * s, c[1] + math.sin(a) * q * s, (z + .012 * math.sin(a * 5) * (z > .5)) * s))
        M = Mesh('sack'); M.add(v, [(j * seg + k, j * seg + (k + 1) % seg, (j + 1) * seg + (k + 1) % seg, (j + 1) * seg + k) for j in range(len(prof) - 1) for k in range(seg)], jute, True); M.make()
    def cumin(c, R, h, n, z0, s=1.0):
        H = Mesh('hill'); H.lathe([(R, 0), (R * .7, h * .5), (R * .35, h * .88), (0, h)], base, 60, (c[0], c[1], z0), cap=False)
        for i in range(n):
            q = math.sqrt(rng.random()); a = rng.random() * TAU; r = R * q; z = z0 + h * (1 - q ** 1.8) + rng.uniform(0, .012)
            blob(H, (c[0] + r * math.cos(a), c[1] + r * math.sin(a), z), .0115 * s, seeds[rng.randrange(4)], (.62, .62, 2.5), (1.35 + rng.uniform(-.5, .5), rng.uniform(-.3, .3), rng.random() * 6.28), 7)
        H.make()
    sack((-.18, .22, 0), 1.18); cumin((-.18, .22), .47, .24, 2600, .70, 1.15)
    def bowl(c, r, fill, mat):
        M = Mesh('bowl'); M.lathe([(0, 0), (r * .42, 0), (r * .46, .02), (r * .80, .10), (r, .22), (r * 1.03, .225), (r * .99, .21), (r * .78, .115), (0, .05)], brass, 80, (*c, 0), cap=False); M.make()
        if mat: K = Mesh('powder'); K.lathe([(r * .93, .185), (r * .6, .26), (r * .28, .335), (0, .36)], mat, 60, (*c, 0), cap=False); K.make()
    bowl((.54, -.30), .30, 1, chil); bowl((-.02, -.60), .25, 1, None); cumin((-.02, -.60), .225, .10, 700, .17, 1.1)


def refractory():
    fb = [P('f%d' % i, (lambda c, i: lambda m: m.mix(m.rng(m.noise(10, 6, .7, seed=i), .35, .7), c, '#b99a6d'))(c, i), .92, bump=lambda m: m.noise(34, 6, .75)) for i, c in enumerate(('#ead6ae', '#dfc79a', '#f1e2c2', '#e4cb9c'))]; rng = random.Random(1); hot = glow('hot', '#ff5a14', 5)
    M = Mesh('arch'); D = .66; r0, r1 = .40, .72; z0 = .36; n = 9; oy = .10
    for s in (-1, 1):
        for k in range(2): M.box((s * (r0 + r1) / 2, oy + rng.uniform(-.01, .01), .09 + k * .182), (r1 - r0, D, .17), fb[rng.randrange(4)], (0, 0, rng.uniform(-.01, .01)))
    for i in range(n):
        a0, a1 = math.pi * i / n + .012, math.pi * (i + 1) / n - .012; m = fb[rng.randrange(4)]; q = [(r0 * math.cos(a0), r0 * math.sin(a0)), (r1 * math.cos(a0), r1 * math.sin(a0)), (r1 * math.cos(a1), r1 * math.sin(a1)), (r0 * math.cos(a1), r0 * math.sin(a1))]; e = rng.uniform(-.012, .012)
        M.add([(x, oy + e + y, z0 + z) for y in (-D / 2, D / 2) for x, z in q], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], m)
    bev(M.make(), .014, 3); B = Mesh('back'); B.box((0, oy + D / 2 - .06, .40), (.86, .04, .80), fb[1]); B.make(); C = Mesh('coal')
    for i in range(24): C.rock((rng.uniform(-.30, .30), oy + rng.uniform(-.12, .2), .05 + rng.uniform(0, .06)), rng.uniform(.05, .09), hot if i % 3 else P('ash', '#4a3b33', .95), i, 2)
    C.make(); S = Mesh('loose')
    for x, y, z, r, k in ((.58, -.56, .085, .35, 0), (.60, -.54, .262, .12, 1), (-.42, -.62, .085, -.3, 2)): S.box((x, y, z), (.44, .24, .165), fb[k], (0, 0, r))
    bev(S.make(), .014, 3); l = bpy.data.lights.new('fire', 'POINT'); l.energy = 34; l.color = (1, .36, .09); l.shadow_soft_size = .2; o = bpy.data.objects.new('fire', l); o.location = (0, oy - .05, .42); bpy.context.collection.objects.link(o)


ALL = dict(glass=glass, foundry=foundry, construction=construction, stone=stone, water=water, ceramics=ceramics, paint=paint, fibre=fibre, paper=paper, rubber=rubber, store=store, ship=ship, mill=mill, leaf=leaf, refractory=refractory)


def shoot(name, out, h, spp):
    t = time.time(); reset(); core(); ALL[name]()
    world_gradient(hexc('#a9cdf0'), hexc('#fff2e2'), hexc('#d8d0c6'), .82)
    sun(-52, 40, 3.6, (1, .90, .76), 5)
    for pos, size, power, col in (((3.6, 2.6, 3.4), 2.6, 150, (.80, .90, 1)), ((-4.5, -4.5, 4.6), 3.2, 120, (1, .96, .90))):
        l = bpy.data.lights.new('soft', 'AREA'); l.energy = power; l.size = size; l.color = col; o = bpy.data.objects.new('soft', l); o.location = pos; o.rotation_euler = (Vector((0, 0, .5)) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
    # a long lens, a little above the object
    look = Vector((0, 0, -.12)); el, d = math.radians(13), 20; cam = camera(look + Vector((0, -math.cos(el) * d, math.sin(el) * d)), look, 50); cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = 2 * math.atan(1.86 / d)
    s = bpy.context.scene; c = s.cycles; c.film_transparent_glass = True; c.max_bounces = c.transmission_bounces = c.transparent_max_bounces = 14; c.sample_clamp_indirect = 6
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'
    render(f'{out}/{name}.png', int(h * .74), h, spp, 'AgX', .04, True); print('DONE', name, round(time.time() - t, 1), 's', flush=True)


if __name__ == '__main__':
    a = sys.argv[sys.argv.index('--') + 1:]; out = a[0]; os.makedirs(out, exist_ok=True); names = list(ALL) if len(a) < 2 or a[1] == 'all' else a[1].split(',')
    for n in names: shoot(n, out, int(a[2]) if len(a) > 2 else 1000, int(a[3]) if len(a) > 3 else 160)
