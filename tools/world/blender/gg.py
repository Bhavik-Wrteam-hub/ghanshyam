"""
GHANSHYAM GROUP world: shared Blender helpers.

Everything in the 3D world is built by script, so it can be rebuilt or changed
without opening Blender. This file holds the parts every scene uses:
  noise        gradient noise in numpy (vectorised, seeded)
  Mesh         a small mesh builder: boxes, cylinders, lathes, tubes, beams
  Mat          a small node-graph builder for procedural materials
  ground       one 72 degree slice of the island: top, rim and cut faces
  bake         ray-traced light and colour, baked to textures or to vertices

Units: the island has a radius of 10. Blender is Z up. A slice points along -Y
(the outside of the island), so a viewer standing outside sees +X on the right.
"""
import bpy, bmesh, math, os, random
import numpy as np
from mathutils import Vector, Matrix, Euler

TAU = math.tau
R0, R1 = 2.75, 10.0          # inner and outer radius of a slice
HALF = math.radians(36)      # half of one fifth of a circle
GAP = 0.09                   # width of the cut between two slices
SALT = -2.3                  # the level of the salt flat around the island
FLOOR = -2.75                # the bottom of every slice, just under the salt


# --------------------------------------------------------------------- colour
def hexc(h, a=1.0):
    """'#rrggbb' (sRGB) to linear RGBA."""
    h = h.lstrip('#')
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, a)


BRAND = dict(emerald='#0B7453', emerald_l='#0E8A63', emerald_d='#075C42',
             gold='#D9A21F', gold_l='#F1C845', gold_d='#BC8413', quartz='#F3F5F0')


# ---------------------------------------------------------------------- noise
class Noise:
    def __init__(self, seed=0):
        p = np.random.default_rng(seed).permutation(256)
        self.p = np.concatenate([p, p, p]).astype(np.int64)

    @staticmethod
    def _f(t): return t * t * t * (t * (t * 6 - 15) + 10)

    def n3(self, x, y, z):
        x, y, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float), np.asarray(z, float))
        xi, yi, zi = np.floor(x).astype(np.int64), np.floor(y).astype(np.int64), np.floor(z).astype(np.int64)
        xf, yf, zf = x - xi, y - yi, z - zi
        xi &= 255; yi &= 255; zi &= 255
        u, v, w = self._f(xf), self._f(yf), self._f(zf)
        p = self.p

        def grad(h, a, b, c):
            h = h & 15
            g = np.where(h < 8, a, b)
            k = np.where(h < 4, b, np.where((h == 12) | (h == 14), a, c))
            return np.where(h & 1, -g, g) + np.where(h & 2, -k, k)

        A = p[xi] + yi; B = p[xi + 1] + yi
        AA, AB, BA, BB = p[A] + zi, p[A + 1] + zi, p[B] + zi, p[B + 1] + zi
        L = lambda t, a, b: a + t * (b - a)
        return L(w,
                 L(v, L(u, grad(p[AA], xf, yf, zf), grad(p[BA], xf - 1, yf, zf)),
                   L(u, grad(p[AB], xf, yf - 1, zf), grad(p[BB], xf - 1, yf - 1, zf))),
                 L(v, L(u, grad(p[AA + 1], xf, yf, zf - 1), grad(p[BA + 1], xf - 1, yf, zf - 1)),
                   L(u, grad(p[AB + 1], xf, yf - 1, zf - 1), grad(p[BB + 1], xf - 1, yf - 1, zf - 1))))

    def n2(self, x, y): return self.n3(x, y, 0.37)

    def fbm(self, x, y, z=0.37, oct=5, lac=2.03, gain=0.5):
        s, a, t = 0.0, 1.0, 0.0
        for i in range(oct):
            s = s + a * self.n3(np.asarray(x) * lac ** i + 11.3 * i, np.asarray(y) * lac ** i - 7.1 * i, np.asarray(z) * lac ** i)
            t += a; a *= gain
        return s / t

    def ridge(self, x, y, z=0.37, oct=5, lac=2.1, gain=0.5):
        s, a, t = 0.0, 1.0, 0.0
        for i in range(oct):
            s = s + a * (1 - 2 * np.abs(self.n3(np.asarray(x) * lac ** i + 5.7 * i, np.asarray(y) * lac ** i + 3.9 * i, np.asarray(z) * lac ** i)))
            t += a; a *= gain
        return s / t


def smooth(e0, e1, x):
    t = np.clip((np.asarray(x, float) - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def lerp(a, b, t): return a + (b - a) * t


def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def smax(a, b, k): return -smin(-a, -b, k)


def seg_dist(x, y, pts):
    """Distance from points to a polyline, and how far along it (0..1)."""
    best = np.full(np.shape(x), 1e9); along = np.zeros(np.shape(x))
    pts = [np.asarray(p, float) for p in pts]
    lens = [np.linalg.norm(b - a) for a, b in zip(pts, pts[1:])]
    tot, run = sum(lens), 0.0
    for a, b, l in zip(pts, pts[1:], lens):
        d = b - a
        t = np.clip(((x - a[0]) * d[0] + (y - a[1]) * d[1]) / max(1e-9, d @ d), 0, 1)
        q = np.hypot(x - (a[0] + d[0] * t), y - (a[1] + d[1] * t))
        m = q < best
        best = np.where(m, q, best); along = np.where(m, (run + l * t) / tot, along)
        run += l
    return best, along


def curve_pts(pts, n=60):
    """A Catmull-Rom curve through the points, as n+1 points."""
    P = [np.asarray(p, float) for p in pts]
    P = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]
    out, segs = [], len(P) - 3
    for i in range(n + 1):
        f = i / n * segs; k = min(int(f), segs - 1); t = f - k
        a, b, c, d = P[k], P[k + 1], P[k + 2], P[k + 3]
        out.append(0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (-a + 3 * b - 3 * c + d) * t ** 3))
    return out


# ------------------------------------------------------------- scene and render
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    try:
        pr = bpy.context.preferences.addons['cycles'].preferences
        pr.compute_device_type = 'METAL'; pr.get_devices()
        for d in pr.devices: d.use = d.type == 'METAL'
        s.cycles.device = 'GPU'
    except Exception as e:
        print('GPU not available, using the processor:', e)
    s.render.use_persistent_data = True
    return s


def world_color(col, strength=1.0):
    s = bpy.context.scene
    w = s.world or bpy.data.worlds.new('w'); s.world = w
    w.use_nodes = True
    nt = w.node_tree; nt.nodes.clear()
    bg = nt.nodes.new('ShaderNodeBackground'); out = nt.nodes.new('ShaderNodeOutputWorld')
    bg.inputs[0].default_value = (*col[:3], 1); bg.inputs[1].default_value = strength
    nt.links.new(bg.outputs[0], out.inputs[0])
    return w


def world_gradient(zenith, horizon, ground, strength=1.0):
    s = bpy.context.scene
    w = s.world or bpy.data.worlds.new('w'); s.world = w
    w.use_nodes = True
    nt = w.node_tree; nt.nodes.clear()
    N = nt.nodes.new
    tc, sep, ramp = N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeValToRGB')
    mr = N('ShaderNodeMapRange'); bg = N('ShaderNodeBackground'); out = N('ShaderNodeOutputWorld')
    mr.inputs[1].default_value = -1; mr.inputs[2].default_value = 1
    e = ramp.color_ramp.elements
    e[0].position = 0.0; e[0].color = (*ground[:3], 1)
    e[1].position = 1.0; e[1].color = (*zenith[:3], 1)
    for p, c in ((0.495, ground), (0.505, horizon), (0.58, tuple(lerp(np.array(horizon[:3]), np.array(zenith[:3]), 0.45)))):
        x = e.new(p); x.color = (*c[:3], 1)
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs[2], mr.inputs[0])
    nt.links.new(mr.outputs[0], ramp.inputs[0]); nt.links.new(ramp.outputs[0], bg.inputs[0])
    bg.inputs[1].default_value = strength
    nt.links.new(bg.outputs[0], out.inputs[0])


def sun(az_deg, el_deg, strength=math.pi, color=(1, 1, 1), angle_deg=2.5, name='sun'):
    """A sun. Azimuth 0 shines from the viewer (-Y); 90 from the right (+X)."""
    l = bpy.data.lights.new(name, 'SUN'); l.energy = strength; l.color = color[:3]; l.angle = math.radians(angle_deg)
    o = bpy.data.objects.new(name, l); bpy.context.collection.objects.link(o)
    d = sun_dir(az_deg, el_deg)
    o.rotation_euler = Vector(d).to_track_quat('Z', 'Y').to_euler()
    return o


def sun_dir(az_deg, el_deg):
    a, e = math.radians(az_deg), math.radians(el_deg)
    return (math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))


def camera(pos, look, lens=60, dof=None, fstop=2.8):
    c = bpy.data.cameras.new('cam'); c.lens = lens
    o = bpy.data.objects.new('cam', c); bpy.context.collection.objects.link(o)
    o.location = pos
    o.rotation_euler = (Vector(look) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    if dof: c.dof.use_dof = True; c.dof.focus_distance = dof; c.dof.aperture_fstop = fstop
    bpy.context.scene.camera = o
    return o


def render(path, w=960, h=600, spp=48, look='AgX', exposure=0.0, transparent=False):
    s = bpy.context.scene
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100
    s.cycles.samples = spp; s.cycles.use_denoising = True
    s.render.film_transparent = transparent
    try: s.view_settings.view_transform = look
    except Exception: pass
    s.view_settings.exposure = exposure
    s.render.image_settings.file_format = 'PNG' if path.endswith('.png') else 'JPEG'
    if transparent: s.render.image_settings.color_mode = 'RGBA'
    s.render.filepath = path
    bpy.ops.render.render(write_still=True)


# ---------------------------------------------------------------- mesh building
class Mesh:
    """Collects quads and triangles with a material per part, then makes one object."""

    def __init__(self, name='mesh'):
        self.name = name; self.v = []; self.f = []; self.m = []; self.s = []; self.mats = []; self.grow = []
        self._g = (0.0, 0.0); self.M = Matrix.Identity(4)

    # each part can carry (delay, height): how it rises out of the ground
    def growing(self, delay, height): self._g = (delay, height); return self

    def at(self, loc=(0, 0, 0), rot=(0, 0, 0), scale=1.0):
        s = (scale,) * 3 if isinstance(scale, (int, float)) else scale
        self.M = Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((*s, 1))
        return self

    def push(self, M): old = self.M; self.M = old @ M; return old

    def _mat(self, mat):
        if mat not in self.mats: self.mats.append(mat)
        return self.mats.index(mat)

    def add(self, verts, faces, mat, smooth=False):
        b = len(self.v); M = self.M
        self.v += [tuple(M @ Vector(p)) for p in verts]
        self.grow += [self._g] * len(verts)
        flip = M.determinant() < 0
        self.f += [tuple(b + i for i in (reversed(q) if flip else q)) for q in faces]
        k = self._mat(mat)
        self.m += [k] * len(faces); self.s += [smooth] * len(faces)
        return self

    def box(self, c, size, mat, rot=None, bevel=0.0, taper=(1, 1)):
        """A box centred at c (z = its middle). bevel cuts its edges."""
        x, y, z = (s / 2 for s in size)
        R = Euler(rot).to_matrix() if rot else Matrix.Identity(3)
        C = Vector(c)
        if bevel <= 0:
            P = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z),
                 (-x * taper[0], -y * taper[1], z), (x * taper[0], -y * taper[1], z), (x * taper[0], y * taper[1], z), (-x * taper[0], y * taper[1], z)]
            F = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
        else:
            b = min(bevel, x * .49, y * .49, z * .49)
            P, F = [], []
            for sz in (-1, 1):
                tx, ty = (taper if sz > 0 else (1, 1))
                for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                    P += [(sx * (x - b) * tx, sy * y * ty, sz * (z - b)), (sx * x * tx, sy * (y - b) * ty, sz * (z - b)), (sx * (x - b) * tx, sy * (y - b) * ty, sz * z)]
            i = lambda s, c, k: s * 12 + (c % 4) * 3 + k     # k: 0 y-face, 1 x-face, 2 z-face
            F += [(i(0, 0, 2), i(0, 3, 2), i(0, 2, 2), i(0, 1, 2)), (i(1, 0, 2), i(1, 1, 2), i(1, 2, 2), i(1, 3, 2))]
            fk = [0, 1, 0, 1]
            for c0 in range(4):
                k = fk[c0]
                F.append((i(0, c0, k), i(0, c0 + 1, k), i(1, c0 + 1, k), i(1, c0, k)))                       # sides
                F.append((i(0, c0, 2), i(0, c0 + 1, 2), i(0, c0 + 1, k), i(0, c0, k)))                       # lower edges
                F.append((i(1, c0, k), i(1, c0 + 1, k), i(1, c0 + 1, 2), i(1, c0, 2)))                       # upper edges
                k0, k1 = (1, 0) if c0 % 2 == 0 else (0, 1)
                F.append((i(0, c0, k0), i(0, c0, k1), i(1, c0, k1), i(1, c0, k0)))                           # corners
                F.append((i(0, c0, k0), i(0, c0, 2), i(0, c0, k1))); F.append((i(1, c0, k0), i(1, c0, k1), i(1, c0, 2)))
        return self.add([tuple(C + R @ Vector(p)) for p in P], F, mat)

    def lathe(self, prof, mat, seg=24, c=(0, 0, 0), axis='z', cap=True, smooth=True, arc=TAU, start=0.0, mats=None):
        """Spin a profile [(radius, height), ...] round an axis."""
        full = abs(arc - TAU) < 1e-6
        n = seg if full else seg + 1
        P = []
        for r, z in prof:
            for k in range(n):
                a = start + arc * k / seg
                x, y = r * math.cos(a), r * math.sin(a)
                P.append({'z': (x, y, z), 'x': (z, x, y), 'y': (y, z, x)}[axis])
        P = [(p[0] + c[0], p[1] + c[1], p[2] + c[2]) for p in P]
        m = len(prof)
        for j in range(m - 1):
            F = []
            for k in range(seg):
                a, b = j * n + k, j * n + (k + 1) % n
                F.append((a, b, b + n, a + n))
            if j == 0: base = P
            mt = mats[j] if mats else mat
            if j == 0: self.add(P, F, mt, smooth); b0 = len(self.v) - len(P)
            else:
                self.f += [tuple(b0 + i for i in q) for q in F]; k_ = self._mat(mt); self.m += [k_] * len(F); self.s += [smooth] * len(F)
        if cap and full:
            for j, rev in ((0, True), (m - 1, False)):
                if prof[j][0] > 1e-5:
                    ring = [P[j * n + k] for k in range(n)]
                    self.add(ring, [tuple(reversed(range(n))) if rev else tuple(range(n))], (mats[0 if rev else -1] if mats else mat))
        return self

    def cyl(self, c, r, h, mat, seg=20, axis='z', r2=None, bevel=0.0, smooth=True):
        """A cylinder standing on c."""
        r2 = r if r2 is None else r2
        if bevel: prof = [(r - bevel, 0), (r, bevel), (r2, h - bevel), (r2 - bevel, h)]
        else: prof = [(r, 0), (r2, h)]
        return self.lathe(prof, mat, seg, c, axis, smooth=smooth)

    def tube(self, pts, r, mat, seg=8, caps=True, smooth=True, radii=None):
        """A round pipe through the points."""
        P = [Vector(p) for p in pts]; V, F = [], []
        up = Vector((0, 0, 1)); prev = None
        for i, p in enumerate(P):
            t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
            if prev is None:
                a = t.cross(up)
                if a.length < 1e-3: a = t.cross(Vector((1, 0, 0)))
                a.normalize()
            else:
                a = (prev - t * prev.dot(t)).normalized()
            prev = a; b = t.cross(a)
            rr = radii[i] if radii is not None else r
            V += [tuple(p + a * (rr * math.cos(TAU * k / seg)) + b * (rr * math.sin(TAU * k / seg))) for k in range(seg)]
        for i in range(len(P) - 1):
            for k in range(seg):
                q, w = i * seg + k, i * seg + (k + 1) % seg
                F.append((q, w, w + seg, q + seg))
        if caps: F += [tuple(reversed(range(seg))), tuple(range((len(P) - 1) * seg, len(P) * seg))]
        return self.add(V, F, mat, smooth)

    def beam(self, a, b, w, mat, h=None, roll=0.0):
        """A square beam from a to b."""
        a, b = Vector(a), Vector(b); d = b - a; L = d.length
        if L < 1e-6: return self
        q = d.to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(roll, 4, 'Z')
        old = self.push(Matrix.Translation((a + b) / 2) @ q)
        self.box((0, 0, 0), (w, h or w, L), mat); self.M = old
        return self

    def truss(self, a, b, w, h, n, r, mat):
        """A lattice girder from a to b."""
        a, b = Vector(a), Vector(b); t = (b - a).normalized()
        side = t.cross(Vector((0, 0, 1))).normalized() * (w / 2); up = side.cross(t).normalized() * h
        if up.z < 0: up = -up
        c = [(-side), side, side + up, -side + up]
        for o in c: self.beam(a + o, b + o, r, mat)
        for i in range(n):
            p, q = a.lerp(b, i / n), a.lerp(b, (i + 1) / n)
            s = i % 2
            self.beam((p if s else q) + c[0], (q if s else p) + c[3], r * .7, mat)
            self.beam((p if s else q) + c[1], (q if s else p) + c[2], r * .7, mat)
            self.beam(q + c[0], q + c[1], r * .7, mat); self.beam(q + c[3], q + c[2], r * .7, mat)
            self.beam(q + c[0], q + c[3], r * .7, mat); self.beam(q + c[1], q + c[2], r * .7, mat)
        return self

    def rail(self, pts, mat, h=0.16, r=0.009, step=0.22, z=0.0):
        """A handrail along the points."""
        P = [Vector(p) for p in pts]
        for a, b in zip(P, P[1:]):
            L = (b - a).length; n = max(1, round(L / step)); u = Vector((0, 0, 1))
            for k in (1.0, .55): self.beam(a + u * h * k, b + u * h * k, r * 1.6, mat)
            for i in range(n + 1): p = a.lerp(b, i / n); self.beam(p, p + u * h, r * 1.6, mat)
        return self

    def rock(self, c, size, mat, seed=0, sub=2, rough=0.28, flat=0.0, smooth=False, squash=(1, 1, 1), noise_scale=1.4):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
        N = Noise(seed); V = np.array([v.co for v in bm.verts])
        d = 1 + rough * 1.6 * N.fbm(V[:, 0] * noise_scale + seed, V[:, 1] * noise_scale, V[:, 2] * noise_scale, oct=3)
        # flat cuts, the way broken stone looks
        rng = np.random.default_rng(seed + 9)
        V = V * d[:, None]
        for _ in range(int(7 * (rough > 0))):
            n = rng.normal(size=3); n /= np.linalg.norm(n); lim = 0.72 + rng.random() * 0.2
            k = V @ n; V = V - np.outer(np.maximum(0, k - lim), n) * 0.92
        V = V * np.array(squash) * size + np.array(c)
        F = [tuple(v.index for v in f.verts) for f in bm.faces]; bm.free()
        return self.add([tuple(p) for p in V], F, mat, smooth)

    def make(self, coll=None, smooth_angle=None):
        me = bpy.data.meshes.new(self.name)
        me.from_pydata(self.v, [], self.f)
        for m in self.mats: me.materials.append(m)
        me.polygons.foreach_set('material_index', self.m)
        me.polygons.foreach_set('use_smooth', self.s)
        uv = me.uv_layers.new(name='UVMap'); g = me.uv_layers.new(name='grow')
        li = np.empty(len(me.loops), np.int64); me.loops.foreach_get('vertex_index', li)
        G = np.array(self.grow, np.float32).reshape(-1, 2)
        g.data.foreach_set('uv', G[li].ravel())
        me.validate(); me.update()
        o = bpy.data.objects.new(self.name, me)
        (coll or bpy.context.collection).objects.link(o)
        return o


# ------------------------------------------------------ the logo as solid shapes
def path_loops(d, step=10.0):
    """An SVG path (M L H V C A Z) as closed loops of points, y pointing up."""
    import re
    tok = re.findall(r'[MLHVCAZ]|-?\d*\.?\d+(?:e-?\d+)?', d); i = 0; loops = []; cur = None; x = y = 0.0; cmd = None
    num = lambda: float(tok[i])
    while i < len(tok):
        if tok[i].isalpha(): cmd = tok[i]; i += 1
        if cmd == 'Z': 
            if cur: loops.append(cur); cur = None
            continue
        g = lambda k: [float(q) for q in tok[i:i + k]]
        if cmd == 'M': x, y = g(2); i += 2; cur = [(x, y)]; cmd = 'L'
        elif cmd == 'L': x, y = g(2); i += 2; cur.append((x, y))
        elif cmd == 'H': x = g(1)[0]; i += 1; cur.append((x, y))
        elif cmd == 'V': y = g(1)[0]; i += 1; cur.append((x, y))
        elif cmd == 'C':
            a, b, c, e, f, h = g(6); i += 6; L = math.hypot(f - x, h - y); n = max(3, int(L / step))
            for k in range(1, n + 1):
                t = k / n; u = 1 - t
                cur.append((u**3 * x + 3 * u * u * t * a + 3 * u * t * t * c + t**3 * f, u**3 * y + 3 * u * u * t * b + 3 * u * t * t * e + t**3 * h))
            x, y = f, h
        elif cmd == 'A':
            r, _, _, large, sweep, f, h = g(7); i += 7
            dx, dy = (x - f) / 2, (y - h) / 2; q = math.hypot(dx, dy); r = max(r, q)
            k = math.sqrt(max(0, r * r / (q * q) - 1)) * (-1 if large == sweep else 1)
            cx, cy = k * dy + (x + f) / 2, -k * dx + (y + h) / 2
            a0, a1 = math.atan2(y - cy, x - cx), math.atan2(h - cy, f - cx); da = a1 - a0
            if sweep and da < 0: da += TAU
            if not sweep and da > 0: da -= TAU
            n = max(6, int(abs(da) * r / step))
            cur += [(cx + r * math.cos(a0 + da * k / n), cy + r * math.sin(a0 + da * k / n)) for k in range(1, n + 1)]
            x, y = f, h
    return [[(a, -b) for a, b in l] for l in loops]


def logo_paths():
    """The approved logo's outlines, read from the website's own logo file."""
    import re
    src = open(os.path.join(os.path.dirname(__file__), '../../../ghanshyam-group/assets/js/core/logo.js')).read()
    return {k: re.search(r"var %s = '([^']+)'" % k, src).group(1) for k in ('BODY', 'WAVE', 'WORD', 'PEAKS')}


def solid(loops, depth, bevel=0.0, scale=1.0, centre=(0, 0)):
    """Closed loops as a solid: (vertices, faces), lying in XY, standing on z = 0."""
    c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = depth / 2; c.bevel_depth = bevel; c.bevel_resolution = 1
    for l in loops:
        if len(l) > 1 and math.hypot(l[0][0] - l[-1][0], l[0][1] - l[-1][1]) < 1e-3: l = l[:-1]
        sp = c.splines.new('POLY'); sp.points.add(len(l) - 1); sp.use_cyclic_u = True
        for q, (a, b) in zip(sp.points, l): q.co = ((a - centre[0]) * scale, (b - centre[1]) * scale, 0, 1)
    o = bpy.data.objects.new('t', c); bpy.context.collection.objects.link(o)
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    V = [(v.co.x, v.co.y, v.co.z + depth / 2) for v in me.vertices]; F = [tuple(p.vertices) for p in me.polygons]
    bpy.data.objects.remove(o); bpy.data.curves.remove(c); bpy.data.meshes.remove(me)
    return V, F


# -------------------------------------------------------- procedural materials
class Mat:
    """A tiny node-graph language, so materials read like formulas."""

    def __init__(self, name, rough=0.85, metal=0.0):
        self.m = bpy.data.materials.new(name); self.m.use_nodes = True
        nt = self.nt = self.m.node_tree; nt.nodes.clear()
        self.out = nt.nodes.new('ShaderNodeOutputMaterial')
        self.b = nt.nodes.new('ShaderNodeBsdfPrincipled')
        nt.links.new(self.b.outputs[0], self.out.inputs[0])
        self.b.inputs['Roughness'].default_value = rough; self.b.inputs['Metallic'].default_value = metal
        self.b.inputs['Specular IOR Level'].default_value = 0.3
        g = nt.nodes.new('ShaderNodeNewGeometry'); self.P = g.outputs['Position']; self.N = g.outputs['Normal']; self.G = g
        s = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(self.P, s.inputs[0]); self.x, self.y, self.z = s.outputs
        s2 = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(self.N, s2.inputs[0]); self.nz = s2.outputs[2]

    def _in(self, sock, v):
        if v is None: return
        if hasattr(v, 'links') or isinstance(v, bpy.types.NodeSocket): self.nt.links.new(v, sock)
        elif isinstance(v, (tuple, list)) and hasattr(sock, 'default_value') and hasattr(sock.default_value, '__len__'):
            n = len(sock.default_value); sock.default_value = tuple(v[:n]) if len(v) >= n else (*v, *([1] * (n - len(v))))
        elif isinstance(v, str): self._in(sock, hexc(v))
        else: sock.default_value = v

    def math(self, op, a, b=None, c=None, clamp=False):
        n = self.nt.nodes.new('ShaderNodeMath'); n.operation = op; n.use_clamp = clamp
        for i, v in enumerate((a, b, c)): self._in(n.inputs[i], v)
        return n.outputs[0]

    def add(self, a, b): return self.math('ADD', a, b)
    def sub(self, a, b): return self.math('SUBTRACT', a, b)
    def mul(self, a, b): return self.math('MULTIPLY', a, b)
    def pow(self, a, b): return self.math('POWER', a, b)

    def vec(self, sx=1, sy=1, sz=1, src=None):
        n = self.nt.nodes.new('ShaderNodeMapping'); self._in(n.inputs[0], src or self.P); n.inputs['Scale'].default_value = (sx, sy, sz)
        return n.outputs[0]

    def noise(self, scale=1, detail=6, rough=0.55, dist=0.0, vec=None, seed=0.0):
        n = self.nt.nodes.new('ShaderNodeTexNoise')
        n.noise_dimensions = '4D'
        self._in(n.inputs['Vector'], vec or self.P); n.inputs['W'].default_value = seed
        n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
        n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = dist
        return n.outputs[0]

    def voro(self, scale=1, feature='F1', vec=None, rand=1.0, out='Distance'):
        n = self.nt.nodes.new('ShaderNodeTexVoronoi'); n.feature = feature
        self._in(n.inputs['Vector'], vec or self.P); n.inputs['Scale'].default_value = scale; n.inputs['Randomness'].default_value = rand
        return n.outputs[out]

    def ramp(self, fac, stops, interp='LINEAR'):
        n = self.nt.nodes.new('ShaderNodeValToRGB'); self._in(n.inputs[0], fac); n.color_ramp.interpolation = interp
        e = n.color_ramp.elements
        while len(e) > 1: e.remove(e[-1])
        for i, (p, c) in enumerate(stops):
            c = hexc(c) if isinstance(c, str) else ((c, c, c, 1) if isinstance(c, (int, float)) else c)
            x = e[0] if i == 0 else e.new(p); x.position = p; x.color = c
        return n.outputs[0]

    def rng(self, v, a, b, c=0.0, d=1.0, smooth=False):
        n = self.nt.nodes.new('ShaderNodeMapRange'); n.clamp = True
        if smooth: n.interpolation_type = 'SMOOTHSTEP'
        for i, q in enumerate((v, a, b, c, d)): self._in(n.inputs[i], q)
        return n.outputs[0]

    def mix(self, f, a, b, mode='MIX'):
        n = self.nt.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; n.blend_type = mode; n.clamp_factor = True
        i = [s for s in n.inputs if s.enabled]
        self._in(i[0], f); self._in(i[1], a); self._in(i[2], b)
        return [s for s in n.outputs if s.enabled][0]

    def attr(self, name, out='Fac'):
        n = self.nt.nodes.new('ShaderNodeAttribute'); n.attribute_name = name; return n.outputs[out]

    def bump(self, h, strength=0.5, dist=0.05):
        n = self.nt.nodes.new('ShaderNodeBump'); self._in(n.inputs['Height'], h)
        n.inputs['Strength'].default_value = strength; n.inputs['Distance'].default_value = dist
        self.nt.links.new(n.outputs[0], self.b.inputs['Normal']); return self

    def color(self, c): self._in(self.b.inputs['Base Color'], c); return self
    def rough(self, r): self._in(self.b.inputs['Roughness'], r); return self
    def emit(self, c, s=1.0): self._in(self.b.inputs['Emission Color'], c); self.b.inputs['Emission Strength'].default_value = s; return self


def flat(name, col, rough=0.6, metal=0.0, wear=0.12, emit=None):
    """A painted or cast surface with a little wear, so nothing looks plastic."""
    m = Mat(name, rough, metal)
    n = m.noise(9, 5, 0.6); n2 = m.noise(38, 3, 0.6, seed=3)
    dark = m.mix(m.rng(n, 0.35, 0.75, 0, wear * 1.6), col, '#3a352c', 'MULTIPLY')
    m.color(m.mix(m.rng(n2, 0.55, 0.8, 0, wear), dark, '#ffffff', 'SOFT_LIGHT'))
    if emit: m.emit(col, emit)
    return m.m


# ---------------------------------------------------- one slice of the ground
STRATA = [  # depth of each layer's top below the surface, colour, how far it stands out
    (0.00, '#c9b189', 0.030), (0.13, '#c98f52', -0.045), (0.27, '#f7f3ea', 0.070), (0.74, '#d8a457', -0.050),
    (0.86, '#ecdcbb', 0.050), (1.26, '#a9573a', -0.060), (1.38, '#d8a392', 0.060), (1.80, '#6f6d76', -0.050),
    (1.94, '#9ba4a7', 0.055), (3.60, '#7c8587', 0.03)]


def ledge(d):
    """How far the rock stands out at depth d, with soft edges between layers."""
    out = np.zeros(np.shape(d))
    for (a, _, k), nxt in zip(STRATA, STRATA[1:] + [(9, '', 0)]):
        out = out + k * smooth(a - 0.025, a + 0.025, d) * (1 - smooth(nxt[0] - 0.025, nxt[0] + 0.025, d))
    return out


def dip(x, y):
    """The layers are not level: they tilt and roll a little, the same for every slice."""
    return 0.10 * np.sin(x * 0.42 + 0.6) + 0.07 * np.sin(y * 0.55 + x * 0.2) + 0.03 * np.sin(x * 1.7 + 2.0)


def half_angle(r): return HALF - np.arcsin(np.clip(GAP / 2 / np.asarray(r, float), 0, 1))


def ground(name, height, mat_top, mat_side, masks=None, nr=170, na=230, nz=46, grow=0.0, seed=1, rim_rough=0.05, dent=None):
    """One slice of the island as a single closed skin.
    height(x, y) gives the surface; masks(x, y, z) returns {attribute: values} for the materials."""
    N = Noise(seed)
    rs = np.linspace(R0, R1, nr); ts = np.linspace(-1, 1, na)
    A = ts[None, :] * half_angle(rs)[:, None]; RR = np.repeat(rs[:, None], na, 1)
    # the outer edge is broken, not turned on a lathe
    edge = smooth(R1 - 0.5, R1, RR) * rim_rough * (N.n2(A * 14, 3.3) * 1.0 + N.n2(A * 45, 9.1) * 0.6)
    RR = RR + edge
    X, Y = RR * np.sin(A), -RR * np.cos(A)
    Z = height(X, Y)
    V = [np.stack([X, Y, Z], -1).reshape(-1, 3)]
    uvW = 12.8                                               # world units across the texture
    top_h = 7.95 / uvW
    UV = [np.stack([X / uvW + 0.5, (Y + 10.12) / uvW], -1).reshape(-1, 2)]
    kind = [np.zeros(nr * na)]
    idx = lambda i, j: i * na + j
    F = [(idx(i, j), idx(i, j + 1), idx(i + 1, j + 1), idx(i + 1, j)) for i in range(nr - 1) for j in range(na - 1)]
    F = [tuple(reversed(f)) for f in F]; M = [0] * len(F)
    base = nr * na

    def wall(loop, normal, u0, u1, v0, v1, amp, dent=None):
        """A wall hanging from the surface points in loop down to FLOOR."""
        nonlocal base
        P = V[0][loop]; n = len(loop)
        k = np.linspace(0, 1, nz) ** 1.0
        zz = P[:, 2][:, None] + (FLOOR - P[:, 2][:, None]) * k[None, :]
        px = np.repeat(P[:, 0][:, None], nz, 1); py = np.repeat(P[:, 1][:, None], nz, 1)
        depth = -(zz - dip(px, py))
        s = np.linspace(0, 1, n)
        rock = N.fbm(px * 1.5, py * 1.5, zz * 2.6, oct=4) * 0.13 + N.ridge(px * 3.1, py * 3.1, zz * 6.5, oct=3) * 0.030 + N.n3(px * 9, py * 9, zz * 16) * 0.014
        d = (ledge(depth) + rock) * amp * smooth(0, 0.08, k)[None, :]
        if dent is not None: d = d + dent(px, py, zz)
        nx, ny = normal(P)
        W = np.stack([px + nx[:, None] * d, py + ny[:, None] * d, zz], -1).reshape(-1, 3)
        V.append(W)
        # texture: straight strips under the top's picture
        zn = np.clip((zz - FLOOR) / (3.2 - FLOOR), 0, 1)
        UV.append(np.stack([np.repeat((u0 + (u1 - u0) * s)[:, None], nz, 1), v0 + (v1 - v0) * zn], -1).reshape(-1, 2))
        kind.append(np.ones(n * nz))
        q = lambda i, j: base + i * nz + j
        for i in range(n - 1):
            for j in range(nz - 1):
                F.append((q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j))); M.append(1)
        base += n * nz

    rim = np.array([idx(nr - 1, j) for j in range(na)])
    left = np.array([idx(i, 0) for i in range(nr)]); right = np.array([idx(i, na - 1) for i in range(nr)][::-1])
    inner = np.array([idx(0, j) for j in range(na)][::-1])
    rad = lambda P: (P[:, 0] / np.hypot(P[:, 0], P[:, 1]), P[:, 1] / np.hypot(P[:, 0], P[:, 1]))
    c, s = math.cos(HALF), math.sin(HALF)
    v = top_h + 0.006
    # tall slices need tall strips: 2.75 below and up to 3.2 above the surface
    wall(rim, rad, 0.004, 0.996, v, v + 0.215, 1.0, dent)
    wall(left, lambda P: (np.full(len(P), -c), np.full(len(P), -s)), 0.004, 0.497, v + 0.221, 0.996, 0.30)
    wall(right, lambda P: (np.full(len(P), c), np.full(len(P), -s)), 0.503, 0.996, v + 0.221, 0.996, 0.30)
    wall(inner, lambda P: tuple(-q for q in rad(P)), 0.76, 0.99, top_h - 0.20, top_h - 0.02, 0.3)

    VV, UU, K = np.concatenate(V), np.concatenate(UV), np.concatenate(kind)
    me = bpy.data.meshes.new(name); me.from_pydata(VV.tolist(), [], F)
    me.materials.append(mat_top); me.materials.append(mat_side)
    me.polygons.foreach_set('material_index', M); me.polygons.foreach_set('use_smooth', [True] * len(F))
    li = np.empty(len(me.loops), np.int64); me.loops.foreach_get('vertex_index', li)
    me.uv_layers.new(name='UVMap').data.foreach_set('uv', UU[li].astype(np.float32).ravel())
    g = me.uv_layers.new(name='grow'); g.data.foreach_set('uv', np.tile(np.array([grow, -1], np.float32), len(li)))
    for key, val in (masks(VV[:, 0], VV[:, 1], VV[:, 2]) if masks else {}).items():
        a = me.attributes.new(key, 'FLOAT', 'POINT'); a.data.foreach_set('value', np.asarray(val, np.float32) * np.where(K > .5, 0, 1))
    me.validate(); me.update()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    return o


def strata_material(name='strata', seed=0.0, soil='#c9b189', above=None, over=None):
    """The cut faces: the same layers run through all five slices. One ground.
    soil is this company's own top layer; above(m) colours rock that stands
    higher than the ground, so a cut quarry wall shows its own bands."""
    m = Mat(name, 0.92)
    S = lambda v: m.math('SINE', v)
    d = m.add(m.mul(S(m.add(m.mul(m.x, 0.42), 0.6)), 0.10), m.add(m.mul(S(m.add(m.mul(m.y, 0.55), m.mul(m.x, 0.2))), 0.07), m.mul(S(m.add(m.mul(m.x, 1.7), 2.0)), 0.03)))
    wob = m.mul(m.sub(m.noise(1.3, 5, 0.6, vec=m.vec(1, 1, 1.6)), 0.5), 0.13)
    fine = m.mul(m.sub(m.noise(9, 4, 0.65), 0.5), 0.030)
    depth = m.add(m.sub(d, m.z), m.add(wob, fine))
    top = 3.6
    stops = []
    for i, (a, col, _) in enumerate(STRATA[:-1]):
        nx = STRATA[i + 1][0]
        stops += [(min(1, (a + 0.008) / top), soil if i == 0 else col), (min(1, (nx - 0.008) / top), soil if i == 0 else col)]
    col = m.ramp(m.math('DIVIDE', depth, top), stops)
    if above:
        col = m.mix(m.rng(m.sub(m.z, m.add(d, wob)), -0.05, 0.02), col, above(m))
    # bedding: many thin lines, each fading in and out along the wall
    fade = m.rng(m.noise(0.9, 3, 0.6, seed=7.7), 0.30, 0.70)
    lam = m.noise(1.0, 2, 0.75, vec=m.vec(0.35, 0.35, 34), seed=seed)
    lam2 = m.noise(1.0, 2, 0.8, vec=m.vec(0.7, 0.7, 90), seed=seed + 3)
    col = m.mix(m.mul(m.rng(lam, 0.52, 0.66), m.add(0.18, m.mul(fade, 0.42))), col, '#8d5f3b', 'MULTIPLY')
    col = m.mix(m.mul(m.rng(lam, 0.46, 0.34), 0.45), col, '#fffaf0', 'SOFT_LIGHT')
    col = m.mix(m.mul(m.rng(lam2, 0.54, 0.70), 0.22), col, '#5d4a3c', 'MULTIPLY')
    # iron stains washed down the face, and dust
    stain = m.noise(2.2, 6, 0.68, vec=m.vec(1, 1, 0.22), dist=0.4, seed=4.2 + seed)
    col = m.mix(m.rng(stain, 0.56, 0.80, 0, 0.42), col, '#b06c3d', 'MULTIPLY')
    pale = m.noise(3.4, 6, 0.7, seed=12 + seed)
    col = m.mix(m.rng(pale, 0.58, 0.80, 0, 0.35), col, '#fbf5e8')
    if over: col = over(m, col)
    grit = m.noise(60, 4, 0.75, seed=9)
    col = m.mix(0.34, col, m.ramp(grit, [(0.3, '#6a6156'), (0.7, '#ffffff')]), 'SOFT_LIGHT')
    m.color(col)
    chunk = m.noise(6.5, 8, 0.66, vec=m.vec(1, 1, 2.2), dist=0.25)
    h = m.add(chunk, m.add(m.mul(lam, 0.75), m.add(m.mul(lam2, 0.35), m.mul(grit, 0.18))))
    m.bump(h, 0.85, 0.055)
    return m.m


# ----------------------------------------------------------------------- baking
def _image(name, size, data=True):
    im = bpy.data.images.new(name, size, size, alpha=False, float_buffer=True)
    im.colorspace_settings.name = 'Non-Color' if data else 'Linear Rec.709'
    return im


def _target(o, im):
    for m in o.data.materials:
        nt = m.node_tree
        n = nt.nodes.get('BAKE') or nt.nodes.new('ShaderNodeTexImage'); n.name = 'BAKE'
        n.image = im; nt.nodes.active = n
        for q in nt.nodes: q.select = q == n


def _only(o):
    bpy.context.view_layer.update()
    for q in bpy.context.view_layer.objects:
        if q: q.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active = o


def bake_pixels(o, kind, size, spp, filt=None, margin=8):
    im = _image('b_' + o.name + kind, size); _target(o, im); _only(o)
    s = bpy.context.scene; s.cycles.samples = spp; s.render.bake.margin = margin; s.render.bake.margin_type = 'EXTEND'
    o.data.uv_layers.active = o.data.uv_layers['UVMap']
    kw = dict(type=kind, margin=margin, use_clear=True)
    if filt: kw['pass_filter'] = filt
    bpy.ops.object.bake(**kw)
    px = np.empty(size * size * 4, np.float32); im.pixels.foreach_get(px)
    bpy.data.images.remove(im)
    return px.reshape(size, size, 4)[:, :, :3]


def bake_vertices(o, kind, spp, filt=None):
    me = o.data
    a = me.color_attributes.get('bk') or me.color_attributes.new('bk', 'FLOAT_COLOR', 'POINT')
    me.color_attributes.active_color = a; _only(o)
    s = bpy.context.scene; s.cycles.samples = spp
    kw = dict(type=kind, target='VERTEX_COLORS')
    if filt: kw['pass_filter'] = filt
    bpy.ops.object.bake(**kw)
    v = np.empty(len(me.vertices) * 4, np.float32); me.color_attributes['bk'].data.foreach_get('color', v)
    return v.reshape(-1, 4)[:, :3]


def to_srgb(x):
    x = np.clip(x, 0, 1)
    return np.where(x <= 0.0031308, x * 12.92, 1.055 * np.power(x, 1 / 2.4) - 0.055)


def save_rgb(path, arr):
    """Write an 8 bit PNG (values already in display space, first row at the bottom)."""
    h, w, _ = arr.shape
    im = bpy.data.images.new('save', w, h, alpha=False, float_buffer=False)
    im.colorspace_settings.name = 'Non-Color'
    px = np.ones((h, w, 4), np.float32); px[:, :, :3] = np.clip(arr, 0, 1)
    im.pixels.foreach_set(px.ravel()); im.filepath_raw = path; im.file_format = 'PNG'; im.save()
    bpy.data.images.remove(im)


def denoise_soft(a, k=1):
    """A light 3x3 clean-up for sampled light."""
    for _ in range(k):
        b = a.copy()
        b[1:-1, 1:-1] = (a[1:-1, 1:-1] * 4 + a[:-2, 1:-1] * 2 + a[2:, 1:-1] * 2 + a[1:-1, :-2] * 2 + a[1:-1, 2:] * 2
                         + a[:-2, :-2] + a[:-2, 2:] + a[2:, :-2] + a[2:, 2:]) / 16
        a = b
    return a


def lum(a): return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722


def decimate(o, ratio):
    _only(o)
    m = o.modifiers.new('d', 'DECIMATE'); m.ratio = ratio; m.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier='d')


def unwrap(o, margin=0.004, angle=66):
    _only(o); o.data.uv_layers.active = o.data.uv_layers['UVMap']
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(angle), island_margin=margin, scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT')
    try: bpy.ops.uv.pack_islands(margin=margin, rotate=True, scale=True)
    except Exception as e: print('pack:', e)
    bpy.ops.object.mode_set(mode='OBJECT')
