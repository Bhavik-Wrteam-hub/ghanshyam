/* The sky, and the giant headline that stands between the sky and the island. */
import { BufferAttribute, BufferGeometry, CanvasTexture, CustomBlending, LinearFilter, Matrix4, Mesh, OneFactor, ShaderMaterial, NoColorSpace, Vector2, ZeroFactor } from 'three';
import { U, COMMON } from './light.js';

export function triangle() {
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); return g;
}

export function makeSky() {
  const u = { uIPV: { value: new Matrix4() }, uMoon: { value: 0 } };
  const m = new Mesh(triangle(), new ShaderMaterial({
    uniforms: { ...U, ...u }, depthTest: false, depthWrite: false,
    vertexShader: `varying vec4 vF; uniform mat4 uIPV; void main(){ gl_Position = vec4(position.xy, 1., 1.); vF = uIPV * vec4(position.xy, 1., 1.); }`,
    fragmentShader: COMMON + /* glsl */`varying vec4 vF; uniform float uMoon;
    void main(){
      vec3 d = normalize(vF.xyz / vF.w - cameraPosition); vec3 c = skyPaint(d); float h = (d.y - uHz.x) / uHz.z;
      /* thin high cloud, lit from below at sunrise and sunset */
      vec2 q = d.xz / (max(h, 0.) * .5 + .16) * vec2(1.1, 2.6); float cl = smoothstep(.46, .86, fbm(q + uTime * .004) * .75 + fbm(q * 3.1 + 5.) * .35) * smoothstep(.02, .34, h) * (1. - smoothstep(.7, 1.9, h)) * smoothstep(0., .075, d.y); /* the salt hides everything below d.y = 0, so the clouds begin softly there */
      c = mix(c, mix(uPHor, vec3(1.), .30), cl * .50 * (1. - uNight * .86));
      if (uNight > .01) {
        vec3 sd = d * 190.; vec3 id = floor(sd), rn = h33(id); float s = smoothstep(.17, .0, length(fract(sd) - .25 - rn * .5)) * step(.972, rn.x);
        c += vec3(.8, .9, 1.) * s * (.5 + .5 * sin(uTime * (1. + rn.y * 3.) + rn.z * 40.)) * uNight * smoothstep(.12, .6, h) * smoothstep(0., .03, d.y) * .9;
      }
      if (uMoon > .01) {
        vec3 md = normalize(vec3(uSunDir.x, uSunDir.y, uSunDir.z)); float a = acos(clamp(dot(d, md), -1., 1.)); float disc = smoothstep(.0225, .0212, a);
        c = mix(c, vec3(.93, .96, 1.) * (.80 + .25 * fbm(d.xy * 90.)), disc * uMoon) + vec3(.5, .7, .95) * (.10 * exp(-a * 9.) + .22 * exp(-a * 42.)) * uMoon;
      }
      gl_FragColor = vec4(post(c), 1.);
    }`
  }));
  m.frustumCulled = false; m.renderOrder = -10;
  m.userData.follow = cam => { u.uIPV.value.copy(cam.projectionMatrix).multiply(cam.matrixWorldInverse).invert(); };
  m.userData.u = u; return m;
}

/** The headline, drawn at the exact place and size of the page's own heading, so
    the island can stand in front of it. The real heading stays in the page
    (invisible but readable by screen readers and search engines). */
export function makeHeadline() {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), tex = new CanvasTexture(cv);
  tex.colorSpace = NoColorSpace; tex.generateMipmaps = false; tex.minFilter = tex.magFilter = LinearFilter; tex.flipY = true;
  const rows = [0, 1, 2].map(() => new Vector2(9, 10)), u = { uT: { value: tex }, uRow: { value: rows }, uShow: { value: 0 }, uShift: { value: 0 }, uInk: { value: null }, uFoot: { value: null }, uFade: { value: 1 } };
  const m = new Mesh(triangle(), new ShaderMaterial({
    /* not marked transparent: three.js would draw it after every solid thing, and the land could
       never stand in front of the letters. Blending by hand keeps it right after the ground. */
    uniforms: { ...U, ...u }, depthTest: false, depthWrite: false, transparent: false, blending: CustomBlending, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor,
    vertexShader: `varying vec2 vQ; void main(){ gl_Position = vec4(position.xy, 0., 1.); vQ = position.xy * .5 + .5; }`,
    fragmentShader: COMMON + /* glsl */`varying vec2 vQ; uniform sampler2D uT; uniform float uShow, uShift, uFade; uniform vec3 uInk, uFoot; uniform vec2 uRow[3];
    void main(){
      vec2 q = vQ + vec2(0., uShift); if (q.y < 0. || q.y > 1.) discard; vec4 t = texture2D(uT, q); float a = t.a; if (a < .004) discard;
      /* the letters come up like sunrise: light sweeps through them from below, left to right */
      float s = smoothstep(0., .35, uShow * 1.45 - (t.r * .55 + .12 * vn(vQ * vec2(9., 5.))) - .02);
      float up = 1.; for (int i = 0; i < 3; i++) if (q.y > uRow[i].x - .34 * (uRow[i].y - uRow[i].x) && q.y < uRow[i].y + .09 * (uRow[i].y - uRow[i].x)) up = (q.y - uRow[i].x) / (uRow[i].y - uRow[i].x);
      vec3 c = mix(uFoot, uInk, smoothstep(-.1, 1., up)); float edge = s * (1. - s) * 4.; c = mix(c, uPGlow, edge * .7);
      gl_FragColor = vec4(post(c), a * s * uFade);
    }`
  }));
  m.frustumCulled = false; m.renderOrder = -4; m.visible = false;
  /* glyphs: [{ ch, x, y }] in CSS pixels, y on the baseline; lines: [{ y, cap }] */
  m.userData.draw = (w, h, dpr, font, glyphs, lines) => {
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const x0 = Math.min(...glyphs.map(a => a.x)), x1 = Math.max(...glyphs.map(a => a.x)) + 1; g.font = font; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    /* red holds how late each letter arrives (0 at the left, 1 at the right) */
    const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, 'rgb(0,0,0)'); gr.addColorStop(1, 'rgb(255,0,0)'); g.fillStyle = gr; glyphs.forEach(a => g.fillText(a.ch, a.x, a.y));
    rows.forEach((r, k) => lines[k] ? r.set(1 - lines[k].y / h, 1 - (lines[k].y - lines[k].cap) / h) : r.set(9, 10));
    tex.dispose(); tex.needsUpdate = true;
  };
  m.userData.u = u; return m;
}
