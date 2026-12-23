"""
GHANSHYAM GROUP world: the props. Machines wear the group's own colours
(Emerald and Gold), so the brand is part of the world and not a label on it.
One unit is about eight metres.
"""
import math
import numpy as np
from mathutils import Vector, Matrix, Euler
from gg import *

_M = {}


def mats():
    """The shared paint box."""
    if _M: return _M
    _M.update(
        emerald=flat('emerald', '#0c7a58', .42), emerald_d=flat('emerald_d', '#075c42', .5),
        gold=flat('gold', '#e0a622', .42), gold_d=flat('gold_d', '#b57f14', .5),
        mark_e=flat('mark_e', '#0c7a58', .42, wear=0), mark_g=flat('mark_g', '#e0a622', .42, wear=0),      # the logo painted on a wall: bake.py lights it like the wall behind it
        white=flat('white', '#eef0ec', .5, wear=.08), cream=flat('cream', '#e6dcc6', .7),
        steel=flat('steel', '#9aa5a8', .45), steel_d=flat('steel_d', '#5c676b', .5), steel_l=flat('steel_l', '#c4cccd', .4),
        dark=flat('dark', '#23282a', .7), rubber=flat('rubber', '#1c1f20', .9), glass=flat('glass', '#20414a', .1, wear=.02),
        concrete=flat('concrete', '#c3beb3', .95, wear=.2), brick=flat('brick', '#b06a45', .95),
        bag=flat('bag', '#f1ede2', .95, wear=.2), wood=flat('wood', '#8a6a47', .9), clay=flat('clay', '#c98d63', .95), thatch=thatch(),
        lamp=flat('lamp', '#ffe2a6', .5, emit=6.0), window=flat('window', '#ffd590', .4, emit=3.0),
        pane=flat('window.pane', '#557985', .15, wear=.03, emit=3.0),        # large glass: blue by day, lit by night
        sand=sand_mat('sand_load', '#f6f1e4'), belt=flat('belt', '#33383a', .9))
    return _M


def thatch():
    m = Mat('thatch', .95)
    n = m.noise(26, 5, .7, vec=m.vec(1, 1, .25)); n2 = m.noise(4, 3)
    m.color(m.mix(m.rng(n2, .3, .7, 0, .5), m.ramp(n, [(.25, '#6d5330'), (.5, '#b18f56'), (.8, '#dcc188')]), '#8a6b3f', 'MULTIPLY'))
    m.bump(n, .8, .03); return m.m


def sand_mat(name, col, grain=60):
    m = Mat(name, .95); n = m.noise(grain, 3, .7); n2 = m.noise(3, 4)
    m.color(m.mix(m.rng(n2, .35, .7, 0, .22), m.mix(.3, col, m.ramp(n, [(.3, '#9b8f7b'), (.7, '#ffffff')]), 'SOFT_LIGHT'), '#d8c29a', 'MULTIPLY'))
    m.bump(n, .35, .01); return m.m


def T(loc, rz=0, s=1.0, rx=0, ry=0): return Matrix.Translation(loc) @ Euler((rx, ry, rz)).to_matrix().to_4x4() @ Matrix.Scale(s, 4)


# ------------------------------------------------------------------- vehicles
def wheel(m, c, r, w, axis='y'):
    k = mats()
    x, y, z = c
    m.lathe([(r * .55, -w / 2), (r * .93, -w / 2), (r, -w * .3), (r, w * .3), (r * .93, w / 2), (r * .55, w / 2)], k['rubber'], 18, c, axis, cap=False)
    m.lathe([(0.0, -w * .30), (r * .30, -w * .38), (r * .56, -w * .42)], k['gold'], 12, c, axis, cap=False)
    m.lathe([(r * .56, w * .42), (r * .30, w * .38), (0.0, w * .30)], k['gold'], 12, c, axis, cap=False)


def truck(m, M, load=True, wheels=True):
    """A dump truck facing +X, standing on z = 0, about 1.05 long."""
    k = mats(); old = m.push(M)
    m.box((0, 0, .125), (.98, .13, .05), k['dark'])
    m.box((.02, 0, .098), (.86, .24, .03), k['steel_d'])
    # cab
    m.box((.385, 0, .275), (.235, .32, .27), k['emerald'], bevel=.022, taper=(.9, .94))
    m.box((.502, 0, .325), (.02, .265, .115), k['glass'], rot=(0, -.075, 0))
    for s in (-1, 1): m.box((.40, s * .156, .33), (.125, .015, .10), k['glass']); m.box((.455, s * .182, .30), (.018, .03, .06), k['dark'])
    m.box((.512, 0, .19), (.03, .30, .075), k['dark'], bevel=.008)
    for s in (-1, 1): m.box((.53, s * .115, .195), (.012, .05, .03), k['lamp'])
    m.box((.386, 0, .425), (.17, .25, .035), k['white'], bevel=.01)
    m.box((.525, 0, .245), (.012, .17, .028), k['gold'])
    m.cyl((.252, -.13, .12), .016, .42, k['steel_l'], 8)
    # body: a tapered open box with ribs, and the load
    def body(x0, x1, y0, y1, z0, z1, mat, t=.014):
        P = [(x0 + .05, -y0, z0), (x1, -y0, z0), (x1, y0, z0), (x0 + .05, y0, z0), (x0 - .03, -y1, z1), (x1 + .01, -y1, z1), (x1 + .01, y1, z1), (x0 - .03, y1, z1)]
        i = [(a + (t if a < 0 else -t), b + (t if b < 0 else -t), c + (t if j < 4 else 0)) for j, (a, b, c) in enumerate(P)]
        F = [(0, 3, 2, 1), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
        m.add(P + i, F + [tuple(8 + q for q in reversed(f)) for f in F] + [(4, 5, 13, 12), (5, 6, 14, 13), (6, 7, 15, 14), (7, 4, 12, 15)], mat)
    body(-.52, .235, .135, .172, .165, .40, k['gold'])
    m.box((.262, 0, .44), (.13, .30, .02), k['gold'], rot=(0, .1, 0))
    for x in np.linspace(-.42, .17, 6):
        for s in (-1, 1): m.beam((x, s * .143, .175), (x, s * .177, .405), .016, k['gold_d'])
    for s in (-1, 1): m.beam((-.54, s * .176, .402), (.245, s * .176, .402), .02, k['gold_d'])
    if load:
        n = 12; V = []; F = []
        for i in range(n + 1):
            for j in range(n + 1):
                x, y = -.50 + .73 * i / n, (-.152 + .304 * j / n)
                e = (1 - abs(2 * i / n - 1) ** 3) * (1 - abs(2 * j / n - 1) ** 2.4)
                V.append((x, y, .345 + .115 * e + .008 * math.sin(i * 2.1) * math.cos(j * 1.7)))
        F = [(i * (n + 1) + j, (i + 1) * (n + 1) + j, (i + 1) * (n + 1) + j + 1, i * (n + 1) + j + 1) for i in range(n) for j in range(n)]
        m.add(V, F, k['sand'], True)
    if wheels:
        for x in (.36, -.20, -.385):
            for s in (-1, 1): wheel(m, (x, s * .14, .085), .085, .062 if x > 0 else .085)
    for s in (-1, 1): m.box((.36, s * .145, .185), (.21, .06, .02), k['dark'], bevel=.006)
    m.M = old
    return m


def excavator_base(m, M):
    k = mats(); old = m.push(M)
    for s in (-1, 1):
        y = s * .165
        n = 26; V = []; L, r = .27, .075
        for i in range(n):
            a = TAU * i / n; cx = L if math.cos(a) > 0 else -L
            V.append((cx + r * math.cos(a), r + r * math.sin(a)))
        P = [(x, y - .05, z) for x, z in V] + [(x, y + .05, z) for x, z in V]
        m.add(P, [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)][::1] + [tuple(range(n))[::-1], tuple(range(n, 2 * n))], k['rubber'])
        for x in np.linspace(-.27, .27, 5): m.lathe([(0, y + s * .052), (.045, y + s * .056), (.05, y + s * .04)], k['steel_d'], 10, (0, 0, 0), 'y') if False else m.cyl((x, y + s * .044, .075), .042, .014 * s, k['steel_d'], 10, 'y')
        for i in range(22):
            t = -.29 + .58 * i / 21
            m.box((t, y, .153), (.014, .112, .012), k['dark'])
    m.box((0, 0, .10), (.30, .24, .07), k['dark']); m.cyl((0, 0, .13), .105, .05, k['steel_d'], 18)
    m.M = old; return m


def excavator_house(m, M):
    """Everything that slews. Faces +X; the boom's pivot is at (.13, 0, .30)."""
    k = mats(); old = m.push(M)
    m.box((-.07, 0, .235), (.46, .32, .10), k['gold'], bevel=.02)
    m.box((-.255, 0, .295), (.13, .33, .17), k['emerald'], bevel=.035)
    m.box((-.12, -.075, .345), (.20, .165, .13), k['gold'], bevel=.018)
    m.box((-.13, -.075, .415), (.13, .11, .012), k['dark'])
    m.box((.075, .095, .37), (.185, .125, .185), k['gold'], bevel=.014, taper=(.88, .94))
    m.box((.168, .095, .385), (.012, .10, .12), k['glass'], rot=(0, -.06, 0))
    m.box((.08, .160, .39), (.13, .010, .10), k['glass']); m.box((.08, .030, .39), (.13, .010, .10), k['glass'])
    m.cyl((-.20, -.05, .40), .016, .10, k['steel_l'], 8)
    m.box((-.07, 0, .180), (.40, .26, .03), k['dark'])
    m.M = old; return m


def plate(m, pts, w, mat):
    """A flat shape in XZ, w thick across Y."""
    n = len(pts); P = [(x, -w / 2, z) for x, z in pts] + [(x, w / 2, z) for x, z in pts]
    m.add(P, [tuple(range(n)), tuple(reversed(range(n, 2 * n)))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)], mat)


def excavator_boom(m, M):
    """The bent boom from its pivot at the origin to (.62, .30)."""
    k = mats(); old = m.push(M)
    plate(m, [(-.03, -.025), (.03, -.035), (.30, .235), (.63, .275), (.645, .315), (.60, .335), (.27, .335), (.22, .30), (-.03, .03)], .062, k['gold'])
    m.beam((.02, .045, -.03), (.25, .045, .20), .022, k['steel_l']); m.beam((.02, -.045, -.03), (.25, -.045, .20), .022, k['steel_l'])
    m.beam((.20, 0, .355), (.52, 0, .375), .028, k['dark']); m.beam((.48, 0, .373), (.62, 0, .37), .016, k['steel_l'])
    m.M = old; return m


def excavator_stick(m, M):
    """The arm: pivot at the origin, hangs down to (.02, -.42)."""
    k = mats(); old = m.push(M)
    plate(m, [(-.05, .085), (.02, .10), (.045, .02), (.045, -.10), (.028, -.43), (-.012, -.43), (-.035, -.06)], .05, k['gold'])
    m.beam((.058, 0, .02), (.055, 0, -.24), .024, k['dark']); m.beam((.055, 0, -.22), (.05, 0, -.36), .014, k['steel_l'])
    m.M = old; return m


def excavator_bucket(m, M, load=True):
    k = mats(); old = m.push(M)
    w = .19; A = [(.0, .02), (.075, .0), (.10, -.07), (.065, -.145), (-.02, -.165), (-.095, -.125)]
    B = [(x * .86 + .0, z * .86 - .004) for x, z in A]
    n = len(A)
    P = [(x, -w / 2, z) for x, z in A] + [(x, w / 2, z) for x, z in A] + [(x, -w / 2 + .012, z) for x, z in B] + [(x, w / 2 - .012, z) for x, z in B]
    F = [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)] + [(2 * n + i + 1, 2 * n + i, 3 * n + i, 3 * n + i + 1) for i in range(n - 1)]
    F += [tuple(reversed(range(n))), tuple(range(n, 2 * n))]
    m.add(P, F, k['dark'])
    for i in range(5): m.box((-.108, -w / 2 + .02 + i * (w - .04) / 4, -.115), (.05, .016, .014), k['steel_l'], rot=(0, .7, 0))
    if load: m.rock((-.01, 0, -.05), .085, k['sand'], 4, 2, .2, squash=(1, 1.0, .75), smooth=True)
    m.M = old; return m


def excavator(m, M, slew=0.0, boom=0.0, stick=0.0, bucket=0.0, load=True):
    """The whole machine in one pose."""
    excavator_base(m, M)
    H = M @ Matrix.Rotation(slew, 4, 'Z'); excavator_house(m, H)
    B = H @ Matrix.Translation((.13, -.02, .30)) @ Matrix.Rotation(-boom, 4, 'Y'); excavator_boom(m, B)
    S = B @ Matrix.Translation((.615, 0, .305)) @ Matrix.Rotation(-stick, 4, 'Y'); excavator_stick(m, S)
    K = S @ Matrix.Translation((.008, 0, -.415)) @ Matrix.Rotation(-bucket, 4, 'Y'); excavator_bucket(m, K, load)


# -------------------------------------------------------------------- branding
_L = {}


def _logo(part, size, depth):
    key = (part, size, depth)
    if key not in _L:
        d = logo_paths()[part]
        if part in ('BODY', 'WAVE'): _L[key] = solid(path_loops(d, 26), depth, 0, size / 1000, (500, -500))
        else: _L[key] = solid(path_loops(d, 12), depth, 0, size / 1108, (553, -510))
    return _L[key]


def mark(m, M, size=.5, depth=.02, body='emerald', wave='gold'):
    """The G with its gold wave, standing in the plane of M (x right, y up, z out)."""
    k = mats(); old = m.push(M)
    V, F = _logo('BODY', size, depth); m.add(V, F, k[body])
    V, F = _logo('WAVE', size, depth); m.add([(x, y, z * 1.35) for x, y, z in V], F, k[wave]); m.M = old


def word(m, M, size=2.0, depth=.02, ink='emerald', wrap=None):
    """GHANSHYAM. wrap bends it round a cylinder of that radius."""
    k = mats(); old = m.push(M); V, F = _logo('WORD', size, depth)
    if wrap: V = [((wrap + z) * math.sin(x / wrap), y, (wrap + z) * math.cos(x / wrap)) for x, y, z in V]
    m.add(V, F, k[ink]); V, F = _logo('PEAKS', size, depth)
    if wrap: V = [((wrap + z) * math.sin(x / wrap), y, (wrap + z) * math.cos(x / wrap)) for x, y, z in V]
    m.add(V, F, k['gold']); m.M = old


FRONT = Matrix.Rotation(math.pi / 2, 4, 'X')     # a wall facing the viewer


# ------------------------------------------------------------------ structures
def conveyor(m, a, b, w=.20, legs=(.25, .6, .9), ground_z=0.0, hood=False, load='sand', truss=True, wheels=False):
    """A belt conveyor from a (tail) to b (head)."""
    k = mats(); a, b = Vector(a), Vector(b); d = b - a; L = d.length; t = d.normalized()
    side = t.cross(Vector((0, 0, 1))).normalized(); up = side.cross(t).normalized()
    if truss: m.truss(a - up * .10, b - up * .10, w * 1.05, .085, max(3, int(L / .28)), .017, k['emerald'])
    # belt: a shallow trough, carrying material
    n = 22; V, F = [], []
    prof = [(-w / 2, .028), (-w * .24, 0), (w * .24, 0), (w / 2, .028)]
    for i in range(n + 1):
        p = a.lerp(b, i / n)
        V += [tuple(p + side * x + up * z) for x, z in prof]
    F = [(i * 4 + j, i * 4 + j + 1, i * 4 + j + 5, i * 4 + j + 4) for i in range(n) for j in range(3)]
    m.add(V, F, k['belt']); m.add([tuple(Vector(v) - up * .012) for v in V], [tuple(reversed(f)) for f in F], k['belt'])
    if load:
        N = Noise(5); V = []; q = 40
        for i in range(q + 1):
            p = a.lerp(b, .03 + .965 * i / q)
            for j in range(5):
                s = j / 4 * 2 - 1
                V.append(tuple(p + side * s * w * .34 + up * (.012 + .032 * (1 - s * s) * (1 + .5 * float(N.n2(i * .8, j * 1.3))))))
        m.add(V, [(i * 5 + j, i * 5 + j + 1, i * 5 + j + 6, i * 5 + j + 5) for i in range(q) for j in range(4)], k[load], True)
    for p in (a, b): m.cyl(tuple(p - side * w * .5 - up * .005), .036, w, k['steel_d'], 12, 'x') if abs(side.x) > .99 else m.beam(p - side * w * .52, p + side * w * .52, .062, k['steel_d'])
    for f in np.linspace(.06, .94, max(4, int(L / .22))):
        p = a.lerp(b, f)
        for s in (-1, 1): m.beam(p + side * s * w * .52 - up * .06, p + side * s * w * .56 + up * .035, .012, k['gold'])
    for f in legs:
        p = a.lerp(b, f) - up * .10; h = p.z - ground_z
        if h < .06: continue
        for s in (-1, 1):
            foot = p + side * s * (w * .5 + h * .14); foot.z = ground_z - .05
            m.beam(p + side * s * w * .5, foot, .024, k['emerald_d'])
        if h > .5:
            for s in (-1, 1):
                q0 = p + side * s * w * .5; q1 = p + side * -s * (w * .5 + h * .14); q1.z = ground_z
                m.beam(q0.lerp(q1, .0), q0.lerp(q1, .96), .012, k['emerald_d'])
        if wheels:
            for s in (-1, 1):
                c = p + side * s * (w * .5 + h * .14); wheel(m, (c.x, c.y, ground_z + .07), .07, .05)
    if hood:
        P = []; q = 8; r = w * .62
        for i in (0, 1):
            p = a.lerp(b, .02 + .95 * i)
            P += [tuple(p + side * r * math.cos(math.pi * j / q) + up * (.02 + r * math.sin(math.pi * j / q))) for j in range(q + 1)]
        m.add(P, [(j, j + 1, q + 2 + j, q + 1 + j) for j in range(q)], k['steel_l'], True)
        m.add(P, [(q + 1 + j, q + 2 + j, j + 1, j) for j in range(q)], k['steel_l'], True)


def ladder(m, base, h, mat, w=.07, rot=0.0):
    x, y, z = base; c, s = math.cos(rot) * w / 2, math.sin(rot) * w / 2
    for q in (-1, 1): m.beam((x + q * c, y + q * s, z), (x + q * c, y + q * s, z + h), .010, mat)
    for i in range(int(h / .05)): m.beam((x - c, y - s, z + .03 + i * .05), (x + c, y + s, z + .03 + i * .05), .007, mat)


def silo(m, c, r, h, mat=None, band=None, legs=True):
    """A silo on legs with a cone below, a ring rail and a cap."""
    k = mats(); mat = mat or k['white']; band = band or k['emerald']
    x, y, z = c; lz = .42 if legs else 0
    if legs:
        for i in range(6):
            a = TAU * i / 6 + .3; p = (x + r * .92 * math.cos(a), y + r * .92 * math.sin(a))
            m.beam((*p, z), (*p, z + lz + .16), .038, k['steel_d'])
            a2 = TAU * (i + 1) / 6 + .3; q = (x + r * .92 * math.cos(a2), y + r * .92 * math.sin(a2))
            m.beam((*p, z + .05), (*q, z + lz), .014, k['steel_d'])
        m.lathe([(.05, z + .14), (.06, z + .17), (r * .99, z + lz + .10)], k['steel'], 28, (x, y, 0))
    prof, ms = [(r, z + lz + .10)], []
    zz, top = z + lz + .10, z + lz + .10 + h
    n = 9
    for i in range(1, n + 1):
        zt = zz + h * i / n
        prof += [(r, zt - .008), (r * 1.012, zt - .006), (r * 1.012, zt), (r, zt + .002)]
        inband = i in (n,)
        ms += [band if inband else mat] * 4
    m.lathe(prof, mat, 40, (x, y, 0), cap=False, mats=ms)
    m.lathe([(r * 1.03, top), (r * 1.03, top + .02), (r * .30, top + .17), (r * .28, top + .21), (0, top + .22)], k['steel_l'], 40, (x, y, 0), cap=False)
    ring = [(x + r * 1.02 * math.cos(TAU * i / 20), y + r * 1.02 * math.sin(TAU * i / 20), top + .02) for i in range(21)]
    m.rail(ring, k['gold'], .10, .007, .14)
    return top


def cyclone(m, c, r, h, mat=None):
    k = mats(); mat = mat or k['steel_l']; x, y, z = c
    m.lathe([(r * .16, z), (r * .2, z + h * .05), (r, z + h * .58), (r, z + h * .86), (r * .96, z + h * .9), (r * .4, z + h * .92), (r * .38, z + h)], mat, 24, (x, y, 0))
    m.box((x + r * .8, y - r * .72, z + h * .76), (r * 1.1, r * .5, h * .17), mat)


def mast(m, c, h=.95, arm=.12, rot=0):
    """A lighting mast."""
    k = mats(); x, y, z = c
    m.cyl((x, y, z), .011, h, k['steel_d'], 8, r2=.007)
    dx, dy = math.cos(rot) * arm, math.sin(rot) * arm
    m.beam((x, y, z + h), (x + dx, y + dy, z + h + .012), .010, k['steel_d'])
    m.box((x + dx, y + dy, z + h + .004), (.07, .035, .014), k['lamp'], rot=(0, 0, rot))


def person(m, c, vest='gold', rot=0.0):
    k = mats(); x, y, z = c
    m.box((x, y, z + .045), (.03, .045, .09), k['dark']); m.box((x, y, z + .122), (.034, .056, .07), k[vest], bevel=.01)
    m.lathe([(0, .160), (.018, .166), (.022, .182), (.016, .20), (0, .206)], k['clay'], 8, (x, y, z)); m.lathe([(.026, .19), (.023, .204), (.010, .215), (0, .217)], k['white'], 8, (x, y, z))


def bags(m, c, nx=2, ny=2, nz=3, s=.10, rot=0.0, mat='bag'):
    """Jumbo bags stacked on the yard."""
    k = mats(); old = m.push(T(c, rot)); rng = np.random.default_rng(int(abs(c[0] * 100) + abs(c[1] * 37)) + 3)
    for i in range(nx):
        for j in range(ny):
            for q in range(nz):
                o = rng.normal(size=3) * .006
                m.box((i * s * 1.08 + o[0], j * s * 1.08 + o[1], s * .46 + q * s * .94), (s, s, s * .94), k[mat], rot=(0, 0, o[2] * 8), bevel=s * .16)
                m.box((i * s * 1.08 + o[0], j * s * 1.08 + o[1] - s * .505, s * .5 + q * s * .94), (s * .42, .003, s * .3), k['emerald'], rot=(0, 0, o[2] * 8))
    m.M = old


def shed(m, c, size, rot=0.0, wall='white', roof='emerald', doors=2, windows=True):
    """A plant building with a pitched roof, ribbed walls and lit windows."""
    k = mats(); L, W, H = size; old = m.push(T(c, rot)); e = .06
    m.box((0, 0, H / 2), (L, W, H), k[wall])
    for i in range(int(L / .07)):
        x = -L / 2 + .035 + i * .07
        for s in (-1, 1): m.box((x, s * (W / 2 + .004), H / 2), (.018, .008, H), k[wall])
    rh = W * .20
    P = [(-L / 2 - e, -W / 2 - e, H - .01), (L / 2 + e, -W / 2 - e, H - .01), (L / 2 + e, 0, H + rh), (-L / 2 - e, 0, H + rh), (L / 2 + e, W / 2 + e, H - .01), (-L / 2 - e, W / 2 + e, H - .01)]
    up = [(x, y, z + .025) for x, y, z in P]
    m.add(P + up, [(3, 2, 1, 0), (5, 4, 2, 3), (6, 7, 8, 9), (9, 8, 10, 11), (0, 1, 7, 6), (4, 5, 11, 10), (1, 2, 8, 7), (2, 4, 10, 8), (3, 0, 6, 9), (5, 3, 9, 11)], k[roof])
    m.add([(-L / 2, -W / 2, H), (-L / 2, W / 2, H), (-L / 2, 0, H + rh * .95), (L / 2, -W / 2, H), (L / 2, W / 2, H), (L / 2, 0, H + rh * .95)], [(0, 2, 1), (3, 4, 5)], k[wall])
    for i in range(int(L / .16)):
        x = -L / 2 + .08 + i * .16
        for s in (-1, 1): m.beam((x, s * (W / 2 + e), H + .018), (x, 0, H + rh + .028), .012, k[roof])
    m.box((0, 0, H + rh + .045), (L * .6, .13, .06), k['steel_l'])
    for i in range(doors):
        x = -L / 2 + L * (i + .5) / doors
        m.box((x, -W / 2 - .008, H * .32), (L / doors * .46, .014, H * .62), k['emerald_d']); m.box((x, -W / 2 - .014, H * .66), (L / doors * .52, .02, .02), k['gold'])
    if windows:
        for i in range(int(L / .2)):
            x = -L / 2 + .1 + i * .2
            m.box((x, -W / 2 - .008, H * .82), (.12, .012, .07), k['window'])
        for s in (-1, 1):
            for j in range(3): m.box((s * (L / 2 + .006), -W / 2 + W * (j + .5) / 3, H * .72), (.012, .12, .08), k['window'])
    m.M = old


# ------------------------------------------------------------------------ farm
def palm_mats():
    if 'frond' in _M: return _M
    f = Mat('frond', .7); n = f.noise(3, 3); q = f.noise(24, 2, seed=2)
    f.color(f.mix(f.rng(n, .3, .7), '#5b8a3c', f.mix(q, '#8fb04e', '#b2c363'))); _M['frond'] = f.m
    t = Mat('trunk', .95); n = t.noise(12, 5, .7, vec=t.vec(1, 1, 3)); t.color(t.ramp(n, [(.25, '#5e4a35'), (.6, '#9a7f5f'), (.9, '#c0a682')])); t.bump(n, .8, .02); _M['trunk'] = t.m
    _M['date'] = flat('date', '#e08a1c', .5, wear=.25); _M['dry'] = flat('dry', '#a78a55', .95)
    l = Mat('leaf', .7); n = l.noise(7, 3); l.color(l.ramp(n, [(.3, '#3f6b2e'), (.55, '#5f8f3c'), (.8, '#93b354')])); _M['leaf'] = l.m
    _M['fruit'] = flat('fruit', '#b3202c', .4, wear=.1); _M['leaf_l'] = flat('leaf_l', '#9dbb58', .8); _M['leaf_d'] = flat('leaf_d', '#3c6a35', .8)
    return _M


def palm(m, tr, c, h=1.25, seed=0, fronds=22, dates=True):
    """A date palm. m takes the leaves (kept apart, they sway), tr the trunk."""
    k = palm_mats(); rng = np.random.default_rng(seed); x, y, z = c
    lean, la = rng.uniform(.02, .12) * h, rng.uniform(0, TAU)
    pts, rad = [], []
    for i in range(15):
        t = i / 14; o = lean * t * t
        pts.append((x + math.cos(la) * o, y + math.sin(la) * o, z - .06 + (h + .06) * t)); rad.append(.046 * (1 - .28 * t) + .010 * (1 if i % 2 else 0) + (.02 * (1 - t) ** 6))
    tr.tube(pts, .04, k['trunk'], 9, radii=rad, smooth=False)
    top = Vector(pts[-1])
    tr.rock(tuple(top), .062, k['trunk'], seed, 1, .1, squash=(1, 1, 1.2))
    for i in range(fronds):
        a = i * 2.39996 + rng.uniform(-.15, .15); el = lerp(1.25, -.35, (i / fronds) ** .85) + rng.uniform(-.1, .1)
        L = rng.uniform(.52, .66) * (h / 1.25) ** .4; droop = rng.uniform(.75, 1.15)
        d = Vector((math.cos(a), math.sin(a), 0)); side = Vector((-d.y, d.x, 0)); n = 9; spine = []
        for j in range(n + 1):
            t = j / n
            spine.append(top + d * L * (math.cos(el) * t + .05 * t) + Vector((0, 0, L * (math.sin(el) * t - droop * .55 * t * t))))
        V, F = [], []
        for j in range(n):          # the rib
            p, q = spine[j], spine[j + 1]; w = .007 * (1 - j / n) + .002; b = len(V)
            V += [tuple(p - side * w), tuple(p + side * w), tuple(q + side * w * .8), tuple(q - side * w * .8)]; F.append((b, b + 1, b + 2, b + 3))
        q = 15
        for j in range(q):          # leaflets, in a shallow V
            t = .10 + .88 * j / (q - 1); f = t * n; i0 = min(int(f), n - 1); p = spine[i0].lerp(spine[i0 + 1], f - i0)
            tan = (spine[i0 + 1] - spine[i0]).normalized(); ll = .185 * math.sin(math.pi * (t * .80 + .16)) ** .8 * (h / 1.25) ** .3
            for s in (-1, 1):
                dr = (side * s * .80 + tan * .62 + Vector((0, 0, .20 - .32 * t))).normalized()
                tip = p + dr * ll + Vector((0, 0, -.18 * ll)); wv = tan * .0150; b = len(V)
                V += [tuple(p), tuple(p + dr * ll * .42 + wv), tuple(tip), tuple(p + dr * ll * .42 - wv)]
                F.append((b, b + 1, b + 2, b + 3) if s > 0 else (b + 3, b + 2, b + 1, b))
        m.add(V, F, k['frond'])
    if dates:
        for i in range(5):
            a = i * TAU / 5 + rng.uniform(0, 1); d = Vector((math.cos(a), math.sin(a), 0)); p = top + Vector((0, 0, .02))
            e = p + d * .15 + Vector((0, 0, -.10)); tr.tube([tuple(p), tuple(p + d * .10 + Vector((0, 0, .02))), tuple(e)], .006, k['dry'], 5)
            for _ in range(16):
                o = Vector(rng.normal(size=3)) * .026; o.z = o.z * 1.7 - .05
                tr.lathe([(0, -.014), (.010, 0), (0, .014)], k['date'], 5, tuple(e + o), cap=False)


def bush(m, c, r, seed=0, fruit=6, mat='leaf', n=70):
    """A round pomegranate bush made of small leaves, with fruit."""
    k = palm_mats(); rng = np.random.default_rng(seed); C = Vector(c); V, F = [], []
    m.rock(tuple(C + Vector((0, 0, r * .95))), r * .80, k['leaf_d'], seed, 2, .22, squash=(1, 1, .92))
    for i in range(n):
        d = Vector(rng.normal(size=3)); d.z = d.z * .8 + .35; d.normalize()
        p = C + Vector((0, 0, r * .95)) + Vector((d.x, d.y, d.z * .92)) * r * rng.uniform(.72, 1.05)
        u = d.cross(Vector(rng.normal(size=3))).normalized(); w = d.cross(u); s = r * rng.uniform(.17, .30); b = len(V)
        V += [tuple(p - u * s * .5), tuple(p + w * s * .28 + d * s * .1), tuple(p + u * s * .5 + d * s * .22), tuple(p - w * s * .28 + d * s * .1)]; F.append((b, b + 1, b + 2, b + 3))
    m.add(V, F, k[mat])
    for i in range(fruit):
        a, e = rng.uniform(0, TAU), rng.uniform(-.1, .7); d = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)))
        p = C + Vector((0, 0, r * .92)) + d * r * .98; q = r * .125
        m.lathe([(0, -q), (q * .8, -q * .6), (q, 0), (q * .75, q * .65), (q * .2, q * .95), (q * .3, q * 1.3)], k['fruit'], 8, tuple(p), cap=False)


def hut(m, c, r=.34, seed=0):
    """A bhunga: the round Kutchi hut, white mud walls under a thatched cone."""
    k = mats(); x, y, z = c
    m.lathe([(r * 1.22, z - .02), (r * 1.22, z + .045), (r * 1.05, z + .05)], k['clay'], 32, (x, y, 0))
    h = r * .88
    m.lathe([(r, z), (r * 1.01, z + h * .10), (r * 1.01, z + h * .16), (r, z + h * .17), (r * .99, z + h * .70), (r * 1.0, z + h * .71), (r * 1.0, z + h * .80), (r * .98, z + h * .81), (r * .97, z + h)],
            k['white'], 36, (x, y, 0), mats=[k['clay'], k['clay'], k['white'], k['white'], k['brick'], k['brick'], k['white'], k['white']])
    m.lathe([(r * 1.36, z + h * .86), (r * 1.38, z + h * .92), (r * .72, z + h + r * .62), (r * .16, z + h + r * 1.12), (r * .05, z + h + r * 1.18), (0, z + h + r * 1.3)], k['thatch'], 36, (x, y, 0), smooth=False)
    m.box((x, y - r * .985, z + h * .36), (r * .42, r * .08, h * .72), k['emerald_d']); m.box((x, y - r * 1.0, z + h * .74), (r * .52, r * .09, h * .05), k['wood'])
    for s in (-1, 1): m.box((x + s * r * .62, y - r * .80, z + h * .50), (r * .2, r * .06, r * .2), k['window'], rot=(0, 0, s * .67))
    # painted pattern round the wall, as Kutchi homes have
    for i in range(26):
        a = TAU * i / 26
        if abs(math.sin(a / 2 + math.pi / 4) ** 2) > .985: continue
        m.box((x + r * 1.002 * math.cos(a), y + r * 1.002 * math.sin(a), z + h * .60), (.012, r * .07, r * .07), k['brick'], rot=(math.pi / 4, 0, a))
