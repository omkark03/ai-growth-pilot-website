import * as THREE from "three";
import { LOGO } from "./logo-shape";

/**
 * The logo eagle in 3D: every flat-colour facet of the logo becomes a thin extruded plate,
 * raised and tilted a little so light catches each fold like paper. Wings bend around a hinge
 * line (vertices are re-bent each frame), so the eagle can beat its wings.
 */

const ROLE_COLOR = { white: "#f5f8fa", grey: "#dce4ec", slate: "#62758a" } as const;
const ROLE_LIFT = { white: 0.07, grey: 0.045, slate: 0.02 } as const;

/** Wing hinges in logo units (the logo is 3 tall, centred): a point on each side of the shoulder. */
const HINGES = [
  { a: new THREE.Vector2(0.13, -0.17), b: new THREE.Vector2(-0.37, -0.69), side: -1 }, // near wing, upper left
  { a: new THREE.Vector2(0.47, -0.07), b: new THREE.Vector2(0.96, -0.2), side: 1 }, // far wing, upper right
];

function shape(p: number[][], holes: number[][][]) {
  const s = new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y)));
  holes.forEach((h) => s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))));
  return s;
}

function plate(p: number[][], h: number[][][], depth: number) {
  const g = new THREE.ExtrudeGeometry(shape(p, h), { depth, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.008, bevelSegments: 1, curveSegments: 1 });
  return g.toNonIndexed();
}

export function createEagle() {
  const group = new THREE.Group();
  const mats = Object.fromEntries(
    Object.entries(ROLE_COLOR).map(([r, c]) => [r, new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.42, metalness: 0.08 })]),
  ) as Record<keyof typeof ROLE_COLOR, THREE.MeshStandardMaterial>;

  // Dark backing plate (the whole silhouette) so seams between facets read as folds, not holes
  const backMat = new THREE.MeshStandardMaterial({ color: "#2a3d52", flatShading: true, roughness: 0.6 });
  const parts: { geo: THREE.BufferGeometry; rest: Float32Array }[] = [];
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
    group.add(new THREE.Mesh(geo, mat));
    parts.push({ geo, rest: (geo.attributes.position.array as Float32Array).slice() });
  };
  LOGO.base.forEach((b) => {
    const g = plate(b.p, b.h, 0.06);
    g.translate(0, 0, -0.06);
    add(g, backMat);
  });

  // Facets: lifted by colour, each tilted a touch around its own centre (deterministic, not random)
  LOGO.pieces.forEach((piece, i) => {
    const g = plate(piece.p, piece.h, 0.035);
    g.computeBoundingBox();
    const c = new THREE.Vector3();
    g.boundingBox!.getCenter(c);
    g.translate(-c.x, -c.y, 0);
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.sin(i * 2.3) * 0.1, Math.cos(i * 1.7) * 0.1, 0)));
    g.translate(c.x, c.y, ROLE_LIFT[piece.r]);
    add(g, mats[piece.r]);
  });

  const axis = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const v = new THREE.Vector3();
  const pivot = new THREE.Vector3();

  /** angle: wing beat in radians (positive lifts the wings towards the viewer). */
  const flap = (angle: number) => {
    for (const { geo, rest } of parts) {
      const pos = geo.attributes.position as THREE.BufferAttribute;
      const out = pos.array as Float32Array;
      out.set(rest);
      for (const h of HINGES) {
        const dir = new THREE.Vector2().subVectors(h.b, h.a).normalize();
        axis.set(dir.x, dir.y, 0);
        pivot.set(h.a.x, h.a.y, 0);
        for (let i = 0; i < out.length; i += 3) {
          // signed distance from the hinge line, positive on the wing side
          const d = ((out[i] - h.a.x) * dir.y - (out[i + 1] - h.a.y) * dir.x) * h.side;
          if (d <= 0) continue;
          const w = Math.min(1, d / 0.6);
          q.setFromAxisAngle(axis, angle * w * w * h.side * -1);
          v.set(out[i], out[i + 1], out[i + 2]).sub(pivot).applyQuaternion(q).add(pivot);
          out[i] = v.x;
          out[i + 1] = v.y;
          out[i + 2] = v.z;
        }
      }
      pos.needsUpdate = true;
    }
  };

  return { group, flap };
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
