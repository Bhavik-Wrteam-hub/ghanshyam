/* The salt flat. The crust is drawn once into a picture on the graphics card;
   shade and shadow of the island are redrawn only when something moves. */
import { DoubleSide, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, NoBlending, OrthographicCamera, PerspectiveCamera, Plane, PlaneGeometry, RepeatWrapping, Scene, ShaderMaterial, UnsignedByteType, Vector3, Vector4, WebGLRenderTarget } from 'three';
import { U, COMMON } from './light.js';
import { triangle } from './sky.js';
import { SALT } from './util.js';

const cam2 = new OrthographicCamera(-1, 1, 1, -1, 0, 1), tri = triangle();
export function pass(renderer, mat, target) {
  const s = new Scene(), m = new Mesh(tri, mat); m.frustumCulled = false; s.add(m);
  const old = renderer.getRenderTarget(); renderer.setRenderTarget(target); renderer.render(s, cam2); renderer.setRenderTarget(old);
}

/* a seamless tile of salt crust: raised, crumbling ridges round uneven plates */
function crust(renderer, size) {
  const rt = new WebGLRenderTarget(size, size, { type: UnsignedByteType, depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping, anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()) });
  const mat = new ShaderMaterial({
    depthTest: false, blending: NoBlending, uniforms: { uS: { value: size } },
    vertexShader: `varying vec2 q; void main(){ q = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }`,
    fragmentShader: /* glsl */`varying vec2 q; uniform float uS;
    float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx+33.33); return fract((a.x+a.y)*a.z); }
    vec2 h2(vec2 p){ return vec2(h(p), h(p+17.3)); }
    float n(vec2 p, float P){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(mod(i,P)),h(mod(i+vec2(1,0),P)),f.x),mix(h(mod(i+vec2(0,1),P)),h(mod(i+vec2(1,1),P)),f.x),f.y); }
    float fb(vec2 p, float P){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p,P); p*=2.; P*=2.; a*=.5; } return s; }
    vec2 cell(vec2 x, float P){ vec2 i=floor(x),f=fract(x),mr,mg; float md=8.;
      for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){ vec2 g=vec2(b,a),r=g+h2(mod(i+g,P))*.92+.04-f; float d=dot(r,r); if(d<md){md=d;mr=r;mg=g;} }
      md=8.; float id=h(mod(i+mg,P)+3.1);
      for(int a=-2;a<=2;a++)for(int b=-2;b<=2;b++){ vec2 g=mg+vec2(b,a),r=g+h2(mod(i+g,P))*.92+.04-f; if(dot(mr-r,mr-r)>1e-5) md=min(md,dot(.5*(mr+r),normalize(r-mr))); }
      return vec2(md,id); }
    float ht(vec2 u, out float R){ float P=11.; vec2 x=u*P; vec2 w=(vec2(fb(x*1.0,P),fb(x*1.0+5.,P))-.5); vec2 c=cell(x+w*.85,P);
      float e=c.x, broken=n(x*2.,P*2.), wide=.035+.075*fb(x*3.,P*3.); float ridge=exp(-pow(e/wide,1.4))*(.35+.9*broken);
      vec2 c2=cell(x*2.6+w*1.4,floor(P*2.6+.5)); /* not used where it would not tile */
      float crumb=fb(x*14.,P*14.), dome=smoothstep(.0,.45,e)*.10*(.4+c.y); float fine=n(x*46.,P*46.);
      R=clamp(ridge,0.,1.); return ridge*(.7+.6*crumb)+dome+crumb*.12+fine*.035; }
    void main(){ float r,x; float e=1./uS*1.5; float a=ht(q,r), b=ht(q+vec2(e,0),x), c=ht(q+vec2(0,e),x); float s=uS/1024.;
      gl_FragColor=vec4(r,clamp((a-b)*2.6*s+.5,0.,1.),clamp((a-c)*2.6*s+.5,0.,1.),clamp(a*.75,0.,1.)); }`
  });
  pass(renderer, mat, rt); mat.dispose(); return rt.texture;
}

export function makeSalt(renderer, q) {
  const AREA = 27, tex = crust(renderer, q.crust), size = q.shade;
  const rtA = new WebGLRenderTarget(size, size, { type: UnsignedByteType, depthBuffer: false }), rtB = new WebGLRenderTarget(size, size, { type: UnsignedByteType, depthBuffer: false });
  const refl = new WebGLRenderTarget(8, 8, { type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter }), rm = new Matrix4();
  const slides = Array.from({ length: 5 }, () => new Vector4(0, 0, 1, 1));   // slide, lift, presence, spare
  const u = { uSalt: { value: tex }, uShadeT: { value: rtB.texture }, uRefl: { value: refl.texture }, uReflM: { value: rm }, uReflOn: { value: 0 }, uArea: { value: AREA }, uWet: { value: .8 }, uTile: { value: 9 }, uTint: { value: new Vector3(1, 1, 1) }, uRise: { value: 1 } };

  const mesh = new Mesh(new PlaneGeometry(900, 900).rotateX(-Math.PI / 2), new ShaderMaterial({
    uniforms: { ...U, ...u },
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: COMMON + /* glsl */`varying vec3 vW; uniform sampler2D uSalt, uShadeT, uRefl; uniform mat4 uReflM; uniform float uReflOn, uArea, uWet, uTile, uRise; uniform vec3 uTint;
    void main(){
      vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec3 d = -V; vec2 p = vW.xz;
      vec4 a = texture2D(uSalt, p / uTile), b = texture2D(uSalt, mat2(.8, -.6, .6, .8) * p / uTile * .29 + .37);
      float ridge = clamp(a.r + b.r * .5, 0., 1.); vec2 nn = (a.gb - .5) * 2. + mat2(.8, .6, -.6, .8) * (b.gb - .5) * 1.1;
      float far = smoothstep(30., 110., dist); nn *= 1. - far * .7;
      /* shallow water lies on the salt in patches, deepest round the island */
      float ring = smoothstep(22., 11., length(p)), lw = fbm(p * .085 + 2.7); float wet = uWet * smoothstep(.40, .62, lw + ring * .14) * (1. - .55 * smoothstep(.35, .9, ridge));
      vec4 g = texture2D(uShadeT, vec2(p.x, -p.y) / (2. * uArea) + .5); float inA = step(max(abs(p.x), abs(p.y)), uArea * .985); float vis = mix(1., g.r, inA), ao = mix(1., g.g, inA);
      vec3 n = normalize(vec3(nn.x * mix(.34, .06, wet), 1., nn.y * mix(.34, .06, wet)));
      float nl = max(dot(n, uSunDir), 0.) / max(uSunDir.y, .2) * .55;
      vec3 alb = mix(vec3(.84, .855, .865), vec3(.95, .95, .945), smoothstep(.05, .85, a.a * .6 + ridge * .5)) * uTint; alb = mix(alb, alb * vec3(.70, .785, .815), wet);
      vec3 c = alb * (uAmbT * ao + uSunCol * nl * vis) * 1.34;
      vec3 r = reflect(d, normalize(vec3(nn.x * .035, 1., nn.y * .035))); r.y = abs(r.y); vec3 rc = skyCol(vec3(r.x, r.y + uHz.x * .6, r.z));
      if (uReflOn > .01) {
        vec4 rq = uReflM * vec4(vW, 1.); vec2 ru = rq.xy / rq.w + nn * .006; float lod = mix(3.2, .6, wet) + smoothstep(13., 24., length(p)) * 1.6;
        vec4 t = textureLod(uRefl, ru, lod) * .5 + textureLod(uRefl, ru + vec2(0., .006), lod + .8) * .25 + textureLod(uRefl, ru - vec2(0., .006), lod + .8) * .25;
        rc = mix(rc, t.rgb / max(t.a, .001), clamp(t.a, 0., 1.) * uReflOn);
      }
      float nv = max(V.y, 0.), F = pow(1. - nv, 3.2); F = mix(.05 + .20 * F, min(.20 + 1.05 * F, .92), wet);
      c = mix(c, rc, F * (.55 + .45 * ao));
      /* salt glitter towards the sun */
      vec3 hv = normalize(uSunDir + V); vec2 gc = floor(p * 26.); vec3 rn = h33(vec3(gc, 3.)) * 2. - 1.; float gl = smoothstep(.990, 1., dot(normalize(vec3(rn.x * .5, 1.2, rn.z * .5)), hv)) * step(.86, h12(gc + 9.)) * vis * smoothstep(75., 25., dist);
      c += uSunCol * gl * (.8 - .5 * wet);
      float air = smoothstep(uHz.x - uHz.y, uHz.x + .004, d.y);
      gl_FragColor = vec4(post(mix(film(c), skyPaint(d), air)), 1.);
    }`
  }));
  mesh.position.y = SALT; mesh.frustumCulled = false; mesh.renderOrder = -6;

  /* soften the shadow by how high its caster stands, and add the shade under the rim */
  const blur = new ShaderMaterial({
    depthTest: false, blending: NoBlending, uniforms: { uA: { value: rtA.texture }, uS: { value: slides }, uArea: { value: AREA }, uSz: { value: size }, uRise: u.uRise },
    vertexShader: `varying vec2 q; void main(){ q = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }`,
    fragmentShader: /* glsl */`varying vec2 q; uniform sampler2D uA; uniform vec4 uS[5]; uniform float uArea, uSz, uRise;
    float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx+33.33); return fract((a.x+a.y)*a.z); }
    void main(){
      float H = 0., w = 0., v = 0., t = 0., an = h(gl_FragCoord.xy) * 6.283;
      for (int i = 0; i < 12; i++) { float f = float(i), r = sqrt((f+.5)/12.) * .036; vec2 o = vec2(cos(f*2.4+an), sin(f*2.4+an)) * r; vec4 s = texture2D(uA, q + o); H += s.r * s.g; w += s.g; }
      float hh = w > 0. ? H / w : 0., rad = .0014 + hh * .030;
      for (int i = 0; i < 28; i++) { float f = float(i), r = sqrt((f+.5)/28.) * rad; vec2 o = vec2(cos(f*2.4+an*.5), sin(f*2.4+an*.5)) * r; t += texture2D(uA, q + o).g; } v = 1. - t / 28.;
      vec2 p = vec2(q.x - .5, .5 - q.y) * 2. * uArea; float ao = 1.;
      for (int i = 0; i < 5; i++) { float a = float(i) * 1.2566371, c = cos(a), s = sin(a); vec2 l = vec2(c*p.x - s*p.y, s*p.x + c*p.y); l.y -= uS[i].x;
        float an2 = clamp(atan(l.x, l.y), -.6283, .6283), rr = clamp(length(l), 2.75, 10.); float dd = length(l - rr * vec2(sin(an2), cos(an2))) + uS[i].y * 1.2; ao *= 1. - .78 * uS[i].z * exp(-dd * .85); }
      float dc = max(0., length(p) - 2.7); ao *= 1. - .5 * uRise * exp(-dc * 1.3);
      gl_FragColor = vec4(v, ao, 0., 1.);
    }`
  });

  /* the mirror: the same world, seen from under the salt */
  const mc = new PerspectiveCamera(), n = new Vector3(0, 1, 0), pw = new Vector3(0, SALT, 0), view = new Vector3(), look = new Vector3(), up = new Vector3(), pl = new Plane(), cp = new Vector4(), qv = new Vector4();
  function mirror(camera) {
    const cw = camera.getWorldPosition(new Vector3()); view.subVectors(pw, cw).reflect(n).negate().add(pw);
    look.set(0, 0, -1).transformDirection(camera.matrixWorld).add(cw); const tgt = pw.clone().sub(look).reflect(n).negate().add(pw);
    mc.position.copy(view); up.set(0, 1, 0).transformDirection(camera.matrixWorld).reflect(n); mc.up.copy(up); mc.lookAt(tgt); mc.updateMatrixWorld();
    mc.projectionMatrix.copy(camera.projectionMatrix); mc.far = camera.far;
    /* keep the lens shift the right way round in the mirror */
    mc.projectionMatrix.elements[8] = -camera.projectionMatrix.elements[8]; mc.projectionMatrixInverse.copy(mc.projectionMatrix).invert();
    rm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
  }
  return {
    mesh, u, slides, refl, mc, AREA, rtA,
    resize(w, h) { refl.setSize(Math.max(8, Math.round(w)), Math.max(8, Math.round(h))); },
    /** Redraw the shadow: flats is a scene of the flattened island. */
    shade(flats) {
      const old = renderer.getRenderTarget(); renderer.setRenderTarget(rtA); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(flats, cam2); renderer.setRenderTarget(old); pass(renderer, blur, rtB);
    },
    reflect(scene, camera, before, after) {
      mirror(camera); const old = renderer.getRenderTarget(); before(); U.uLinear.value = 1; U.uClipY.value = SALT;
      renderer.setRenderTarget(refl); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, mc); renderer.setRenderTarget(old); U.uLinear.value = 0; U.uClipY.value = -99; after();
    }
  };
}
export { DoubleSide };
