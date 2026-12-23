"""
GHANSHYAM GROUP world: the five slices of the island, one per company.

Each function builds one company's land in its own space (pointing along -Y)
and returns its parts:
  ground   the land itself (one skin, textured)
  props    everything built on it (textured)
  leaves   plants (coloured per vertex, they sway)
  crystals clear stones (lit live in the browser)
  water    ponds (lit live in the browser)
  extra    anything only needed while the light is baked
"""
import math
import numpy as np
from gg import *
from props import *


# =============================================================== 1. SILICA SAND
def quarry_bands(m, band):
    return m.ramp(m.math('FRACT', m.math('DIVIDE', m.add(band, 1.2), .86)),
                  [(0, '#f7f2e6'), (.30, '#fbf8f0'), (.36, '#e2bd86'), (.45, '#cf9550'), (.52, '#efdcb8'), (.72, '#f8f3e8'), (.80, '#d6a868'), (.86, '#f3ead6'), (1, '#f7f2e6')])


def arc(a, r, z=.05):
    """A place on the first slice: a degrees along the rim, r from the centre, facing out."""
    a = math.radians(a); return T((r * math.sin(a), -r * math.cos(a), z), a)


def rotary_dryer(p, M):
    """A rotary dryer: the drum turns on two rings; hot air comes in at the green end."""
    k = mats(); old = p.push(M); zc = .55
    p.box((0, 0, .0), (2.60, .84, .07), k['concrete'], bevel=.01)
    for s in (-1, 1):
        p.box((s * .56, 0, .15), (.26, .52, .26), k['concrete'], bevel=.015, taper=(.88, .9))
        for q in (-1, 1): p.lathe([(0, -.05), (.06, -.05), (.06, .05), (0, .05)], k['steel_d'], 16, (s * .56, q * .15, .315), 'x')
    tilt = p.push(Matrix.Translation((0, 0, zc)) @ Matrix.Rotation(.028, 4, 'Y'))
    bands = [(-.80, .012), (-.56, .045), (-.30, .012), (-.06, .012), (.14, .034), (.34, .012), (.56, .045), (.80, .012)]
    cuts = [-.915] + [q for x, w in bands for q in (x - w - .012, x - w + .004, x + w - .004, x + w + .012)] + [.915]
    p.lathe([(.13, -.96), (.215, -.92)] + [(.215, q) for q in cuts] + [(.215, .92), (.13, .96)], k['white'], 44, (0, 0, 0), 'x')
    for x in (-.80, -.30, -.06, .34, .80): p.lathe([(.215, x - .012), (.223, x - .012), (.223, x + .012), (.215, x + .012)], k['steel_l'], 44, (0, 0, 0), 'x', cap=False, smooth=False)
    for s in (-1, 1): p.lathe([(.215, -.045), (.262, -.045), (.262, .045), (.215, .045)], k['emerald'], 44, (s * .56, 0, 0), 'x', cap=False, smooth=False)
    p.lathe([(.215, -.034), (.252, -.034), (.252, .034), (.215, .034)], k['gold'], 44, (.14, 0, 0), 'x', cap=False, smooth=False)
    for i in range(30):
        a = TAU * i / 30; p.box((.14, math.cos(a) * .260, math.sin(a) * .260), (.062, .024, .024), k['gold'], rot=(a, 0, 0))
    p.M = tilt
    p.box((.14, -.38, .16), (.26, .20, .22), k['emerald_d'], bevel=.02); p.lathe([(0, -.03), (.055, -.03), (.055, .03), (0, .03)], k['gold_d'], 14, (.14, -.27, .30), 'x')
    # where the wet sand goes in
    p.box((-1.04, 0, .42), (.24, .50, .72), k['steel_l'], bevel=.012); p.box((-1.04, 0, .93), (.36, .36, .30), k['gold'], bevel=.015, taper=(1.35, 1.35))
    p.tube([(-1.04, .20, .70), (-1.04, .42, .82), (-1.20, .50, 1.12)], .055, k['steel_l'], 12); cyclone(p, (-1.30, .48, .42), .13, .84, k['white']); p.beam((-1.30, .48, .02), (-1.30, .48, .44), .05, k['emerald_d'])
    p.cyl((-.98, .52, .03), .065, 1.62, k['steel_l'], 16); p.lathe([(.075, 1.55), (.075, 1.62)], k['gold'], 16, (-.98, .52, 0)); p.tube([(-1.24, .50, 1.28), (-1.10, .52, 1.36), (-.98, .52, 1.36)], .045, k['steel_l'], 10)
    # the burner
    p.box((1.05, 0, .44), (.26, .54, .76), k['emerald'], bevel=.012); p.box((1.05, -.274, .56), (.12, .010, .12), k['window'])
    p.lathe([(0, 0), (.09, 0), (.11, .10), (.06, .24), (0, .24)], k['gold_d'], 18, (1.18, 0, .55), 'x'); p.tube([(1.38, 0, .55), (1.46, 0, .50), (1.46, 0, .04)], .022, k['steel_d'], 8)
    p.rail([(-.86, -.40, .03), (-.08, -.40, .03)], k['gold'], .15, .006, .2); p.rail([(.36, -.40, .03), (.88, -.40, .03)], k['gold'], .15, .006, .2)
    p.M = old


def magnet_tower(p, M):
    """Dry sand falls past strong magnets, which hold back the grains that carry iron."""
    k = mats(); old = p.push(M)
    p.box((0, 0, .0), (1.16, .92, .07), k['concrete'], bevel=.01)
    for x in (-.36, .36):
        for y in (-.28, .28): p.beam((x, y, .03), (x, y, 1.30), .038, k['emerald'])
    for z in (.52, .94, 1.30):
        for y in (-.28, .28): p.beam((-.38, y, z), (.38, y, z), .032, k['emerald'])
        for x in (-.36, .36): p.beam((x, -.28, z), (x, .28, z), .032, k['emerald'])
    for z in (.53, .95):
        p.box((0, 0, z), (.82, .66, .014), k['steel']); p.rail([(-.41, -.33, z), (.41, -.33, z), (.41, .33, z)], k['gold'], .12, .006, .18)
    p.box((.02, 0, 1.37), (.36, .36, .28), k['steel_l'], bevel=.012, taper=(1.4, 1.4)); p.box((.02, 0, 1.18), (.14, .20, .16), k['steel_d'])
    for z, c in ((1.10, 'gold'), (.68, 'gold')):
        p.box((0, .10, z), (.56, .24, .24), k['white'], bevel=.012)
        p.lathe([(0, -.25), (.095, -.25), (.095, .25), (0, .25)], k[c], 26, (0, -.10, z - .01), 'x')
        for s in (-1, 1): p.lathe([(.095, -.02), (.108, -.02), (.108, .02), (.095, .02)], k['steel_d'], 26, (s * .24, -.10, z - .01), 'x', cap=False, smooth=False); p.box((s * .29, -.08, z - .01), (.03, .16, .14), k['emerald_d'])
    p.tube([(.12, -.10, .55), (.16, -.22, .36), (.18, -.30, .24)], .05, k['steel_l'], 10); p.tube([(-.14, -.10, .55), (-.20, -.22, .36), (-.24, -.30, .22)], .035, k['steel_d'], 10)
    p.box((.19, -.36, .13), (.34, .24, .20), k['white'], bevel=.01); p.box((.19, -.36, .225), (.28, .18, .02), k['cream']); p.box((-.25, -.36, .11), (.22, .22, .16), k['gold'], bevel=.01); p.box((-.25, -.36, .185), (.17, .17, .02), k['clay'])
    ladder(p, (.44, .10, .03), .92, k['steel_l'], rot=math.pi / 2)
    # the bucket elevator that lifts the dry sand up here
    p.box((-.55, .08, .86), (.17, .24, 1.66), k['steel_l'], bevel=.008); p.box((-.53, .08, 1.74), (.25, .30, .18), k['emerald'], bevel=.02); p.box((-.55, .08, .12), (.24, .32, .22), k['emerald_d'], bevel=.01)
    for z in np.linspace(.35, 1.55, 6): p.box((-.55, .08, z), (.185, .255, .016), k['steel_d'])
    p.tube([(-.42, .08, 1.70), (-.22, .04, 1.62), (.0, 0, 1.52)], .045, k['steel_l'], 10)
    p.M = old


def lab_house(p, M):
    """The lab: a white house with tall windows, and samples waiting on a bench."""
    k = mats(); old = p.push(M)
    p.box((0, 0, .0), (1.34, 1.02, .07), k['concrete'], bevel=.01)
    p.box((0, .08, .28), (1.04, .64, .50), k['white'], bevel=.012); p.box((0, .06, .545), (1.18, .80, .035), k['emerald'], bevel=.006); p.box((0, -.335, .515), (1.18, .012, .05), k['gold'])
    for i in range(4):
        x = -.385 + i * .205; p.box((x, -.242, .315), (.165, .012, .24), k['pane'])
        for q in (-.088, .088): p.box((x + q, -.247, .315), (.012, .016, .26), k['emerald_d'])
    p.box((.405, -.242, .205), (.14, .012, .33), k['emerald_d']); p.box((.405, -.30, .045), (.22, .12, .03), k['concrete'])
    for s in (-1, 1): p.box((s * .523, .08, .32), (.012, .40, .20), k['pane'])
    for x in (-.32, -.12): p.cyl((x, .20, .55), .038, .20, k['steel_l'], 12); p.cyl((x, .20, .75), .055, .03, k['steel_d'], 12)
    p.box((.24, .18, .60), (.30, .22, .10), k['steel_l'], bevel=.01)
    p.box((-.16, -.40, .155), (.56, .12, .018), k['steel_l'])
    for x in (-.40, .08): p.box((x, -.40, .09), (.02, .10, .12), k['steel_d'])
    for i, c in enumerate(('cream', 'white', 'clay', 'cream', 'white')): p.cyl((-.36 + i * .10, -.40, .165), .021, .055, k[c], 10); p.cyl((-.36 + i * .10, -.40, .22), .023, .012, k['emerald'], 10)
    p.M = old


def open_store(p, M, L=1.86, W=1.72, H=.98):
    """The covered store: a roof on posts, so the sand under it stays dry in the monsoon."""
    k = mats(); old = p.push(M); rh, e = .30, .10
    for x in np.linspace(-L / 2, L / 2, 4):
        for s in (-1, 1): p.beam((x, s * W / 2, -.10), (x, s * W / 2, H), .052, k['emerald']); p.beam((x, s * W / 2, H - .24), (x, s * (W / 2 - .26), H + .02), .022, k['emerald_d'])
        p.beam((x, -W / 2, H), (x, W / 2, H), .034, k['emerald']); p.beam((x, 0, H), (x, 0, H + rh), .026, k['emerald'])
        for s in (-1, 1): p.beam((x, s * W / 2, H), (x, 0, H + rh), .034, k['emerald'])
    for s in (-1, 1): p.beam((-L / 2, s * W / 2, H), (L / 2, s * W / 2, H), .040, k['emerald'])
    x0, x1, y0, z0, z1 = L / 2 + e, -L / 2 - e, W / 2 + e, H - .02, H + rh + .03
    for s in (-1, 1):
        n = 16; w = (x0 - x1) / n
        for i in range(n):                                  # one sheet of roofing after another, each with its own corners
            a, b = x1 + i * w + .009, x1 + (i + 1) * w - .009; rows = (.035, .10, .5, .88, .94)
            for f, up in ((.030, 1), (.0, 0)):
                V = [(x, s * y0 * (1 - t), lerp(z0, z1, t) + f) for t in rows for x in (a, b)]; q = [(2 * j, 2 * j + 1, 2 * j + 3, 2 * j + 2) for j in range(len(rows) - 1)]
                p.add(V, q if (s < 0) == bool(up) else [tuple(reversed(c)) for c in q], k['white'] if up else k['steel_l'])
        for i in range(n + 1): x = x1 + i * w; p.beam((x, s * y0, z0 + .030), (x, 0, z1 + .030), .015, k['steel_l'])
    p.box((0, 0, z1 + .035), (L + 2 * e, .16, .03), k['emerald']); p.box((0, -y0 - .012, z0 + .0), (L + 2 * e, .018, .15), k['emerald'])
    p.M = old


def works():
    """The flagship's own page: the same quarry, with the rest of the plant on the front apron."""
    return silica(True)


def silica(works=False):
    N = Noise(11)
    def apron(x, y):
        r = np.hypot(x, y); a = np.degrees(np.arctan2(x, -y)); inner = lerp(8.62, 8.02, smooth(9, 17, a))
        return smooth(inner, inner + .34, r) * smooth(9.96, 9.74, r) * smooth(1.8, 4.2, a) * smooth(35.6, 34.2, a)
    PIT = (1.75, -6.05); CONE = (-2.55, -7.55); HEAP2 = (-.64, -8.74) if works else (-.35, -8.75)
    ROAD = curve_pts([(2.0, -5.9), (1.55, -7.2), (.95, -8.1), (.55, -7.3), (-.05, -6.3), (-.35, -5.2), (-.2, -4.1), (.3, -3.2)], 70)

    def height(x, y):
        r = np.hypot(x, y)
        d = np.hypot((x - PIT[0]) * .92, (y - PIT[1])) + .30 * N.fbm(x * .7, y * .7, oct=3) + .05 * N.n2(x * 3.1, y * 3.1)
        back = smooth(-7.7, -5.4, y + .28 * (x - PIT[0]))                 # the walls stand at the back and the right
        side = smooth(.6, 2.6, x - PIT[0]) * smooth(-9.2, -7.6, y)
        lim = lerp(.02, 1.55, np.maximum(back, side * .85)) * smooth(-2.6, -.4, x + .55 * (y + 5.5)) * lerp(.55, 1, smooth(3.0, 4.1, r)) * lerp(.72, 1, smooth(4.6, 3.0, np.abs(x) / np.maximum(.5, r) * 7.6)) * (1 + .12 * N.n2(x * .9, y * .9))
        raw = np.maximum(0, d - 1.28) * 1.02
        step = .43; t = raw / step; k = np.floor(t); f = t - k
        terr = (k + smooth(.62, .98, f)) * step + .05 * f
        z = -.62 + np.minimum(terr, lim + .62)
        flatland = .06 * N.fbm(x * .5, y * .5, oct=4)
        z = z + flatland * smooth(1.2, 2.4, d)
        # the sand stockpiles, at the angle dry sand rests at
        for (cx, cy), h, sl in ((CONE, 1.72, .70), (HEAP2, .62, .66)):
            q = np.hypot(x - cx, y - cy)
            ang = np.arctan2(y - cy, x - cx)
            run = 1 + .018 * np.sin(ang * 23 + 2 * N.n2(ang * 3, q)) * smooth(.2, 1.3, q)
            c = h - np.sqrt((q * sl * run) ** 2 + .0065) + .02 * N.fbm(x * 4, y * 4, oct=3)
            z = smax(z, c, .055)
        # the haul road is graded into the ground
        rd, along = seg_dist(x, y, ROAD)
        zr = np.interp(along, [0, .22, .36, .55, 1], [-.60, -.52, -.12, .02, .04])
        z = lerp(z, zr, smooth(.44, .27, rd))
        # the plant's level yard
        yard = smooth(1.55, 1.15, np.maximum(np.abs(x + 1.75), np.abs(y + 4.55) * 1.0))
        z = lerp(z, .05, yard)
        if works: z = lerp(z, .05, apron(x, y))
        z = z + .012 * N.n2(x * 6, y * 6)
        return lerp(z, z * .55, smooth(R1 - .22, R1, r))

    def masks(x, y, z):
        rd, along = seg_dist(x, y, ROAD)
        q = np.hypot(x - CONE[0], y - CONE[1]); q2 = np.hypot(x - HEAP2[0], y - HEAP2[1])
        ruts = np.exp(-((rd - .115) / .035) ** 2)
        return dict(road=smooth(.42, .25, rd), ruts=ruts,
                    pile=np.maximum(smooth(2.50, 2.25, q), smooth(1.02, .9, q2)),
                    yard=np.maximum(smooth(1.6, 1.2, np.maximum(np.abs(x + 1.75), np.abs(y + 4.55))), apron(x, y) * .85 if works else 0))

    # the ground: white sand in ochre country
    m = Mat('silica_ground', .95)
    steep = m.rng(m.nz, .55, .86)                                           # 0 on the quarry walls, 1 on the flat
    n1, n2, n3 = m.noise(.9, 6, .6), m.noise(5, 6, .65, seed=2), m.noise(44, 3, .7, seed=5)
    flat_c = m.mix(m.rng(n1, .36, .66), '#f3eddf', '#e0cda8')
    flat_c = m.mix(m.rng(n2, .55, .75, 0, .5), flat_c, '#c9a673')
    band = m.add(m.z, m.mul(m.sub(m.noise(1.5, 4), .5), .16))
    lay = quarry_bands(m, band)
    streak = m.noise(7, 5, .7, vec=m.vec(1, 1, .16), seed=3)
    wall_c = m.mix(m.rng(streak, .5, .75, 0, .42), lay, '#a5764a', 'MULTIPLY')
    c = m.mix(steep, wall_c, flat_c)
    c = m.mix(m.attr('road'), c, m.mix(m.rng(n2, .3, .7), '#dcc7a0', '#cdb387'))
    c = m.mix(m.mul(m.attr('ruts'), .55), c, '#a98d63')
    c = m.mix(m.mul(m.attr('yard'), .8), c, '#d5cab4')
    c = m.mix(m.attr('pile'), c, m.mix(m.rng(n2, .4, .75, 0, .35), '#fbf9f3', '#efe7d6'))
    c = m.mix(.30, c, m.ramp(n3, [(.3, '#7d725f'), (.7, '#ffffff')]), 'SOFT_LIGHT')
    m.color(c)
    m.bump(m.add(m.mul(n2, .8), m.add(m.mul(streak, m.mul(m.sub(1, steep), 1.1)), m.mul(n3, .22))), .55, .035)

    g = ground('silica_ground', height, m.m, strata_material('strata_a', 1.0, '#e6d6b4', lambda q: quarry_bands(q, q.add(q.z, q.mul(q.sub(q.noise(1.5, 4), .5), .16)))), masks, seed=3)
    H = lambda x, y: float(height(np.array([x]), np.array([y]))[0])

    k = mats(); p = Mesh('silica_props')
    # the wash plant: a frame with screens, cyclones and a feed hopper
    p.growing(.35, 1.7)
    ox, oy = -1.75, -4.55
    p.box((ox, oy, .06), (1.7, 1.35, .06), k['concrete'])
    for ix in (-.52, 0, .52):
        for iy in (-.36, .36): p.beam((ox + ix, oy + iy, .06), (ox + ix, oy + iy, 1.28), .045, k['emerald'])
    for z in (.50, .92, 1.28):
        for iy in (-.36, .36): p.beam((ox - .56, oy + iy, z), (ox + .56, oy + iy, z), .036, k['emerald'])
        for ix in (-.52, 0, .52): p.beam((ox + ix, oy - .36, z), (ox + ix, oy + .36, z), .036, k['emerald'])
    for ix in (-.52, 0):
        p.beam((ox + ix, oy - .36, .06), (ox + ix + .52, oy - .36, .50), .018, k['emerald_d'])
    for z in (.52, .94):
        p.box((ox, oy, z), (1.16, .86, .018), k['steel'])
        p.rail([(ox - .58, oy - .43, z), (ox + .58, oy - .43, z), (ox + .58, oy + .43, z), (ox - .58, oy + .43, z), (ox - .58, oy - .43, z)], k['gold'], .12, .006, .19)
    p.box((ox - .1, oy, 1.10), (.80, .50, .12), k['gold'], rot=(0, .16, 0), bevel=.02)
    p.box((ox - .1, oy, .70), (.74, .46, .11), k['gold'], rot=(0, -.16, 0), bevel=.02)
    for i in range(4): cyclone(p, (ox - .42 + i * .28, oy - .16, 1.30), .085, .42, k['steel_l'])
    p.tube([(ox - .55, oy - .16, 1.66), (ox + .56, oy - .16, 1.66)], .035, k['emerald'], 10)
    for i in range(4): p.tube([(ox - .42 + i * .28, oy - .16, 1.70), (ox - .42 + i * .28, oy - .05, 1.76), (ox - .42 + i * .28, oy + .20, 1.60), (ox - .42 + i * .28, oy + .24, 1.18)], .016, k['steel_d'], 7)
    p.box((ox + .82, oy + .02, .52), (.32, .40, .50), k['steel_l'], bevel=.02, taper=(1.35, 1.35)); p.box((ox + .82, oy + .02, .14), (.24, .3, .2), k['emerald_d'])
    ladder(p, (ox - .66, oy - .15, .08), .88, k['steel_l'], rot=math.pi / 2)
    p.tube([(ox + .82, oy - .10, .12), (ox + 1.25, oy - .5, .12), (ox + 1.35, oy - .75, .10)], .03, k['steel_d'], 8)
    # the water tank
    p.growing(.42, .9)
    p.lathe([(.42, .05), (.42, .50), (.44, .51), (.44, .53), (.40, .53), (.40, .46), (0, .46)], k['white'], 36, (-2.95, -4.35, 0), cap=False, mats=[k['white'], k['emerald'], k['emerald'], k['emerald'], k['steel_d'], k['glass']])
    # the stacker: a long belt that builds the pile
    p.growing(.55, 2.6)
    conveyor(p, (ox - .20, oy - .62, .42), (CONE[0] + .03, CONE[1] + .10, 2.20), .19, legs=(.10, .42, .66), ground_z=.02, wheels=False)
    p.box((CONE[0] + .03, CONE[1] + .02, 2.20), (.24, .16, .17), k['emerald'], bevel=.02)
    # a second belt feeding the plant from the pit
    p.growing(.5, 1.2)
    conveyor(p, (.62, -5.35, .20), (ox + .84, oy - .06, .98), .17, legs=(.3, .72), ground_z=.02)
    p.box((.72, -5.38, .20), (.42, .36, .30), k['gold'], bevel=.02, taper=(1.3, 1.3))
    # lights, a hut, people, and stock ready to go
    p.growing(.7, 1.0)
    for q in ((-.75, -3.75, .05, 2.4), (-2.9, -5.45, .03, 1.2), (.35, -8.35, .04, 2.0)): mast(p, q[:3], .95, .12, q[3])
    p.box((.75, -3.65, .17), (.46, .26, .25), k['white'], bevel=.012); p.box((.75, -3.65, .305), (.52, .32, .02), k['emerald']); p.box((.75, -3.785, .19), (.12, .012, .1), k['window']); p.box((.62, -3.785, .14), (.07, .012, .17), k['emerald_d'])
    bags(p, (-.95, -5.55, .05), 4, 2, 2, .115, .12)
    for (x, y), v, r in (((-.62, -5.9), 'gold', .4), ((2.55, -6.55), 'gold', 1.2), ((.25, -7.62), 'emerald', 2.2), ((-1.2, -3.72), 'gold', 0)): person(p, (x, y, H(x, y)), v, r)
    # blocks and boulders fallen at the foot of the walls
    p.growing(.3, .4)
    rng = np.random.default_rng(4)
    for i in range(46):
        a = rng.uniform(-.4, 3.5); d = rng.uniform(1.45, 1.9); x, y = PIT[0] + math.cos(a) * d, PIT[1] + math.sin(a) * d
        s = rng.uniform(.02, .085); p.rock((x, y, H(x, y) + s * .3), s, k['cream'] if rng.random() < .7 else k['clay'], i, 1, .3)
    more = []
    if works:
        p.growing(.5, 1.6); rotary_dryer(p, arc(19.6, 8.98)); magnet_tower(p, arc(30.6, 8.80)); lab_house(p, arc(6.7, 9.27)); open_store(p, arc(-4.2, 8.76, .02))
        a0, b0 = arc(19.6, 8.98) @ Vector((1.02, .16, .12)), arc(30.6, 8.80) @ Vector((-.62, .08, .20)); conveyor(p, tuple(a0), tuple(b0), .13, legs=(.5,), ground_z=.05)
        p.growing(.72, 1.0)
        for a, r, t in ((11.6, 8.78, -1.2), (25.6, 8.42, -1.4), (34.4, 9.1, 2.6), (2.4, 9.72, .4)):
            q = arc(a, r).translation; mast(p, (q.x, q.y, .05), 1.02, .12, t); more.append((q.x + math.cos(t) * .12, q.y + math.sin(t) * .12, .99, 4.0))
        more += [(-.64, -8.74, .92, 2.4), tuple(arc(19.6, 8.98) @ Vector((0, -.6, .9))) + (1.6,), tuple(arc(30.6, 8.80) @ Vector((0, -.1, .92))) + (1.6,), tuple(arc(6.7, 9.27) @ Vector((0, -.55, .5))) + (1.2,)]
        for a, r, v, t in ((9.4, 9.72, 'gold', .4), (16.4, 9.60, 'emerald', 1.0), (27.4, 9.50, 'gold', 2.0), (4.4, 9.80, 'gold', .2)): q = arc(a, r).translation; person(p, (q.x, q.y, .05), v, t)
        q = arc(12.9, 9.70).translation; bags(p, (q.x, q.y, .05), 4, 1, 2, .12, math.radians(12.9)); q = arc(23.4, 9.72).translation; bags(p, (q.x, q.y, .05), 3, 1, 2, .12, math.radians(23.4))
        # bags waiting for a truck, and the weighbridge on the way out
        bags(p, (-1.42, -5.62, .05), 3, 2, 2, .115, .06)
        p.box((-.31, -5.02, H(-.31, -5.02) + .02), (.50, 1.02, .05), k['steel_d'], rot=(0, 0, -.12), bevel=.008)
        for s in (-1, 1): p.box((-.31 + s * .235, -5.02 + s * .03, H(-.31, -5.02) + .055), (.022, 1.02, .03), k['gold'], rot=(0, 0, -.12))
    # the trucks and the digger are live: the browser drives them along info.road
    ground_pile_marker = dict(stream=(CONE[0] + .03, CONE[1] - .06, 2.10), peak=(CONE[0], CONE[1], 1.70), dig=(2.45, -5.75, H(2.45, -5.75)), load=(1.62, -6.55, H(1.62, -6.55)), road=[(float(a[0]), float(a[1]), H(a[0], a[1])) for a in ROAD])
    lamps = [(x + math.cos(a_) * .12, y + math.sin(a_) * .12, z + .92, 4.0) for x, y, z, a_ in ((-.75, -3.75, .05, 2.4), (-2.9, -5.45, .03, 1.2), (.35, -8.35, .04, 2.0))] + [(ox, oy, .85, 2.5), (ox, oy - .2, 1.22, 2.0), (.75, -3.95, .3, 1.2)] + more
    return dict(ground=g, props=p.make(), lamps=lamps, info=ground_pile_marker, height=height)


# ==================================================================== 2. KAOLIN
def kaolin():
    N = Noise(23)
    LAKE = (1.85, -7.45); TANK = (-2.35, -4.75)
    ROAD = curve_pts([(-.70, -2.95), (-.93, -3.7), (-.95, -4.7), (-.84, -5.7), (-.70, -6.7), (-.72, -7.6), (-.55, -8.6), (-.15, -9.35)], 60)
    PONDS = [((-3.15, -8.05), (.86, .56), .32, -.10), ((-1.95, -7.25), (.60, .52), .32, -.22), ((-1.62, -8.52), (.55, .40), .10, -.34)]   # centre, half size, turn, water level

    def rect(x, y, c, h, a):
        u = (x - c[0]) * math.cos(a) + (y - c[1]) * math.sin(a); v = -(x - c[0]) * math.sin(a) + (y - c[1]) * math.cos(a)
        qx, qy = np.abs(u) - h[0] + .16, np.abs(v) - h[1] + .16
        return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - .16

    def lake(x, y):
        a = np.arctan2(y - LAKE[1], x - LAKE[0])
        return np.hypot((x - LAKE[0]) / 2.05, (y - LAKE[1]) / 1.18) - 1 + .10 * np.sin(a * 3 + 1) + .16 * N.fbm(x * .9, y * .9, oct=3)

    def height(x, y):
        r = np.hypot(x, y)
        # cut blocks of white clay: straight faces, broken edges
        a = math.radians(16); cx, cy = 2.35, -4.55
        u = (x - cx) * math.cos(a) + (y - cy) * math.sin(a); v = -(x - cx) * math.sin(a) + (y - cy) * math.cos(a)
        cu, cv = np.floor(u / .78 + .3), np.floor(v / .74 + .1)
        cell = N.n2(cu * 3.7 + .5, cv * 5.1 + .5)
        s = np.maximum(np.abs(u) / 3.1, np.maximum(-v / 1.75, v / 2.6)) + .06 * N.fbm(x * 1.3, y * 1.3, oct=3) + cell * .20
        raw = np.maximum(0, 1.06 - s) * 3.1
        step = .47; t = raw / step; k = np.floor(t); f = t - k
        z = (k + smooth(.80, .985, f)) * step
        z = np.minimum(z, 1.72 + cell * .35)
        flute = N.ridge(x * 3.6, y * 3.6, oct=3)
        z = z - smooth(.5, .9, f) * (1 - smooth(.95, 1, f)) * .07 * (flute + .3)
        z = z * smooth(-3.0, -.6, x + .35 * (y + 5.5)) * lerp(.7, 1, smooth(3.0, 4.0, r)) * lerp(.62, 1, smooth(4.7, 3.7, np.abs(x) / np.maximum(.5, r) * 7.6))
        z = z + .05 * N.fbm(x * .6, y * .6, oct=4)
        l = lake(x, y)
        z = lerp(z, -.86, smooth(.10, -.42, l)); z = np.where(l < .34, np.minimum(z, lerp(-.40, .06, smooth(-.02, .34, l))), z)
        for c, h, an, lv in PONDS:
            d = rect(x, y, c, h, an)
            berm = .11 * np.exp(-((d - .09) / .075) ** 2)
            z = lerp(z, .02 + berm, smooth(.36, .15, d)); z = lerp(z, lv - .22, smooth(.02, -.12, d))
        q = np.hypot(x - TANK[0], y - TANK[1]); z = lerp(z, .03, smooth(1.55, 1.15, q))
        z = lerp(z, .03, smooth(1.0, .82, np.maximum(np.abs(x - .35) / 1.42, np.abs(y + 3.95) / .98)))
        rd, _ = seg_dist(x, y, ROAD); z = lerp(z, .03, smooth(.46, .30, rd))
        z = z + .010 * N.n2(x * 7, y * 7)
        return lerp(z, z * .6, smooth(R1 - .2, R1, r))

    def masks(x, y, z):
        wet = smooth(.22, -.05, lake(x, y))
        for c, h, an, lv in PONDS: wet = np.maximum(wet, smooth(.12, -.02, rect(x, y, c, h, an)))
        rd, _ = seg_dist(x, y, ROAD)
        return dict(wet=wet, road=smooth(.36, .22, rd), ruts=np.exp(-((rd - .11) / .035) ** 2))

    def clay(m):
        n1, n2 = m.noise(1.1, 6, .6), m.noise(6, 6, .7, seed=2)
        c = m.mix(m.rng(n1, .35, .68), '#fbf8f1', '#eee3cf')
        lam = m.noise(1, 3, .7, vec=m.vec(.5, .5, 16), seed=4)
        c = m.mix(m.rng(lam, .54, .70, 0, .42), c, '#d9b98d', 'MULTIPLY')
        return m.mix(m.rng(n2, .56, .80, 0, .30), c, '#cbb08a', 'MULTIPLY')

    m = Mat('kaolin_ground', .9)
    steep = m.rng(m.nz, .5, .88)
    n2, n3 = m.noise(5, 6, .65, seed=2), m.noise(50, 3, .7, seed=5)
    streak = m.noise(9, 5, .72, vec=m.vec(1, 1, .12), seed=3)
    c = clay(m)
    c = m.mix(m.mul(m.sub(1, steep), m.rng(streak, .48, .74, 0, .62)), c, '#b99a70', 'MULTIPLY')
    c = m.mix(m.mul(m.sub(1, steep), m.rng(streak, .46, .3, 0, .5)), c, '#ffffff')
    c = m.mix(m.mul(m.attr('road'), .8), c, '#dccdb0'); c = m.mix(m.mul(m.attr('ruts'), .45), c, '#b39f7c')
    # under water the clay turns to milk and turquoise with depth
    deep = m.ramp(m.rng(m.z, -.80, -.02), [(0, '#3fa9a6'), (.35, '#79cdc4'), (.62, '#c4ebe2'), (.82, '#f2f6ee'), (1, '#e9dcc2')])
    c = m.mix(m.attr('wet'), c, deep)
    c = m.mix(.24, c, m.ramp(n3, [(.3, '#8b8272'), (.7, '#ffffff')]), 'SOFT_LIGHT')
    m.color(c); m.bump(m.add(m.mul(n2, .7), m.add(m.mul(streak, m.mul(m.sub(1, steep), 1.3)), m.mul(n3, .2))), .55, .035)
    g = ground('kaolin_ground', height, m.m, strata_material('strata_b', 2.0, '#f1e6d0', clay), masks, seed=5)
    H = lambda x, y: float(height(np.array([x]), np.array([y]))[0])

    k = mats(); p = Mesh('kaolin_props')
    # the thickener: a round tank with a walkway (the rake turns live)
    p.growing(.35, .8); tx, ty = TANK; R = 1.0
    p.lathe([(R + .05, .02), (R + .05, .30), (R + .09, .31), (R + .09, .36), (R - .02, .36), (R - .02, .26), (R - .16, .25), (R - .16, .10), (0, .05)], k['concrete'], 56, (tx, ty, 0), cap=False,
            mats=[k['concrete'], k['emerald'], k['emerald'], k['emerald'], k['concrete'], k['concrete'], k['concrete'], k['concrete']])
    ring = [(tx + (R + .06) * math.cos(TAU * i / 34), ty + (R + .06) * math.sin(TAU * i / 34), .36) for i in range(35)]
    p.rail(ring, k['gold'], .13, .006, .2)
    p.cyl((tx, ty, .04), .10, .50, k['concrete'], 18)
    ladder(p, (tx + .1, ty - R - .11, .02), .34, k['steel_l'])
    # the refinery: filter house, two small silos, a belt of white cake
    p.growing(.5, 1.4)
    shed(p, (.16, -3.95, .03), (1.50, .80, .62), math.radians(-4), 'white', 'emerald', 3)
    for i, q in enumerate(((1.32, -3.62), (1.32, -4.22))): silo(p, (*q, .03), .25, .62)
    p.tube([(1.32, -3.62, 1.40), (1.32, -3.62, 1.52), (1.32, -4.22, 1.52), (1.32, -4.22, 1.40)], .026, k['emerald'], 9)
    # pipes: lake to tank, tank to refinery
    p.growing(.55, .5)
    pump = (.75, -7.05, -.30)
    pipe = curve_pts([(pump[0], pump[1], -.20), (.18, -6.62, .10), (-.22, -6.22, .52), (-.85, -5.78, .60), (-1.45, -5.42, .60), (tx + .62, ty - .72, .52), (tx + .42, ty - .50, .44)], 40)
    p.tube(pipe, .036, k['emerald'], 10)
    for i in (12, 24): q = pipe[i]; p.beam((q[0], q[1], .02), (q[0], q[1], q[2] - .03), .035, k['steel_d']); p.box((q[0], q[1], .05), (.13, .13, .08), k['concrete'])
    p.tube([(tx + R + .03, ty + .25, .30), (tx + R + .06, ty + .25, .62), (tx + R + .14, ty + .27, .68), (-.62, -4.28, .68), (-.56, -4.27, .62), (-.55, -4.26, .40)], .03, k['steel_l'], 9)
    # the pump raft on the lake
    p.growing(.6, .5)
    for s in (-1, 1): p.tube([(pump[0] - .24, pump[1] + s * .13, -.36), (pump[0] + .24, pump[1] + s * .13, -.36)], .055, k['gold'], 12)
    p.box((pump[0], pump[1], -.29), (.42, .34, .025), k['steel']); p.box((pump[0] + .06, pump[1], -.20), (.18, .15, .16), k['emerald'], bevel=.02); p.cyl((pump[0] - .12, pump[1], -.28), .055, .14, k['gold'], 14)
    p.rail([(pump[0] - .2, pump[1] - .16, -.28), (pump[0] + .2, pump[1] - .16, -.28)], k['gold'], .10, .006, .12)
    # sluices between the ponds
    p.growing(.5, .3)
    for a, b in (((-2.52, -7.52, .06), (-2.24, -7.42, -.10)), ((-1.62, -7.72, -.02), (-1.50, -8.10, -.22))): p.tube([a, b], .05, k['steel_l'], 10); p.box((a[0], a[1], a[2] + .02), (.16, .16, .14), k['concrete'])
    # white cake drying in rows, bags, lights and people
    for i in range(5):
        x, y = -3.62 + i * .30, -6.28 + i * .13
        p.rock((x, y, H(x, y) + .02), .15, k['white'], 40 + i, 2, .12, squash=(1.3, .75, .62), smooth=True)
    bags(p, (.30, -4.80, .03), 5, 2, 2, .11, -.08)
    p.growing(.7, 1.0)
    for q in ((-.42, -4.95, .03, 2.4), (-3.95, -7.35, .06, .2), (-1.30, -9.20, .04, .6)): mast(p, q[:3], .92, .12, q[3])
    for (x, y), v, r in (((-.40, -5.45), 'gold', .4), ((-2.6, -6.35), 'gold', 1.2), ((.12, -4.85), 'emerald', 2.2)): person(p, (x, y, H(x, y)), v, r)
    # clay blocks fallen from the faces
    p.growing(.3, .5); rng = np.random.default_rng(8)
    blocks = [(.42, -5.85, .12), (.82, -5.72, .17), (1.25, -5.98, .10), (3.55, -7.4, .15), (3.95, -7.15, .10), (3.25, -8.45, .13), (2.6, -8.95, .09), (4.2, -7.8, .17), (.75, -9.25, .10), (1.9, -9.25, .12), (-3.9, -6.55, .08)]
    for i, (x, y, q) in enumerate(blocks): p.rock((x, y, H(x, y) + q * .42), q, k['white'], 60 + i, 2, .24, squash=(1.1, .9, .85))
    for i in range(40):
        x, y = rng.uniform(-.2, 4.6), rng.uniform(-9.3, -5.9); s_ = rng.uniform(.015, .05)
        if lake(np.array([x]), np.array([y]))[0] < .12 or abs(x) > .66 * abs(y): continue
        p.rock((x, y, H(x, y) + s_ * .3), s_, k['white'], 90 + i, 1, .25)

    # water: flat sheets, hidden by the banks where the ground is higher
    w = Mesh('kaolin_water'); km = mats()['glass']
    def sheet(c, hx, hy, a, z, kind):
        old = w.push(T((c[0], c[1], z), a)); w.growing(z, kind)
        w.add([(-hx, -hy, 0), (hx, -hy, 0), (hx, hy, 0), (-hx, hy, 0)], [(0, 1, 2, 3)], km); w.M = old
    sheet(LAKE, 2.65, 1.62, 0, -.42, 0)
    for c, h, an, lv in PONDS: sheet(c, h[0] + .04, h[1] + .04, an, lv, 1)
    w.growing(.30, 2); w.lathe([(R - .03, .30), (0, .30)], km, 48, (tx, ty, 0), cap=False)
    info = dict(rake=(tx, ty, .36), rake_r=R, falls=[(-2.24, -7.42, -.10), (-1.50, -8.10, -.22)], road=[(float(a[0]), float(a[1]), H(a[0], a[1])) for a in ROAD])
    lamps = [(x + math.cos(a_) * .12, y + math.sin(a_) * .12, z + .90, 4.0) for x, y, z, a_ in ((-.42, -4.95, .03, 2.4), (-3.95, -7.35, .06, .2), (-1.30, -9.20, .04, .6))] + [(.16, -4.55, .35, 2.2), (tx, ty, .75, 2.0)]
    return dict(ground=g, props=p.make(), water=w.make(), lamps=lamps, info=info, height=height)


# ================================================================== 3. MINERALS
TIPS = []          # the points of the larger crystals: the browser lets light flash there


def crystal(m, base, axis, r, L, mat, seed=0, tint=0.0, sides=6):
    """A quartz point: six uneven sides, a six-faced tip off the centre, a broken foot."""
    rng = np.random.default_rng(seed); ax = Vector(axis).normalized()
    a = ax.cross(Vector((0, 0, 1))); a = a.normalized() if a.length > 1e-3 else Vector((1, 0, 0)); b = ax.cross(a); B = Vector(base)
    ph = rng.uniform(0, TAU); ang = [ph + TAU * i / sides + rng.uniform(-.13, .13) for i in range(sides)]; rad = [r * rng.uniform(.86, 1.08) for _ in range(sides)]
    tipL = r * rng.uniform(1.15, 1.75); tip = B + ax * L + a * r * rng.uniform(-.30, .30) + b * r * rng.uniform(-.30, .30)
    sh = [L - tipL * (1.0 if i % 2 else .62) - rng.uniform(0, .25) * r for i in range(sides)]
    P = []
    for i in range(sides): P.append(tuple(B - ax * .25 + (a * math.cos(ang[i]) + b * math.sin(ang[i])) * rad[i] * .94))
    for i in range(sides): P.append(tuple(B + ax * sh[i] + (a * math.cos(ang[i]) + b * math.sin(ang[i])) * rad[i]))
    P.append(tuple(tip))
    if L > .75: TIPS.append([*tip, L])
    F = [(i, (i + 1) % sides, sides + (i + 1) % sides, sides + i) for i in range(sides)] + [(sides + i, sides + (i + 1) % sides, 2 * sides) for i in range(sides)]
    m.growing(tint, L + .3); m.add(P, F, mat)


def minerals():
    N = Noise(37); MOUND = (.25, -5.45); GEO = (1.9, -1.05)      # the geode: place along the rim, height

    def height(x, y):
        r = np.hypot(x, y); d = np.hypot((x - MOUND[0]) * .82, y - MOUND[1])
        crag = N.ridge(x * .85, y * .85, oct=5); f = N.fbm(x * .5, y * .5, oct=4)
        z = 1.62 * np.exp(-(d / 1.75) ** 2) * (1 + .45 * crag) + .34 * np.maximum(0, crag) * smooth(3.9, 1.2, d) + .16 * f
        # flat-topped slabs, the way feldspar breaks
        t = z / .20; z = lerp(z, (np.floor(t) + smooth(.55, .95, t - np.floor(t))) * .20, .72 * smooth(.10, .35, z))
        for (cx, cy), h, s in (((-3.25, -7.25), .70, .85), ((3.35, -7.05), .82, .95), ((2.1, -8.75), .34, .6)):
            q = np.hypot(x - cx, y - cy); z = z + h * np.exp(-(q / s) ** 2) * (1 + .5 * crag)
        yard = smooth(1.5, .95, np.hypot((x + .55) / 1.35, (y + 8.35) / .82)); z = lerp(z, .03, yard)
        rd, _ = seg_dist(x, y, ROAD); z = lerp(z, .06, smooth(.46, .26, rd))
        z = z + .022 * N.fbm(x * 5, y * 5, oct=3)
        return lerp(z, z * .5, smooth(R1 - .22, R1, r))
    ROAD = curve_pts([(-1.4, -2.95), (-1.9, -4.2), (-2.05, -5.6), (-1.55, -7.0), (-.75, -8.1), (.3, -8.5)], 50)

    def masks(x, y, z):
        rd, _ = seg_dist(x, y, ROAD)
        return dict(yard=np.maximum(smooth(1.5, .95, np.hypot((x + .55) / 1.35, (y + 8.35) / .82)), smooth(.42, .24, rd)), ruts=np.exp(-((rd - .11) / .035) ** 2))

    def rock(m):
        n1, n2 = m.noise(.9, 6, .62, dist=.5), m.noise(4.5, 6, .7, seed=2)
        c = m.ramp(n1, [(.28, '#8c5b52'), (.42, '#c98f80'), (.52, '#e6bcab'), (.62, '#d59b8a'), (.76, '#9d8b90')])
        vein = m.math('ABSOLUTE', m.sub(m.noise(1.7, 5, .6, dist=1.4, seed=8), .5))
        c = m.mix(m.rng(vein, .022, .004), c, '#fbf6f0')
        return m.mix(m.rng(n2, .52, .78, 0, .55), c, '#5b4247', 'MULTIPLY')

    m = Mat('minerals_ground', .85); steep = m.rng(m.nz, .55, .9)
    n2, n3 = m.noise(5, 6, .65, seed=2), m.noise(46, 3, .7, seed=5)
    grav = m.voro(26, out='Color'); dust = m.mix(m.rng(n2, .3, .7), '#d9b7a2', '#bf9583')
    c = m.mix(m.mul(steep, .78), rock(m), m.mix(.26, dust, grav, 'SOFT_LIGHT'))
    c = m.mix(m.mul(m.attr('yard'), .85), c, m.mix(m.rng(n2, .3, .7), '#e2cbb8', '#cbb0a0')); c = m.mix(m.mul(m.attr('ruts'), .4), c, '#9c8274')
    c = m.mix(.34, c, m.ramp(n3, [(.3, '#6b5a58'), (.7, '#ffffff')]), 'SOFT_LIGHT')
    chips = m.voro(15, 'DISTANCE_TO_EDGE')
    m.color(c); m.bump(m.add(m.mul(m.noise(5, 8, .68, dist=.3), 1.2), m.add(m.mul(chips, .5), m.mul(n3, .25))), .8, .05)

    rim_a = GEO[0] / R1
    def dent(x, y, z):
        a = np.arctan2(x, -y); u = (a - rim_a) * R1; v = z - GEO[1]
        q = np.hypot(u / 1.05, v / .60) + .10 * N.n3(u * 2.2, v * 2.2, 1.7)
        return -1.05 * np.sqrt(np.maximum(0, 1 - np.minimum(1, q) ** 2)) + .10 * np.exp(-((q - 1.08) / .10) ** 2)
    def agate(m, col):
        a = m.math('ARCTAN2', m.x, m.mul(m.y, -1)); u = m.mul(m.sub(a, rim_a), R1 / 1.05); v = m.mul(m.sub(m.z, GEO[1]), 1 / .60)
        q = m.add(m.math('SQRT', m.add(m.mul(u, u), m.mul(v, v))), m.mul(m.sub(m.noise(2.0, 5, .6), .5), .22))
        ring = m.ramp(m.rng(q, .60, 1.34), [(0, '#4b2f73'), (.16, '#8a63b8'), (.27, '#d9c6ec'), (.34, '#ffffff'), (.41, '#9db7cf'), (.47, '#f4f6f8'), (.55, '#5f83a8'), (.61, '#e9eef2'), (.69, '#c98a5e'), (.76, '#f6e3cf'), (.86, '#9c5a3e'), (1, '#8c5b52')])
        return m.mix(m.rng(q, 1.36, 1.26), col, ring)
    def side_mat():
        return strata_material('strata_c', 3.0, '#b98a78', rock, agate)
    g = ground('minerals_ground', height, m.m, side_mat(), masks, seed=7, dent=dent)
    H = lambda x, y: float(height(np.array([x]), np.array([y]))[0])

    k = mats(); rng = np.random.default_rng(21)
    glassy = quartz_preview()
    q = Mesh('minerals_crystals')
    # the great cluster: a tall leader, companions leaning away, a crowd at the foot
    big = [((.22, -5.25), (.05, .03, 1), .60, 3.55, .15), ((1.00, -5.40), (.40, -.08, 1), .45, 2.75, .55), ((-.55, -5.30), (-.38, -.02, 1), .48, 2.95, .0),
           ((.52, -6.05), (.14, -.50, 1), .37, 2.05, .8), ((-.32, -6.00), (-.26, -.48, 1), .31, 1.75, .3), ((1.68, -5.80), (.80, -.28, 1), .31, 1.85, .9),
           ((-1.25, -5.75), (-.82, -.26, 1), .33, 1.95, .2), ((.80, -4.60), (.34, .44, 1), .37, 2.35, .4), ((-.40, -4.60), (-.30, .46, 1), .35, 2.15, .1), ((1.50, -4.95), (.70, .24, 1), .25, 1.65, .6)]
    for i, ((x, y), ax, r, L, t) in enumerate(big): crystal(q, (x, y, H(x, y) - .38), ax, r, L + .3, glassy, 100 + i, t)
    for i in range(46):
        a = rng.uniform(0, TAU); d = rng.uniform(.75, 1.85); x, y = MOUND[0] + math.cos(a) * d * 1.15, MOUND[1] + math.sin(a) * d * .92
        L = rng.uniform(.22, .85) * (1.35 - d * .38); crystal(q, (x, y, H(x, y) - .10), (math.cos(a) * rng.uniform(.4, 1.1), math.sin(a) * rng.uniform(.4, 1.1), 1), L * rng.uniform(.15, .23), L, glassy, 200 + i, rng.random())
    for (cx, cy), n, s in (((-3.25, -7.25), 13, 1.15), ((3.35, -7.05), 15, 1.35), ((2.1, -8.75), 8, .62)):
        for i in range(n):
            a = rng.uniform(0, TAU); d = rng.uniform(0, .42) * s; x, y = cx + math.cos(a) * d, cy + math.sin(a) * d; L = rng.uniform(.45, 1.15) * s * (1.1 - d)
            crystal(q, (x, y, H(x, y) - .12), (math.cos(a) * d * 2.0, math.sin(a) * d * 2.0, 1), L * rng.uniform(.16, .23), L, glassy, 300 + i + int(cx * 10), rng.random())
    # the geode in the cut face
    for i in range(95):
        a, d = rng.uniform(0, TAU), math.sqrt(rng.random()) * .93; u, v = math.cos(a) * d * 1.05, math.sin(a) * d * .60
        ang = rim_a + u / R1; dep = 1.05 * math.sqrt(max(0, 1 - d * d)); R = R1 - dep
        P = Vector((R * math.sin(ang), -R * math.cos(ang), GEO[1] + v)); out = Vector((math.sin(ang), -math.cos(ang), 0)); side = Vector((math.cos(ang), math.sin(ang), 0))
        ax = out * (.55 + .5 * (1 - d)) - side * (u * .95) - Vector((0, 0, 1)) * (v * 1.6) + Vector(rng.normal(size=3)) * .22
        L = rng.uniform(.20, .50) * (1.25 - .55 * d); crystal(q, tuple(P - ax.normalized() * .05), tuple(ax), L * rng.uniform(.20, .30), L, glassy, 600 + i, 2 + rng.random())

    p = Mesh('minerals_props')
    pink = Mat('feldspar', .55); n = pink.noise(3, 5, .6, dist=.8); v = pink.math('ABSOLUTE', pink.sub(pink.noise(5, 4, .6, dist=1.2, seed=3), .5))
    pink.color(pink.mix(pink.rng(v, .03, .004), pink.ramp(n, [(.3, '#c9836f'), (.5, '#e7af9b'), (.7, '#f2cdbd')]), '#fff7f0')); pink.bump(n, .4, .02)
    milk = Mat('milk_quartz', .35); n = milk.noise(4, 5); milk.color(milk.ramp(n, [(.3, '#d9d4d2'), (.6, '#fbf9f7')])); milk.bump(n, .3, .02)
    grey = Mat('ball_clay', .95); n = grey.noise(5, 5); grey.color(grey.ramp(n, [(.3, '#a79c90'), (.7, '#d6ccbd')])); grey.bump(n, .4, .02)
    p.growing(.25, .9)
    for i in range(26):          # feldspar blocks round the crystals
        a = rng.uniform(0, TAU); d = rng.uniform(1.15, 2.35); x, y = MOUND[0] + math.cos(a) * d * 1.2, MOUND[1] + math.sin(a) * d * .95; s_ = rng.uniform(.10, .30)
        if abs(x) > .64 * abs(y): continue
        old = p.push(T((x, y, H(x, y) + s_ * .28), rng.uniform(0, 3), 1, rng.uniform(-.3, .3), rng.uniform(-.3, .3)))
        p.box((0, 0, 0), (s_ * 1.5, s_ * 1.1, s_ * .95), pink.m, bevel=s_ * .13, taper=(.86, .9)); p.M = old
    # the sorting yard: three heaps, a picking belt, people at work
    for (cx, cy), mt, s_, nn in (((-2.0, -8.75), pink.m, 1.0, 150), ((-.55, -9.05), milk.m, .92, 130), ((.95, -9.10), grey.m, .82, 110)):
        p.growing(.45, .7)
        for i in range(nn):
            a, d = rng.uniform(0, TAU), math.sqrt(rng.random()) * .60 * s_; h = max(0, (.60 * s_ - d) * .78); x, y = cx + math.cos(a) * d, cy + math.sin(a) * d * .82
            p.rock((x, y, max(0, H(x, y)) + h * rng.uniform(.75, 1.0)), rng.uniform(.045, .085), mt, 400 + i, 1, .34)
    p.growing(.55, 1.0)
    conveyor(p, (.62, -7.62, .22), (-1.62, -8.02, .62), .17, legs=(.12, .5, .86), ground_z=.02)
    p.box((.74, -7.60, .28), (.32, .32, .30), k['gold'], bevel=.02, taper=(1.3, 1.3)); p.box((.74, -7.60, .09), (.22, .22, .16), k['emerald_d'])
    for x in (-.95, -.45, .05): person(p, (x, -8.12 + (x + .45) * .16, .04), 'gold', .1)
    p.growing(.7, 1.0)
    for w_ in ((-2.45, -6.1, .05, .5), (1.75, -8.05, .05, 2.6)): mast(p, (w_[0], w_[1], H(w_[0], w_[1])), .92, .12, w_[3])
    bags(p, (1.35, -8.02, .04), 2, 2, 2, .11, .3)
    p.growing(.2, .4)
    for i in range(110):
        x, y = rng.uniform(-5, 5), rng.uniform(-9.5, -3.2); s_ = rng.uniform(.012, .07)
        if abs(x) > .66 * abs(y): continue
        p.rock((x, y, H(x, y) + s_ * .3), s_, [pink.m, milk.m, k['clay']][i % 3], 700 + i, 1, .32)
    info = dict(road=[(float(a[0]), float(a[1]), H(a[0], a[1])) for a in ROAD], glow=(MOUND[0], MOUND[1], 1.4), tips=[list(map(float, t)) for t in TIPS])
    lamps = [(x + math.cos(a_) * .12, y + math.sin(a_) * .12, H(x, y) + .90, 4.0) for x, y, a_ in ((-2.45, -6.1, .5), (1.75, -8.05, 2.6))] + [(MOUND[0] + dx, MOUND[1] + dy, 2.1, 7.0) for dx, dy in ((-.9, -.9), (.9, -.8), (0, 1.0))] + [(9.72 * math.sin(rim_a), -9.72 * math.cos(rim_a), GEO[1], 1.4)]
    return dict(ground=g, props=p.make(), crystals=q.make(), lamps=lamps, info=info, height=height)


def quartz_preview():
    """Only for Blender pictures: the browser has its own live crystal shader."""
    m = Mat('quartz', .03); m.color('#fdf6f6'); m.b.inputs['Transmission Weight'].default_value = 1.0; m.b.inputs['IOR'].default_value = 1.45
    return m.m


# ================================================================ 4. PROCESSORS
MILLS = [(-2.05, -7.75), (1.35, -7.75), (-1.80, -6.20), (1.25, -6.20)]


def mill_drum(m, c, r=.50, L=1.75):
    """The turning part of a ball mill: ribbed shell, bolted heads, the big gear."""
    k = mats(); x, y, z = c
    m.lathe([(.17, -L / 2 - .24), (.17, -L / 2 - .10), (r * .62, -L / 2 - .06), (r, -L / 2 + .02), (r, L / 2 - .02), (r * .62, L / 2 + .06), (.17, L / 2 + .10), (.17, L / 2 + .24)], k['emerald'], 44, c, 'x', cap=True)
    for q in (-L / 2 + .02, L / 2 - .02, -L * .17, L * .17): m.lathe([(r, q - .035), (r + .035, q - .035), (r + .035, q + .035), (r, q + .035)], k['emerald_d'], 44, c, 'x', cap=False, smooth=False)
    for q in np.linspace(-L / 2 + .16, L / 2 - .16, 9):
        for i in range(16):
            a = TAU * i / 16 + (q * 2.0); m.box((x + q, y + math.cos(a) * (r + .006), z + math.sin(a) * (r + .006)), (.03, .026, .026), k['gold'], rot=(a, 0, 0))
    g = L / 2 - .24; n = 40; R = r + .125; V, F = [], []
    for i in range(n * 4):
        a = TAU * i / (n * 4); rr = R + (.030 if (i % 4) in (0, 1) else -.006)
        for w in (-.055, .055): V.append((x + g + w, y + math.cos(a) * rr, z + math.sin(a) * rr))
    N4 = n * 4
    for i in range(N4): j = (i + 1) % N4; F.append((2 * i, 2 * i + 1, 2 * j + 1, 2 * j))
    b = len(V)
    for i in range(N4):
        a = TAU * i / N4
        for w in (-.055, .055): V.append((x + g + w, y + math.cos(a) * r, z + math.sin(a) * r))
    for i in range(N4): j = (i + 1) % N4; F += [(2 * i, 2 * j, b + 2 * j, b + 2 * i), (2 * i + 1, b + 2 * i + 1, b + 2 * j + 1, 2 * j + 1)]
    m.add(V, F, k['gold'])


def processors():
    N = Noise(41)
    def height(x, y):
        r = np.hypot(x, y)
        rock = .30 * np.maximum(0, N.ridge(x * .8, y * .8, oct=4)) * np.maximum(smooth(.60, .70, np.abs(x) / np.maximum(.1, np.abs(y))), smooth(9.35, 9.85, r))
        z = .03 + rock * .9 + .012 * N.fbm(x * 2, y * 2, oct=3)
        return lerp(z, z * .5, smooth(R1 - .2, R1, r))
    def masks(x, y, z):
        rd, _ = seg_dist(x, y, ROAD)
        slab = smooth(.66, .63, np.abs(x) / np.maximum(.1, np.abs(y))) * smooth(9.5, 9.42, np.hypot(x, y))
        return dict(slab=slab, road=smooth(.40, .36, rd) * slab, line=np.exp(-((rd - .0) / .016) ** 2) * slab)
    ROAD = curve_pts([(-.35, -2.9), (-.30, -4.5), (-.30, -6.5), (-.32, -8.0), (-.1, -8.95), (1.1, -9.10), (2.9, -8.75)], 60)

    m = Mat('processors_ground', .8); n1, n2, n3 = m.noise(1.0, 6, .6), m.noise(6, 6, .7, seed=2), m.noise(50, 3, .7, seed=5)
    earth = m.mix(m.rng(n1, .35, .65), '#8f8d8b', '#a9a49c')
    conc = m.mix(m.rng(n2, .35, .75), '#b9b6ae', '#98958e')
    gx = m.math('ABSOLUTE', m.sub(m.math('FRACT', m.mul(m.x, .8)), .5)); gy = m.math('ABSOLUTE', m.sub(m.math('FRACT', m.mul(m.y, .8)), .5))
    joint = m.math('MAXIMUM', m.rng(gx, .488, .497), m.rng(gy, .488, .497))
    conc = m.mix(m.mul(joint, .6), conc, '#5d5b57')
    conc = m.mix(m.rng(m.noise(1.8, 5, .7, dist=1.0, seed=6), .56, .74, 0, .45), conc, '#ece9e2')     # powder on the floor
    c = m.mix(m.attr('slab'), earth, conc); c = m.mix(m.attr('road'), c, m.mix(m.rng(n2, .3, .7), '#6d6d6c', '#5d5e5f'))
    dash = m.rng(m.math('FRACT', m.mul(m.y, 2.2)), .48, .52); c = m.mix(m.mul(m.attr('line'), dash), c, '#f0d27a')
    c = m.mix(.26, c, m.ramp(n3, [(.3, '#5d5a56'), (.7, '#ffffff')]), 'SOFT_LIGHT'); m.color(c)
    m.bump(m.add(m.mul(n2, .4), m.add(m.mul(joint, -1.0), m.mul(n3, .15))), .4, .02)
    def stone(q):
        a = q.noise(1.2, 6, .65); return q.mix(q.rng(a, .3, .7), '#7f8486', '#b3b3af')
    g = ground('processors_ground', height, m.m, strata_material('strata_d', 4.0, '#a19c93', stone), masks, seed=9)
    H = lambda x, y: float(height(np.array([x]), np.array([y]))[0])

    k = mats(); p = Mesh('processors_props')
    # four ball mills on their plinths (the drums themselves turn, and are separate)
    for i, (x, y) in enumerate(MILLS):
        p.growing(.30 + .05 * i, 1.1); zc = .86
        for s in (-1, 1):
            p.box((x + s * 1.06, y, .33), (.24, .52, .62), k['concrete'], bevel=.02, taper=(.86, .72)); p.box((x + s * 1.06, y, .72), (.20, .44, .20), k['steel_d'], bevel=.03)
            p.lathe([(.235, -.09), (.25, -.08), (.25, .08), (.235, .09)], k['gold_d'], 24, (x + s * 1.06, y, zc), 'x')
        p.box((x + .63, y - .56, .20), (.46, .20, .32), k['concrete'], bevel=.015); p.lathe([(.09, -.12), (.13, -.10), (.13, .10), (.09, .12)], k['emerald_d'], 18, (x + .66, y - .56, .46), 'x')
        p.beam((x + .78, y - .56, .46), (x + 1.16, y - .56, .46), .045, k['steel_l']); p.box((x + 1.34, y - .56, .44), (.30, .19, .19), k['gold'], bevel=.03); p.box((x + 1.34, y - .56, .20), (.34, .22, .30), k['concrete'])
        p.box((x - 1.34, y, 1.10), (.26, .30, .26), k['steel_l'], bevel=.012, taper=(1.5, 1.5)); p.tube([(x - 1.34, y, .98), (x - 1.30, y, .88), (x - 1.18, y, zc)], .075, k['steel_l'], 12)
        p.box((x + 1.27, y, .70), (.24, .36, .42), k['steel_l'], bevel=.015)
        for s in (-1, 1): p.beam((x - 1.34 + s * .12, y - .13, .03), (x - 1.34 + s * .12, y - .13, .98), .022, k['emerald_d']); p.beam((x - 1.34 + s * .12, y + .13, .03), (x - 1.34 + s * .12, y + .13, .98), .022, k['emerald_d'])
        p.rail([(x - .95, y - .74, .03), (x + .40, y - .74, .03)], k['gold'], .17, .007, .2)
    # silos, each wearing the G
    sx = [-1.72, -.60, .52, 1.64]; tops = []
    for i, x in enumerate(sx):
        p.growing(.42 + .06 * i, 3.4); tops.append(silo(p, (x, -4.35, .03), .50, 2.05))
        old = p.push(Matrix.Translation((x, -4.35, 1.95))); V, F = None, None
        from props import _logo
        for part, ink in (('BODY', 'mark_e'), ('WAVE', 'mark_g')):
            V, F = _logo(part, .60, .022); R = .512
            p.add([((R + z) * math.sin(a / R), -(R + z) * math.cos(a / R), b) for a, b, z in V], F, k[ink])
            p.add([(-(R + z) * math.sin(a / R), (R + z) * math.cos(a / R), b) for a, b, z in V], F, k[ink])
        p.M = old
    p.growing(.62, 3.6); top = tops[0]
    p.beam((-2.15, -4.35, top + .32), (2.10, -4.35, top + .32), .10, k['emerald'], .06); p.truss((-2.15, -4.35, top + .16), (2.10, -4.35, top + .16), .22, .15, 14, .02, k['emerald'])
    p.rail([(-2.15, -4.47, top + .31), (2.10, -4.47, top + .31)], k['gold'], .13, .007, .2)
    for x in sx: p.tube([(x, -4.35, top + .34), (x, -4.35, top + .10)], .05, k['steel_l'], 10)
    # the bucket elevator and stair tower
    p.box((-2.42, -4.35, 1.60), (.22, .30, 3.14), k['steel_l'], bevel=.01); p.box((-2.42, -4.35, 3.22), (.30, .38, .24), k['emerald'], bevel=.03)
    for z in np.linspace(.3, 3.0, 9): p.box((-2.42, -4.35, z), (.24, .32, .022), k['steel_d'])
    ladder(p, (-2.42, -4.53, .05), 3.1, k['gold'], .08)
    # classifiers: cyclones, ducts and the bag house
    p.growing(.55, 2.9); fx, fy = 2.95, -5.35
    for ix in (-.42, .42):
        for iy in (-.36, .36): p.beam((fx + ix, fy + iy, .03), (fx + ix, fy + iy, 1.62), .042, k['emerald'])
    for z in (.62, 1.18, 1.62):
        for iy in (-.36, .36): p.beam((fx - .45, fy + iy, z), (fx + .45, fy + iy, z), .034, k['emerald'])
        for ix in (-.42, .42): p.beam((fx + ix, fy - .36, z), (fx + ix, fy + .36, z), .034, k['emerald'])
        p.box((fx, fy, z + .02), (.92, .80, .016), k['steel']); p.rail([(fx - .46, fy - .40, z + .02), (fx + .46, fy - .40, z + .02), (fx + .46, fy + .40, z + .02)], k['gold'], .12, .006, .18)
    for i, x in enumerate((-.22, .22)): cyclone(p, (fx + x, fy - .10, 1.05), .20, 1.35, k['white'])
    p.tube([(fx - .22, fy - .10, 2.40), (fx - .22, fy - .10, 2.62), (fx + .22, fy - .10, 2.62), (fx + .22, fy - .10, 2.40)], .075, k['steel_l'], 14)
    p.tube(curve_pts([(fx, fy - .10, 2.66), (fx - .2, fy + .25, 2.72), (fx - .55, fy + .75, 2.55), (1.64, -4.35 + .1, top + .45)], 16), .075, k['steel_l'], 14)
    for i, (x, y) in enumerate(MILLS[1::2]): p.tube(curve_pts([(x + 1.27, y, .92), (x + 1.36, y, 1.35), (fx - .28, fy - .55 - .1 * i, 1.5 + .1 * i), (fx - .22, fy - .28, 2.08)], 18), .055, k['steel_l'], 12)
    p.box((3.55, -6.55, .92), (.72, .62, 1.05), k['white'], bevel=.015); p.box((3.55, -6.55, .24), (.62, .5, .36), k['steel_d'], taper=(1.1, 1.1)); p.box((3.55, -6.55, 1.48), (.78, .68, .07), k['emerald'])
    for i in range(6): p.box((3.55 - .30 + i * .12, -6.865, .92), (.018, .012, 1.0), k['steel_l'])
    p.cyl((3.72, -6.45, 1.5), .085, .95, k['steel_l'], 16); p.lathe([(.10, 2.45), (.10, 2.50)], k['gold'], 16, (3.72, -6.45, 0))
    # the store: a long shed carrying the name
    p.growing(.40, 1.3)
    a = math.radians(-33); shed(p, (-3.55, -5.65, .03), (2.35, .95, .86), a, 'white', 'emerald', 3)
    word(p, T((-3.55, -5.65, 0), a) @ Matrix.Translation((0, -.50, .79)) @ FRONT, 1.35, .018, 'emerald')
    # a belt bringing washed sand in from the group's own quarry
    p.growing(.55, 1.8)
    conveyor(p, (-3.55, -7.95, .20), (-2.42, -4.62, 1.25), .17, legs=(.25, .55, .82), ground_z=.03, hood=True); p.box((-3.60, -8.05, .24), (.34, .34, .34), k['gold'], bevel=.02, taper=(1.35, 1.35))
    # stock, people and lights (the truck is live)
    p.growing(.60, .6)
    for c in ((.35, -8.62), (1.05, -8.62), (1.75, -8.55)): bags(p, (*c, .03), 4, 2, 2, .12, .03)
    for c in ((2.55, -7.75), (2.95, -7.62)): bags(p, (*c, .03), 2, 2, 3, .12, .25)
    for (x, y), v, r in (((-.75, -8.55), 'gold', .4), ((-2.0, -8.70), 'gold', 1.2), ((.72, -7.0), 'emerald', 2.2), ((2.35, -8.35), 'gold', .5), ((-1.0, -5.15), 'gold', .5)): person(p, (x, y, .035), v, r)
    p.growing(.7, 1.2); posts = [(-.75, -5.35, .5), (.15, -7.2, 0), (-3.2, -8.55, .8), (2.35, -8.95, 2.4), (.12, -5.2, 0), (3.1, -7.25, 2.8)]
    for x, y, a_ in posts: mast(p, (x, y, .03), 1.15, .14, a_)
    p.rail([(-3.9, -8.35, .04), (-2.9, -8.95, .04), (-1.6, -9.32, .04)], k['gold'], .15, .007, .24)
    lamps = [(x + math.cos(a_) * .14, y + math.sin(a_) * .14, 1.12, 5.0) for x, y, a_ in posts]
    lamps += [(x, y - .85, 1.25, 4.5) for x, y in MILLS] + [(x, -4.95, 2.9, 2.6) for x in sx] + [(fx, fy, .95, 3.0), (fx, fy - .2, 1.5, 2.5), (-3.0, -6.65, .72, 3.2), (-2.3, -4.9, 2.6, 2.0)]
    drums = []
    for i, (x, y) in enumerate(MILLS): d = Mesh('processors_drum%d' % i); mill_drum(d, (x, y, .86)); drums.append(d.make())
    info = dict(mills=[(x, y, .86) for x, y in MILLS], stack=(3.72, -6.45, 2.5), road=[(float(a_[0]), float(a_[1]), .035) for a_ in ROAD])
    return dict(ground=g, props=p.make(), drums=drums, lamps=lamps, info=info, height=height)


# ================================================================ 5. FARM HOUSE
def farm():
    N = Noise(53); POND = (2.55, -5.2)
    ROAD = curve_pts([(.35, -2.9), (.15, -4.2), (-.25, -5.6), (-.2, -7.0), (.05, -8.4), (.0, -9.7)], 50)
    FIELD = dict(c=(2.75, -7.75), a=math.radians(20)); ORCH = dict(c=(-2.9, -7.55), a=math.radians(-20))

    def loc(x, y, f):
        c, a = f['c'], f['a']; dx, dy = x - c[0], y - c[1]
        return dx * math.cos(a) + dy * math.sin(a), -dx * math.sin(a) + dy * math.cos(a)

    def height(x, y):
        r = np.hypot(x, y); z = .16 * N.fbm(x * .45, y * .45, oct=4) + .10 * smooth(-6, -3, y)
        u, v = loc(x, y, FIELD); inf = smooth(1.85, 1.65, np.abs(u)) * smooth(1.35, 1.2, np.abs(v)); z = lerp(z, .03 + .045 * np.cos(u * TAU / .30), inf)
        u, v = loc(x, y, ORCH); ino = smooth(1.75, 1.5, np.abs(u)) * smooth(1.45, 1.25, np.abs(v)); z = lerp(z, .05 + .035 * np.cos(v * TAU / .62), ino)
        q = np.hypot((x - POND[0]) / 1.05, (y - POND[1]) / .72) + .10 * N.n2(x * 1.6, y * 1.6); z = lerp(z, -.34, smooth(1.02, .62, q)); z = z + .10 * np.exp(-((q - 1.13) / .10) ** 2)
        rd, _ = seg_dist(x, y, ROAD); z = lerp(z, .04, smooth(.40, .24, rd)); z = lerp(z, .06, smooth(1.25, .95, np.hypot(x + 1.75, y + 4.85)))
        z = z + .012 * N.fbm(x * 6, y * 6, oct=3)
        return lerp(z, z * .6 - .02, smooth(R1 - .16, R1, r))

    def masks(x, y, z):
        rd, _ = seg_dist(x, y, ROAD); u, v = loc(x, y, FIELD); u2, v2 = loc(x, y, ORCH)
        inf = smooth(1.8, 1.7, np.abs(u)) * smooth(1.3, 1.24, np.abs(v)); ino = smooth(1.7, 1.55, np.abs(u2)) * smooth(1.4, 1.3, np.abs(v2))
        q = np.hypot((x - POND[0]) / 1.05, (y - POND[1]) / .72) + .10 * N.n2(x * 1.6, y * 1.6)
        return dict(road=smooth(.34, .24, rd), ruts=np.exp(-((rd - .10) / .035) ** 2), field=np.maximum(inf, ino), pond=smooth(1.2, .98, q), court=smooth(1.2, .95, np.hypot(x + 1.75, y + 4.85)))

    m = Mat('farm_ground', .95); n1, n2, n3 = m.noise(1.1, 6, .62), m.noise(6, 6, .7, seed=2), m.noise(48, 3, .75, seed=5)
    grass = m.mix(m.rng(n2, .3, .7), '#6f8f3c', '#a3b45c'); grass = m.mix(m.rng(m.noise(30, 4, .8, seed=7), .35, .7), grass, '#567a30')
    dry = m.mix(m.rng(n2, .3, .7), '#cba871', '#b08a55')
    c = m.mix(m.rng(n1, .44, .56), grass, dry)
    soil = m.mix(m.rng(n2, .3, .7), '#6b4a30', '#8d6442'); c = m.mix(m.attr('field'), c, soil)
    c = m.mix(m.attr('road'), c, '#d9b983'); c = m.mix(m.mul(m.attr('ruts'), .5), c, '#ae8b59'); c = m.mix(m.attr('court'), c, m.mix(m.rng(n2, .3, .7), '#dcbb8a', '#c9a270'))
    c = m.mix(m.attr('pond'), c, m.ramp(m.rng(m.z, -.34, .08), [(0, '#3f7d6c'), (.5, '#7fb39a'), (.8, '#b99c6d'), (1, '#a5834f')]))
    c = m.mix(.32, c, m.ramp(n3, [(.3, '#4f4634'), (.7, '#ffffff')]), 'SOFT_LIGHT'); m.color(c); m.bump(m.add(n2, m.mul(n3, .4)), .5, .03)
    def soil_side(q): return q.mix(q.rng(q.noise(4, 5, .7), .3, .7), '#6b4a30', '#94693f')
    g = ground('farm_ground', height, m.m, strata_material('strata_e', 5.0, '#7a5433', soil_side), masks, seed=13)
    H = lambda x, y: float(height(np.array([x]), np.array([y]))[0])

    k = mats(); pm = palm_mats(); p = Mesh('farm_props'); lf = Mesh('farm_leaves'); rng = np.random.default_rng(5)
    palms = [(3.75, -5.75, 1.75), (3.35, -4.45, 1.95), (1.35, -4.10, 1.80), (1.55, -5.95, 1.55), (3.55, -6.35, 1.35), (.95, -3.35, 1.6), (-3.15, -4.75, 1.85), (-2.65, -3.70, 1.65), (-.75, -3.55, 1.95), (-3.85, -5.75, 1.45), (-.95, -6.15, 1.35), (.62, -9.15, 1.30), (-.70, -9.30, 1.15)]
    for i, (x, y, h) in enumerate(palms):
        p.growing(.25 + .04 * i, h + .4); lf.growing(.25 + .04 * i, h + .9); palm(lf, p, (x, y, H(x, y)), h, 30 + i, 24, i % 4 != 3)
    # the orchard: pomegranate in rows on drip lines
    for i in range(4):
        for j in range(6):
            u, v = -1.4 + j * .56, -.93 + i * .62; a = ORCH['a']; x = ORCH['c'][0] + u * math.cos(a) - v * math.sin(a); y = ORCH['c'][1] + u * math.sin(a) + v * math.cos(a)
            if abs(x) > .67 * abs(y) or math.hypot(x, y) > 9.62: continue
            lf.growing(.35 + .02 * (i + j), .6); r_ = rng.uniform(.165, .215); bush(lf, (x, y, H(x, y)), r_, 70 + i * 7 + j, 6, 'leaf', 84)
    # groundnut and cumin in tight rows
    a = FIELD['a']
    for i in range(12):
        u = -1.65 + i * .30
        for j in range(24):
            v = -1.15 + j * .10 + rng.uniform(-.02, .02); x = FIELD['c'][0] + u * math.cos(a) - v * math.sin(a); y = FIELD['c'][1] + u * math.sin(a) + v * math.cos(a)
            if abs(x) > .675 * abs(y) or math.hypot(x, y) > 9.72: continue
            lf.growing(.45 + .012 * (i + j), .2); z = H(x, y); mt = pm['leaf_l'] if i > 6 else pm['leaf']; V, F = [], []
            for q in range(6):
                t = q * 1.05 + rng.uniform(-.3, .3); d = Vector((math.cos(t), math.sin(t), 0)); sd = Vector((-d.y, d.x, 0)); L = rng.uniform(.055, .085); w = L * (.30 if i <= 6 else .13); up = rng.uniform(.7, 1.3); b = len(V)
                o = Vector((x, y, z)); V += [tuple(o), tuple(o + d * L * .55 + sd * w + Vector((0, 0, L * up * .75))), tuple(o + d * L + Vector((0, 0, L * up))), tuple(o + d * L * .55 - sd * w + Vector((0, 0, L * up * .75)))]; F.append((b, b + 1, b + 2, b + 3))
            lf.add(V, F, mt)
    # drip lines
    p.growing(.4, .1)
    for i in range(12):
        u = -1.65 + i * .30 + .10; A = [(FIELD['c'][0] + u * math.cos(a) - v * math.sin(a), FIELD['c'][1] + u * math.sin(a) + v * math.cos(a)) for v in np.linspace(-1.2, 1.2, 9)]
        A = [q for q in A if abs(q[0]) < .67 * abs(q[1]) and math.hypot(*q) < 9.7]
        if len(A) > 1: p.tube([(x, y, H(x, y) + .010) for x, y in A], .007, k['dark'], 5)
    # the farm house: round Kutchi huts round a swept court
    for i, (x, y, r_) in enumerate(((-1.95, -4.35, .50), (-1.05, -4.75, .37), (-2.55, -5.15, .37))): p.growing(.4 + .06 * i, 1.4); hut(p, (x, y, .05), r_, i)
    p.growing(.55, .5)
    for i in range(24):
        a_ = math.radians(150 + i * 10.5); x, y = -1.75 + 1.15 * math.cos(a_), -4.85 + 1.15 * math.sin(a_)
        if -.2 < x + .75 < .5 and y > -5.3: continue
        p.cyl((x, y, H(x, y) - .02), .014, .20, k['wood'], 6)
        a2 = math.radians(150 + (i + 1) * 10.5); x2, y2 = -1.75 + 1.15 * math.cos(a2), -4.85 + 1.15 * math.sin(a2)
        if i < 23 and not (-.2 < x2 + .75 < .5 and y2 > -5.3): p.beam((x, y, H(x, y) + .13), (x2, y2, H(x2, y2) + .13), .010, k['wood']); p.beam((x, y, H(x, y) + .07), (x2, y2, H(x2, y2) + .07), .010, k['wood'])
    # the water tower that feeds the drip lines
    p.growing(.5, 1.8); x, y = .75, -6.35; z = H(x, y)
    for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1)): p.beam((x + s * .20, y + t * .20, z), (x + s * .14, y + t * .14, z + .95), .03, k['emerald_d'])
    for zz in (.35, .68): 
        q = .20 - .06 * zz / .95
        for s in (-1, 1): p.beam((x - q, y + s * q, z + zz), (x + q, y + s * q, z + zz), .016, k['emerald_d']); p.beam((x + s * q, y - q, z + zz), (x + s * q, y + q, z + zz), .016, k['emerald_d'])
    p.lathe([(.27, z + .95), (.27, z + 1.32), (.285, z + 1.33), (.285, z + 1.36), (.05, z + 1.47), (0, z + 1.48)], k['white'], 32, (x, y, 0), mats=[k['white'], k['emerald'], k['emerald'], k['emerald'], k['emerald']])
    mark(p, T((x, y - .272, z + 1.135)) @ FRONT, .27, .012, 'mark_e', 'mark_g')
    p.tube([(x + .2, y, z + 1.0), (x + .32, y, z + .9), (x + .34, y, z + .1), (1.55, -6.75, .10)], .016, k['steel_l'], 7)
    # harvest: crates of dates and pomegranates, sacks and people
    p.growing(.62, .4)
    for i, (x, y) in enumerate(((.55, -7.55), (.74, -7.50), (.60, -7.78), (.80, -7.72), (.62, -7.62))):
        z = H(x, y) + (.10 if i == 4 else 0)
        for s in (-1, 1): p.box((x + s * .075, y, z + .05), (.008, .12, .09), k['wood']); p.box((x, y + s * .06, z + .05), (.15, .008, .09), k['wood'])
        p.box((x, y, z + .01), (.15, .12, .01), k['wood'])
        for q in range(14): p.lathe([(0, -.015), (.015, 0), (0, .015)], pm['fruit'] if i % 2 else pm['date'], 7, (x + rng.uniform(-.055, .055), y + rng.uniform(-.04, .04), z + rng.uniform(.06, .10)), cap=False)
    bags(p, (-.65, -7.35, H(-.65, -7.35)), 2, 2, 2, .10, .2)
    for (x, y), v, r_ in (((.38, -7.35), 'gold', .4), ((-1.55, -5.35), 'gold', 1.2), ((1.35, -7.45), 'emerald', 2.2), ((-1.35, -7.0), 'gold', .3)): person(p, (x, y, H(x, y)), v, r_)
    p.growing(.2, .2)
    for i in range(50):
        x, y = rng.uniform(-5, 5), rng.uniform(-9.6, -3.1); s_ = rng.uniform(.012, .045)
        if abs(x) > .66 * abs(y) or math.hypot(x, y) > 9.8: continue
        p.rock((x, y, H(x, y) + s_ * .2), s_, k['cream'], 800 + i, 1, .3)
    # loose tufts of dry grass
    for i in range(420):
        x, y = rng.uniform(-5.6, 5.6), rng.uniform(-9.8, -2.9); ma = masks(np.array([x]), np.array([y]), 0)
        if abs(x) > .68 * abs(y) or math.hypot(x, y) > 9.85 or max(ma['road'][0], ma['field'][0], ma['pond'][0], ma['court'][0]) > .1: continue
        lf.growing(.3, .2); z = H(x, y); V, F = [], []
        for q in range(5):
            t = rng.uniform(0, TAU); L = rng.uniform(.05, .12); d = Vector((math.cos(t) * .5, math.sin(t) * .5, 1)); sd = Vector((-math.sin(t), math.cos(t), 0)) * .006; b = len(V); o = Vector((x, y, z))
            V += [tuple(o - sd), tuple(o + sd), tuple(o + d * L)]; F.append((b, b + 1, b + 2))
        lf.add(V, F, pm['leaf_l'] if i % 3 else pm['dry'])
    w = Mesh('farm_water'); w.growing(-.12, 3); w.add([(POND[0] - 1.3, POND[1] - .95, -.12), (POND[0] + 1.3, POND[1] - .95, -.12), (POND[0] + 1.3, POND[1] + .95, -.12), (POND[0] - 1.3, POND[1] + .95, -.12)], [(0, 1, 2, 3)], k['glass'])
    info = dict(road=[(float(a_[0]), float(a_[1]), H(a_[0], a_[1])) for a_ in ROAD])
    lamps = [(-1.75, -4.95, .55, 4.0), (-1.05, -5.25, .4, 1.8), (-2.55, -5.65, .4, 1.8), (.75, -6.6, .7, 2.5), (-.65, -7.0, .5, 2.0)]
    return dict(ground=g, props=p.make(), leaves=lf.make(), water=w.make(), lamps=lamps, info=info, height=height)


# =================================================================== THE SEAL
def plaza():
    """The heart of the island: the group's monogram seal, laid as a stone plaza.
    Same drawing as GG.seal in logo.js: the G in quartz white with its gold wave on
    deep emerald, inside a ring of five arcs, one per company."""
    k = mats(); p = Mesh('plaza'); R = R0 - .055
    stone = flat('plaza_stone', '#e9e4d8', .8, wear=.12); enamel = flat('enamel', '#075c42', .22, wear=.05)
    p.growing(0, -1)
    strat = strata_material('strata_p', 6.0, '#d9ccb2')
    V, F = [], []; n, nz = 120, 34
    for i in range(n):
        a = TAU * i / n
        for j in range(nz): V.append((R * math.cos(a), R * math.sin(a), .02 + (FLOOR - .02) * j / (nz - 1)))
    F = [(i * nz + j, i * nz + j + 1, ((i + 1) % n) * nz + j + 1, ((i + 1) % n) * nz + j) for i in range(n) for j in range(nz - 1)]
    p.add(V, [tuple(reversed(f)) for f in F], strat, True)
    p.lathe([(R, .02), (R, .10), (R - .03, .13), (R - .17, .13), (R - .19, .11)], stone, 120, cap=False)
    p.lathe([(R - .19, .11), (0, .11)], enamel, 120, cap=False)
    cols = ['#F1EDE3', '#E3D3B4', '#D6AFA2', '#98A0A1', '#8d8a5c']; r = R * .845; w = .064
    for i in range(5):
        a0 = math.radians(-90 - 36 + 4.5 + i * 72); a1 = a0 + math.radians(72 - 9); mt = flat('arc%d' % i, cols[i], .5, wear=.05)
        prof = [(r - w, .11), (r - w, .165), (r + w, .165), (r + w, .11)]
        p.lathe(prof, mt, 30, cap=False, arc=a1 - a0, start=a0, smooth=False)
        for a, q in ((a0, 1), (a1, -1)): p.add([(x * math.cos(a), x * math.sin(a), z) for x, z in prof], [(0, 1, 2, 3) if q > 0 else (3, 2, 1, 0)], mt)
    mark(p, T((0, 0, .105)), R * 1.10, .085, 'white', 'gold')
    return dict(props=p.make())


BUILD = dict(works=works, silica=silica, kaolin=kaolin, minerals=minerals, processors=processors, farm=farm)
ORDER = ['silica', 'kaolin', 'minerals', 'processors', 'farm']
# where the sun stands for each slice, seen from its own outside edge (all of them
# shine from the viewer's left in the opening view)
SUN_AZ = dict(works=-56, silica=-56, kaolin=-104, minerals=118, processors=62, farm=24)
SUN_EL = 27
