import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * The eagle: a low-poly 3D model built in Blender (agp-website-assets/eagle-3d/model_eagle.py),
 * served from /models/eagle.glb. Nodes: body, tail, eyes, and wingL_arm / wingR_arm with their
 * wingX_hand children (pivots at shoulder and wrist) so the wings can beat.
 * Facets get a light white / ice / slate variation like the logo.
 */

const FACETS = [new THREE.Color("#f5f8fa"), new THREE.Color("#f5f8fa"), new THREE.Color("#dce4ec"), new THREE.Color("#c3ceda")];

function facetColours(mesh: THREE.Mesh) {
  const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry;
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let f = 0; f < n / 3; f++) {
    const c = FACETS[(f * 7 + (f >> 2)) % FACETS.length];
    for (let k = 0; k < 3; k++) col.set([c.r, c.g, c.b], (f * 3 + k) * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  mesh.geometry = g;
}

export async function loadEagle(url = "/models/eagle.glb") {
  const gltf = await new GLTFLoader().loadAsync(url);
  const root = gltf.scene;
  const white = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.38, metalness: 0.12 });
  const eye = new THREE.MeshStandardMaterial({ color: "#061423", roughness: 0.2 });
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    if (m.name.startsWith("eye")) m.material = eye;
    else {
      facetColours(m);
      m.material = white;
    }
  });
  const node = (name: string) => root.getObjectByName(name)!;
  const wings = [
    { arm: node("wingL_arm"), hand: node("wingL_hand"), sign: 1 },
    { arm: node("wingR_arm"), hand: node("wingR_hand"), sign: -1 },
  ];
  /** lift: wing angle in radians (positive = raised); the hand follows a little behind. */
  const flap = (lift: number, handLift: number) => {
    for (const w of wings) {
      w.arm.rotation.x = lift * w.sign;
      w.hand.rotation.x = handLift * w.sign;
    }
  };
  return { group: root, flap };
}

/**
 * The growth trail: a glowing ribbon that rises from the bottom left to just behind the eagle,
 * blue at the start, cyan at the end, with a pulse of light running along it.
 */
export function createTrail() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-7.5, -4.4, -1.6),
    new THREE.Vector3(-5.2, -3.3, -1.2),
    new THREE.Vector3(-3.6, -1.9, -0.9),
    new THREE.Vector3(-2.1, -1.4, -0.6),
    new THREE.Vector3(-1.1, -0.75, -0.3),
  ]);
  const uniforms = { uTime: { value: 0 }, uGrow: { value: 0 } };
  const strand = (radius: number, alpha: number) =>
    new THREE.Mesh(
      new THREE.TubeGeometry(curve, 160, radius, 8, false),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { ...uniforms, uAlpha: { value: alpha } },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform float uTime; uniform float uGrow; uniform float uAlpha; varying vec2 vUv;
          void main() {
            float t = vUv.x;
            if (t > uGrow) discard;
            vec3 col = mix(vec3(0.0, 0.6, 1.0), vec3(0.0, 0.94, 1.0), t);
            float pulse = smoothstep(0.12, 0.0, abs(fract(uTime * 0.35) - t)) * 1.4;
            float a = smoothstep(0.0, 0.7, t) * (0.6 + pulse) * uAlpha;
            gl_FragColor = vec4(col * (1.2 + pulse), min(a, 1.0));
          }`,
      }),
    );
  const group = new THREE.Group();
  group.add(strand(0.14, 0.16), strand(0.035, 1.6));
  return {
    group,
    update(time: number, grow: number) {
      uniforms.uTime.value = time;
      uniforms.uGrow.value = grow;
    },
  };
}
