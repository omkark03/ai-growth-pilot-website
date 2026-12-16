import * as THREE from "three";

/**
 * Procedural low-poly origami eagle, modelled on the AI Growth Pilot logo:
 * faceted body facing +x, two raised wings with two "finger" tips each, a fanned tail,
 * and the blue/cyan growth arrow passing through the body.
 * Wings are rebuilt every frame (a handful of vertices) so they can flap.
 */

export const COLORS = {
  white: new THREE.Color("#f5f8fa"),
  ice: new THREE.Color("#dce4ec"),
  slate: new THREE.Color("#8495a8"),
  blue: new THREE.Color("#0099ff"),
  cyan: new THREE.Color("#00f0ff"),
};

type V = [number, number, number];

/** Non-indexed triangle list -> flat-shaded geometry with per-face colours. */
function facetGeometry(tris: V[][], faceColor: (i: number, t: V[]) => THREE.Color) {
  const pos = new Float32Array(tris.length * 9);
  const col = new Float32Array(tris.length * 9);
  tris.forEach((t, i) => {
    const c = faceColor(i, t);
    t.forEach((v, j) => {
      pos.set(v, i * 9 + j * 3);
      col.set([c.r, c.g, c.b], i * 9 + j * 3);
    });
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** Lofted diamond cross-sections along x: [x, centreY, halfHeight, halfWidth]. */
const SECTIONS: [number, number, number, number][] = [
  [1.62, 0.02, 0, 0], // beak tip
  [1.32, 0.1, 0.16, 0.12], // head
  [1.02, 0.12, 0.2, 0.17], // neck
  [0.55, 0.02, 0.42, 0.34], // chest
  [-0.05, -0.04, 0.38, 0.32], // belly
  [-0.6, -0.12, 0.2, 0.18], // hip
];

function bodyTris(): V[][] {
  const ring = (s: (typeof SECTIONS)[number]): V[] => {
    const [x, cy, h, w] = s;
    return [
      [x, cy + h, 0],
      [x - 0.04, cy, w],
      [x, cy - h, 0],
      [x - 0.04, cy, -w],
    ];
  };
  const tris: V[][] = [];
  for (let s = 0; s < SECTIONS.length - 1; s++) {
    const a = ring(SECTIONS[s]);
    const b = ring(SECTIONS[s + 1]);
    for (let k = 0; k < 4; k++) {
      const k2 = (k + 1) % 4;
      tris.push([a[k], b[k], b[k2]]);
      if (s > 0) tris.push([a[k], b[k2], a[k2]]);
    }
  }
  // Tail fan from the hip ring
  const hip = ring(SECTIONS[SECTIONS.length - 1]);
  const tail: V[] = [
    [-1.55, -0.42, 0.34],
    [-1.68, -0.5, 0],
    [-1.55, -0.42, -0.34],
  ];
  tris.push([hip[0], tail[0], tail[1]], [hip[0], tail[1], tail[2]], [hip[2], tail[1], tail[0]], [hip[2], tail[2], tail[1]]);
  tris.push([hip[1], tail[0], hip[0]], [hip[3], hip[0], tail[2]], [hip[1], hip[2], tail[0]], [hip[3], tail[2], hip[2]]);
  // Hooked beak underside
  tris.push([[1.62, 0.02, 0], [1.5, -0.12, 0.04], [1.5, -0.12, -0.04]]);
  return tris;
}

export function createBody() {
  const g = facetGeometry(bodyTris(), (i) => (i % 5 === 1 ? COLORS.ice : i % 7 === 3 ? COLORS.slate : COLORS.white));
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, metalness: 0.05 });
  return new THREE.Mesh(g, m);
}

/**
 * One wing in its own space: root along x at z=0, span along +z.
 * flap: radians around the root line; fold: extra bend of the outer panel.
 */
function wingTris(flap: number, fold: number): V[][] {
  const rot = (p: V, angle: number, pivot: V): V => {
    // rotate around an axis parallel to x through pivot (y/z plane)
    const y = p[1] - pivot[1];
    const z = p[2] - pivot[2];
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return [p[0], pivot[1] + y * c - z * s, pivot[2] + y * s + z * c];
  };
  const root1: V = [0.62, 0.1, 0.12];
  const root2: V = [-0.25, 0.02, 0.12];
  let elbowL: V = [0.5, 0.2, 1.0];
  let elbowT: V = [-0.7, 0.05, 0.85];
  const tipsRaw: V[] = [
    [0.2, 0.3, 2.35], // leading finger
    [-0.55, 0.22, 2.15],
    [-1.05, 0.12, 1.75], // trailing finger
  ];
  const notch: V = [-0.3, 0.18, 1.65];
  // inner panel rotation
  const pivot: V = [0, 0.06, 0.12];
  // negative angles lift the wing (z towards +y)
  elbowL = rot(elbowL, -flap, pivot);
  elbowT = rot(elbowT, -flap, pivot);
  const tips = tipsRaw.map((t) => rot(rot(t, -fold, [0, 0.12, 0.88]), -flap, pivot));
  const n = rot(rot(notch, -fold, [0, 0.12, 0.88]), -flap, pivot);
  return [
    // inner panel (two facets + a ridge)
    [root1, elbowL, root2],
    [root2, elbowL, elbowT],
    // outer panel: leading finger
    [elbowL, tips[0], n],
    [elbowL, n, elbowT],
    // second finger
    [n, tips[1], elbowT],
    [elbowT, tips[1], tips[2]],
  ];
}

const WING_FACE = [COLORS.white, COLORS.ice, COLORS.white, COLORS.slate, COLORS.ice, COLORS.white];

export function createWing(side: 1 | -1) {
  const g = facetGeometry(wingTris(0.9, 0.3), (i) => WING_FACE[i]);
  // soft emissive lifts the underside so the far wing still reads light, like the logo
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, metalness: 0.05, side: THREE.DoubleSide, emissive: "#3a5878", emissiveIntensity: 0.55 });
  const mesh = new THREE.Mesh(g, m);
  if (side === -1) mesh.scale.z = -1;
  const update = (flap: number, fold: number) => {
    const tris = wingTris(flap, fold);
    const pos = g.attributes.position as THREE.BufferAttribute;
    tris.forEach((t, i) => t.forEach((v, j) => pos.setXYZ(i * 3 + j, v[0], v[1], v[2])));
    pos.needsUpdate = true;
    g.computeVertexNormals();
  };
  return { mesh, update };
}

/** The growth arrow: two faceted strands (cyan + blue) rising through the body into an arrowhead. */
export function createArrow() {
  const group = new THREE.Group();
  const strand = (offset: number, color: THREE.Color, emissive: number) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.25 + offset, -1.25, 0.32),
      new THREE.Vector3(-0.35 + offset, -0.45, 0.34),
      new THREE.Vector3(0.45 + offset * 0.5, 0.55, 0.3),
      new THREE.Vector3(0.95, 1.55, 0.2),
    ]);
    const geo = new THREE.TubeGeometry(curve, 48, 0.045, 3, false);
    // taper: thin at the tail, full near the head
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const tmp = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      const seg = Math.floor(i / 4) / 48;
      const p = curve.getPoint(seg);
      tmp.fromBufferAttribute(pos, i).sub(p).multiplyScalar(0.25 + seg * 0.9).add(p);
      pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: emissive, flatShading: true, roughness: 0.35 });
    const mesh = new THREE.Mesh(geo, mat);
    return { mesh, total: geo.index ? geo.index.count : pos.count };
  };
  const a = strand(-0.12, COLORS.cyan, 0.55);
  const b = strand(0.1, COLORS.blue, 0.45);
  group.add(a.mesh, b.mesh);
  // Arrowhead: a flattened 3-sided cone, split cyan/blue like the logo
  const head = new THREE.Mesh(
    new THREE.ConeGeometry(0.26, 0.55, 3, 1),
    new THREE.MeshStandardMaterial({ color: COLORS.blue, emissive: COLORS.cyan, emissiveIntensity: 0.35, flatShading: true, roughness: 0.3 }),
  );
  head.position.set(0.98, 1.68, 0.2);
  head.rotation.z = -0.38;
  head.scale.set(1, 1, 0.45);
  group.add(head);
  /** 0..1: how much of the arrow is drawn (intro animation). */
  const setGrow = (t: number) => {
    for (const s of [a, b]) s.mesh.geometry.setDrawRange(0, Math.floor(s.total * t / 6) * 6);
    head.scale.setScalar(Math.max(0.001, (t - 0.85) / 0.15));
    head.scale.z *= 0.45;
  };
  return { group, setGrow };
}
