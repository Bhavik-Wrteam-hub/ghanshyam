/* The island: a seal in the middle and five slices of land, one per company. */
import { Group, Mesh, Scene, Vector3, Matrix4 } from 'three';
import { baked, crystal, water, flat } from './materials.js';
import { FIFTH, ORDER, V, clamp } from './util.js';

const RISE = ['RISE'];
export function makeIsland(area) {
  const root = new Group(), flats = new Scene(), slices = [], live = new Group(); root.add(live);
  /* one slice's own dials, shared by all of its surfaces */
  const dials = () => ({ uGrow: { value: 0 }, uBakeSun: { value: new Vector3(0, 1, 0) }, uLampOn: { value: 0 }, uHot: { value: 0 }, uDim: { value: 0 } });
  const shade = (mesh, geo, d, defs, soft) => { const f = new Mesh(geo, flat(geo, d, defs, area, soft)); f.frustumCulled = false; f.matrixAutoUpdate = false; f.userData.of = mesh; flats.add(f); return f; };
  const put = (g, geo, mat, d, defs, o = {}) => {
    const m = new Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = o.order || 0; g.add(m); if (o.shade !== false) shade(m, geo, d, defs.filter(x => x !== 'LIVE' && x !== 'SPIN'), o.soft); return m;
  };
  ORDER.forEach((name, i) => {
    const g = new Group(); g.rotation.y = i * FIFTH; root.add(g); g.visible = false;
    slices.push({ name, i, g, d: dials(), out: new Vector3(Math.sin(i * FIFTH), 0, Math.cos(i * FIFTH)), slide: 0, lift: 0, ready: false, info: null });
  });
  const plaza = { g: new Group(), d: dials() }; root.add(plaza.g);

  return {
    root, flats, slices, plaza, live, put, dials,
    addSlice(name, part, tex) {
      const s = slices.find(q => q.name === name), { geo, info, light } = part; s.info = info; s.part = part;
      s.d.uBakeSun.value.copy(V(info.sun)).applyAxisAngle(new Vector3(0, 1, 0), s.i * FIFTH);
      s.ground = put(s.g, geo.ground, baked(geo.ground, light, s.d, ['GROUND'], tex), s.d, ['GROUND']);
      put(s.g, geo.props, baked(geo.props, light, s.d, RISE), s.d, RISE);
      if (geo.leaves) put(s.g, geo.leaves, baked(geo.leaves, light, s.d, ['RISE', 'LEAF']), s.d, RISE);
      if (geo.crystals) { put(s.g, geo.crystals, crystal(geo.crystals, s.d, true), s.d, ['RISE', 'CRYSTAL'], { order: 4, soft: .5 }); put(s.g, geo.crystals, crystal(geo.crystals, s.d, false), s.d, [], { order: 5, shade: false }); }
      if (geo.water) put(s.g, geo.water, water(geo.water, s.d), s.d, [], { order: 3, shade: false });
      s.ready = true; s.g.visible = true; return s;
    },
    addPlaza(part) { plaza.d.uBakeSun.value.set(-.74, .45, .5).normalize(); put(plaza.g, part.geo.props, baked(part.geo.props, part.light, plaza.d, ['MATT']), plaza.d, []); plaza.ready = true; },
    /** Move the slices and keep their flat shadows with them. */
    place() {
      slices.forEach(s => { s.g.position.copy(s.out).multiplyScalar(s.slide); s.g.position.y = s.lift; });
      root.updateMatrixWorld(true);
      flats.children.forEach(f => { let v = f.userData.of; f.matrixWorld.copy(v.matrixWorld); let show = v.visible; for (v = v.parent; v && show; v = v.parent) show = v.visible; f.visible = show; });
      flats.matrixWorldAutoUpdate = false;
    }
  };
}
export { Matrix4, clamp };
