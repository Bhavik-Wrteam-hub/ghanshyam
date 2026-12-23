"""
Bakes one slice of the island for the browser.
    blender -b --factory-startup -P bake.py -- <slice|plaza|parts> <output folder> [draft]

What is baked, and why it stays relightable:
  colour   the bare colour of every surface, with no light in it
  light    R = light from an even white sky, G = sunlight (with bounce), B = lamps
The website multiplies the two and tints each light on its own, so the same
files give dawn, noon, sunset and night with real, ray-traced shadows.
The land gets textures. Everything standing on it carries colour and light on
its own corners, so it needs no textures at all.
"""
import sys, os, time, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gg import *
from gg import _only as only
import props, slices

argv = sys.argv[sys.argv.index('--') + 1:]
NAME, OUT = argv[0], argv[1]; DRAFT = len(argv) > 2 and argv[2] == 'draft'
SIZE = 1024 if DRAFT else 2048
SPP = dict(sky=24, sun=24, lamp=32) if DRAFT else dict(sky=110, sun=72, lamp=120)
VSPP = dict(sky=48, sun=40, lamp=64) if DRAFT else dict(sky=200, sun=128, lamp=220)
os.makedirs(OUT, exist_ok=True)
T0 = time.time()
def log(*a): print('BAKE', NAME, round(time.time() - T0, 1), *a, flush=True)

GLOSS = dict(b_pale=.12, b_pink=.12, mark_e=.62, mark_g=.66, emerald=.62, emerald_d=.5, gold=.66, gold_d=.5, white=.42, cream=.2, steel=.6, steel_d=.4, steel_l=.8, dark=.3, rubber=.1, glass=1.0, window=.6, lamp=.2, enamel=.95,
             plaza_stone=.35, frond=.32, leaf=.25, fruit=.6, date=.55, feldspar=.35, milk_quartz=.55, concrete=.08)
DIRECT = {'DIRECT', 'INDIRECT'}


def split_long(o, L):
    """Cut long edges, so light baked on corners has enough of them."""
    bm = bmesh.new(); bm.from_mesh(o.data)
    for _ in range(5):
        e = [q for q in bm.edges if q.calc_length() > L and max((f.calc_area() for f in q.link_faces), default=0) > L * L * .30]
        if not e: break
        bmesh.ops.subdivide_edges(bm, edges=e, cuts=1, use_grid_fill=True)
    bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(o.data); bm.free(); o.data.update()


def leaves_up(o):
    """Leaves all face the sky, with softened normals: plants light evenly."""
    bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update()
    fl = [f for f in bm.faces if f.normal.z < 0 and len(f.verts) != 0]
    keep = [f for f in fl if o.data.materials[f.material_index].name.split('.')[0] in ('frond', 'leaf_l', 'leaf', 'dry')]
    bmesh.ops.reverse_faces(bm, faces=keep); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(o.data); bm.free(); o.data.update()
    me = o.data; n = np.empty(len(me.loops) * 3, np.float32); me.corner_normals.foreach_get('vector', n); n = n.reshape(-1, 3)
    n = n * .55 + np.array([0, 0, .75]); n /= np.linalg.norm(n, axis=1, keepdims=True)
    me.normals_split_custom_set([tuple(v) for v in n])


def corners(o, kind, spp, filt=None):
    me = o.data; a = me.color_attributes.get('bk') or me.color_attributes.new('bk', 'FLOAT_COLOR', 'CORNER')
    me.color_attributes.active_color = a; me.color_attributes.render_color_index = me.color_attributes.active_color_index
    only(o)
    bpy.context.scene.cycles.samples = spp
    kw = dict(type=kind, target='VERTEX_COLORS')
    if filt: kw['pass_filter'] = filt
    bpy.ops.object.bake(**kw)
    v = np.empty(len(me.loops) * 4, np.float32); me.color_attributes['bk'].data.foreach_get('color', v)
    return v.reshape(-1, 4)[:, :3].copy()


def emitters(on):
    for m in bpy.data.materials:
        if m.name.split('.')[0] in ('lamp', 'window') and m.node_tree:
            for n in m.node_tree.nodes:
                if n.type == 'BSDF_PRINCIPLED': n.inputs['Emission Strength'].default_value = (5.0 if m.name.startswith('lamp') else 2.2) if on else 0


def take_marks(o):
    """The logos painted on walls become an object of their own that casts no shadow."""
    mi = [i for i, m in enumerate(o.data.materials) if m.name.startswith('mark_')]
    if not mi or not any(f.material_index in mi for f in o.data.polygons): return None
    q = o.copy(); q.data = o.data.copy(); bpy.context.collection.objects.link(q)
    for ob, keep in ((o, False), (q, True)):
        bm = bmesh.new(); bm.from_mesh(ob.data)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if (f.material_index in mi) != keep], context='FACES'); bm.to_mesh(ob.data); bm.free(); ob.data.update()
    q.visible_shadow = q.visible_diffuse = q.visible_glossy = q.visible_transmission = False
    return q


def marks_like_the_wall(q, save):
    """Every corner of a logo takes the light of the wall right behind it, evenly spread."""
    from mathutils import kdtree
    S = save['props']; key = np.round(S['position'], 4); _, first = np.unique(key, axis=0, return_index=True); tree = kdtree.KDTree(len(first))
    for i in first: tree.insert(S['position'][i].tolist(), int(i))
    tree.balance(); col = corners(q, 'DIFFUSE', 1, {'COLOR'}); gloss, _, _ = face_info(q); A = arrays(q, {}); L = np.zeros((len(col), 3), np.float32); seen = {}
    for c, (p, n) in enumerate(zip(A['position'], A['normal'])):
        k = tuple(np.round(p, 4))
        if k not in seen:
            w = 0; s = np.zeros(3)
            for _, i, d in tree.find_range(p.tolist(), .20):
                if S['normal'][i] @ n > .35 or d < .03: g = math.exp(-(d / .10) ** 2); w += g; s += S['light'][i] * g
            seen[k] = s / w if w > 1e-6 else S['light'][tree.find(p.tolist())[1]]
        L[c] = seen[k]
    A['albedo'] = np.concatenate([to_srgb(col), gloss[:, None]], 1).astype(np.float32); A['light'] = L; base = len(S['position'])
    for a in S: S[a] = np.concatenate([S[a], A[a] + base if a == 'index' else A[a]]).astype(S[a].dtype)
    log('marks', len(A['index']) // 3, 'light', L.mean(0).round(3))


def light(which, s):
    """Switch on one kind of light only."""
    world_color((1, 1, 1), 1.0 if which == 'sky' else 0.0); SUN.hide_render = which != 'sun'
    for l in LAMPS: l.hide_render = which != 'lamp'
    emitters(which == 'lamp' and not LAMPS)


def arrays(o, data):
    """The mesh as flat arrays, one row per corner."""
    me = o.data; me.calc_loop_triangles(); nl = len(me.loops)
    vi = np.empty(nl, np.int64); me.loops.foreach_get('vertex_index', vi)
    co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    n = np.empty(nl * 3, np.float32); me.corner_normals.foreach_get('vector', n); n = n.reshape(-1, 3)
    tri = np.empty(len(me.loop_triangles) * 3, np.int64); me.loop_triangles.foreach_get('loops', tri)
    M = np.array(o.matrix_world); co = co @ M[:3, :3].T + M[:3, 3]; n = n @ M[:3, :3].T
    uv = lambda k: (lambda b: (me.uv_layers[k].data.foreach_get('uv', b), b.reshape(-1, 2))[1])(np.empty(nl * 2, np.float32))
    z = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1)                      # to the browser's axes: y up, slice towards +z
    out = dict(position=z(co[vi]).astype(np.float32), normal=z(n).astype(np.float32), index=tri.astype(np.uint32), grow=uv('grow'), **data)
    if data.get('want_uv'): out['uv'] = uv('UVMap')
    out.pop('want_uv', None)
    return out


def face_info(o):
    """Gloss and glow of every corner, from its material."""
    me = o.data; nl = len(me.loops); mi = np.empty(len(me.polygons), np.int64); me.polygons.foreach_get('material_index', mi)
    lt = np.empty(len(me.polygons), np.int64); me.polygons.foreach_get('loop_total', lt); per = np.repeat(mi, lt)
    nm = [m.name.split('.')[0] for m in me.materials]
    return np.array([GLOSS.get(q, 0.0) for q in nm])[per], np.array([1.0 if q in ('lamp', 'window') else 0.0 for q in nm])[per], per


def bake_corners(o, label, save):
    col = corners(o, 'DIFFUSE', 1, {'COLOR'}); L = {}
    for w in ('sky', 'sun', 'lamp'):
        if w == 'lamp' and not (LAMPS or HAS_EMIT): L[w] = np.zeros(len(col)); continue
        light(w, None); L[w] = lum(corners(o, 'DIFFUSE', VSPP[w], DIRECT))
    gloss, glow, _ = face_info(o)
    L['lamp'] = np.maximum(L['lamp'], glow)
    save[label] = arrays(o, dict(albedo=np.concatenate([to_srgb(col), gloss[:, None]], 1).astype(np.float32),
                                 light=np.stack([L['sky'], L['sun'], L['lamp']], 1).astype(np.float32)))
    log('corners', label, len(o.data.polygons), 'sky', L['sky'].mean().round(3), 'sun', L['sun'].mean().round(3), 'lamp', L['lamp'].mean().round(3))


reset()
SAVE, INFO, LAMPS = {}, {}, []
if NAME in slices.BUILD:
    R = slices.BUILD[NAME](); INFO = R['info']
    INFO['sun'] = sun_dir(slices.SUN_AZ[NAME], slices.SUN_EL)
    INFO['lamps'] = [list(map(float, q)) for q in R.get('lamps', [])]
    SUN = sun(slices.SUN_AZ[NAME], slices.SUN_EL, math.pi, (1, 1, 1), 1.6)
    for x, y, z, e in R.get('lamps', []):
        l = bpy.data.lights.new('l', 'POINT'); l.energy = e; l.shadow_soft_size = .06; q = bpy.data.objects.new('l', l); q.location = (x, y, z); bpy.context.collection.objects.link(q); LAMPS.append(q)
    HAS_EMIT = any(m.name.split('.')[0] in ('lamp', 'window') for m in bpy.data.materials)
    # the salt around, so light bounces off it (shadows on the salt itself are live)
    me = bpy.data.meshes.new('salt'); me.from_pydata([(-60, -60, SALT), (60, -60, SALT), (60, 60, SALT), (-60, 60, SALT)], [], [(0, 1, 2, 3)]); salt = bpy.data.objects.new('salt', me); bpy.context.collection.objects.link(salt)
    me.materials.append(flat('saltm', '#e9eaec', .9)); 
    g, p = R['ground'], R['props']
    decimate(g, .20 if DRAFT else .215)
    split_long(p, .20); marks = take_marks(p)
    if 'leaves' in R: leaves_up(R['leaves'])
    if 'water' in R: R['water'].hide_render = True
    for d in R.get('drums', []): d.hide_render = False
    if 'crystals' in R:                     # clear stone lets most light through: soft, pale shadows
        c = R['crystals']; m = Mat('shade', .5); nt = m.nt; mixn = nt.nodes.new('ShaderNodeMixShader'); tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mixn.inputs[0].default_value = .42
        nt.links.new(tr.outputs[0], mixn.inputs[1]); nt.links.new(m.b.outputs[0], mixn.inputs[2]); nt.links.new(mixn.outputs[0], m.out.inputs[0]); m.color('#f4e9f0'); c.data.materials.clear(); c.data.materials.append(m.m)
    log('built', 'ground', len(g.data.polygons), 'props', len(p.data.polygons), 'leaves', len(R['leaves'].data.polygons) if 'leaves' in R else 0)

    col = bake_pixels(g, 'DIFFUSE', SIZE, 1, {'COLOR'}); save_rgb(f'{OUT}/{NAME}_color.png', to_srgb(col)); log('ground colour')
    ch = []
    for w in ('sky', 'sun', 'lamp'):
        if w == 'lamp' and not (LAMPS or HAS_EMIT): ch.append(np.zeros((SIZE, SIZE))); continue
        light(w, None); a = bake_pixels(g, 'DIFFUSE', SIZE, SPP[w], DIRECT); ch.append(lum(denoise_soft(a, 2 if w == 'sky' else 1))); log('ground', w, 'mean', ch[-1].mean().round(3), 'max', np.percentile(ch[-1], 99.5).round(2))
    np.save(f'{OUT}/{NAME}_light.npy', np.stack(ch, -1).astype(np.float16))     # full precision; pack.mjs squeezes it for the browser
    SAVE['ground'] = arrays(g, dict(want_uv=True))
    bake_corners(p, 'props', SAVE)
    if marks: marks_like_the_wall(marks, SAVE)
    if 'leaves' in R: bake_corners(R['leaves'], 'leaves', SAVE)
    if 'crystals' in R: SAVE['crystals'] = arrays(R['crystals'], {})
    if 'water' in R: SAVE['water'] = arrays(R['water'], {})

elif NAME == 'plaza':
    R = slices.plaza(); SUN = sun(-56, 27, math.pi, (1, 1, 1), 1.6); HAS_EMIT = False
    split_long(R['props'], .22); bake_corners(R['props'], 'props', SAVE)
elif NAME == 'parts':
    from props import *
    SUN = sun(-56, 27, math.pi, (1, 1, 1), 1.6); HAS_EMIT = False
    me = bpy.data.meshes.new('floor'); me.from_pydata([(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], [], [(0, 1, 2, 3)]); fl = bpy.data.objects.new('floor', me); bpy.context.collection.objects.link(fl); me.materials.append(flat('fl', '#d8d2c6'))
    I = Matrix.Identity(4); objs = {}
    def part(n, fn, M=I, z=0.0, floor=True):
        m = Mesh(n); fn(m, Matrix.Translation((0, 0, z)) @ M); o = m.make(); objs[n] = (o, z, floor)
    part('truck', lambda m, M: truck(m, M, True)); part('truck_empty', lambda m, M: truck(m, M, False))
    part('ex_base', excavator_base); part('ex_house', excavator_house); part('ex_boom', excavator_boom, z=.6, floor=False); part('ex_stick', excavator_stick, z=.8, floor=False); part('ex_bucket', excavator_bucket, z=.6, floor=False)
    def drum(m, M): old = m.push(M); slices.mill_drum(m, (0, 0, 0)); m.M = old
    part('drum', drum, z=1.2, floor=False)
    def rake(m, M):
        k = mats(); old = m.push(M)
        m.truss((-.06, 0, .02), (1.02, 0, .02), .16, .10, 7, .016, k['emerald']); m.box((.48, 0, .035), (1.08, .14, .012), k['steel_l']); m.cyl((0, 0, 0), .075, .16, k['gold'], 18)
        for s in (-1, 1): m.rail([(0, s * .08, .04), (1.02, s * .08, .04)], k['gold'], .12, .006, .17)
        m.box((1.02, 0, .03), (.10, .20, .06), k['gold'], bevel=.01)
        for x in np.linspace(.18, .86, 6): m.beam((x, 0, .02), (x, 0, -.10), .012, k['steel_d'])
        m.M = old
    part('rake', rake, z=.5, floor=False)
    # flamingos: they winter on the salt flats of Kutch
    pink, pale, black, legs = flat('b_pink', '#f0a3a0', .6, wear=.05), flat('b_pale', '#fbe3dd', .6, wear=.05), flat('b_black', '#2a2326', .6, wear=0), flat('b_leg', '#d9787c', .6, wear=0)
    def bird(m, M, neck, lift=0.0):
        old = m.push(M)
        m.lathe([(0, -.150), (.022, -.140), (.048, -.095), (.062, -.030), (.058, .030), (.036, .085), (.014, .125), (0, .150)], pale, 14, (0, 0, .43), 'x', cap=False)      # body, tail towards -x
        m.lathe([(0, -.165), (.026, -.120), (.040, -.050), (.030, .010), (0, .030)], pink, 10, (-.012, 0, .445), 'x', cap=False)
        m.tube([(-.16, 0, .435), (-.205, 0, .405)], .012, black, 5, radii=[.018, .004])
        P = curve_pts(neck, 16); m.tube(P, .012, pale, 7, radii=[lerp(.020, .0095, min(1, i / 10)) for i in range(len(P))]); h = Vector(P[-1]); d = (Vector(P[-1]) - Vector(P[-3])).normalized()
        m.rock(tuple(h + d * .008), .0185, pale, 1, 1, 0, squash=(1.15, .9, .95), smooth=True); q = h + d * .02; m.tube([tuple(q), tuple(q + d * .020 + Vector((0, 0, -.012))), tuple(q + d * .026 + Vector((0, 0, -.036)))], .008, pink, 6, radii=[.0105, .009, .003]); m.rock(tuple(q + d * .026 + Vector((0, 0, -.034))), .0072, black, 1, 1, 0)
        for s_, k_ in ((-1, .012), (1, -.020)): m.tube([(k_, s_ * .020, .40), (k_ - .012, s_ * .020, .215 + lift), (k_ + .006, s_ * .020, 0 + lift * 2)], .0052, legs, 5); m.box((k_ + .018, s_ * .020, .003 + lift * 2), (.034, .022, .004), legs)
        m.M = old
    part('bird_up', lambda m, M: bird(m, M, [(.115, 0, .455), (.165, 0, .520), (.120, 0, .610), (.110, 0, .700), (.165, 0, .755), (.205, 0, .735)]))
    part('bird_low', lambda m, M: bird(m, M, [(.115, 0, .440), (.180, 0, .440), (.230, 0, .340), (.205, 0, .210), (.215, 0, .105), (.245, 0, .060)]))
    def flyer(m, M):
        old = m.push(M); m.lathe([(0, -.150), (.020, -.140), (.040, -.090), (.052, -.020), (.046, .040), (.026, .090), (.012, .130), (0, .150)], pale, 12, (0, 0, 0), 'x', cap=False)
        m.tube(curve_pts([(.13, 0, .004), (.24, 0, .012), (.35, 0, .004)], 8), .010, pale, 7, radii=[.018, .014, .011, .010, .0095, .009, .009, .009, .009]); m.rock((.362, 0, .004), .017, pale, 1, 1, 0, squash=(1.2, .9, .9), smooth=True); m.tube([(.375, 0, .002), (.398, 0, -.012), (.402, 0, -.030)], .008, black, 6, radii=[.010, .007, .002])
        for s_ in (-1, 1): m.tube([(-.13, s_ * .012, -.004), (-.40, s_ * .014, -.012)], .0045, legs, 5)
        # wings: the first grow value says how far out a corner is, so the browser can beat them
        for s_ in (-1, 1):
            R_ = [(.03, .075, -.085, pink), (.13, .085, -.095, pink), (.25, .070, -.085, pink), (.36, .045, -.075, black), (.45, .008, -.055, black)]
            for (y0, a0, b0, c0), (y1, a1, b1, _) in zip(R_, R_[1:]):
                base = len(m.v); m.growing(0, -1); m.add([(a0, s_ * y0, .012), (a1, s_ * y1, .012), (b1, s_ * y1, .010), (b0, s_ * y0, .010)], [(0, 1, 2, 3)] if s_ < 0 else [(3, 2, 1, 0)], c0)
                for i_, y in enumerate((y0, y1, y1, y0)): m.grow[base + i_] = (y * 6, -1)
        m.growing(0, -1); m.M = old
    part('bird_fly', flyer, z=1.0, floor=False)
    for n, (o, z, f) in objs.items():
        for q, _, _ in objs.values(): q.hide_render = q is not o
        fl.hide_render = not f; split_long(o, .16 if not n.startswith('bird') else 9); bake_corners(o, n, SAVE); SAVE[n]['position'][:, 1] -= z

flat_ = {}
for k_, d in SAVE.items():
    for a, v in d.items(): flat_[f'{k_}/{a}'] = v
np.savez(f'{OUT}/{NAME}.npz', **flat_)
json.dump(INFO, open(f'{OUT}/{NAME}.json', 'w'), default=float)
log('DONE', {k_: (len(d['index']) // 3) for k_, d in SAVE.items()})
