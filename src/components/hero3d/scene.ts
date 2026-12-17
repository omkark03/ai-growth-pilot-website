import * as THREE from "three";
import { loadEagle, createTrail } from "./eagle";

export type SceneOptions = {
  /** Lighter version for phones: fewer particles, lower pixel ratio. */
  lite: boolean;
  /** Respect "reduce motion": render one still frame, no loop. */
  still: boolean;
  /** Where the eagle sits horizontally: 0 = centre, 1 = right edge of the view. */
  shiftX: number;
};

/** Eagle pose and motion. Tweak here to change how the eagle sits and flies. */
export const POSE = {
  rotX: 0.35, // bank: show the top of the wings
  rotY: -0.5, // turn: flying right and a little towards the viewer
  rotZ: 0.22, // nose up: climbing
  lift: 0.45, // wings raised at rest (radians)
  beat: 0.35, // wing beat strength
  speed: 1.6, // beats per ~4 s
};

/**
 * The hero 3D scene: logo eagle + glowing growth trail over a navy field of drifting light.
 * Plain three.js (no framework). Returns controls the React wrapper uses.
 */
export async function createHeroScene(canvas: HTMLCanvasElement, opts: SceneOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.lite ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 0.3, 9);

  // Lights: cool key from top-front, cyan rim from behind, blue fill from below
  scene.add(new THREE.HemisphereLight("#dff0ff", "#0a2238", 1.6));
  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(3, 5, 6);
  const rim = new THREE.DirectionalLight("#00e5ff", 2.2);
  rim.position.set(-4, 2, -5);
  const fill = new THREE.DirectionalLight("#0099ff", 0.9);
  fill.position.set(0, -4, 3);
  const key2 = new THREE.DirectionalLight("#e6f4ff", 1.4); // lights the far wing
  key2.position.set(-5, 4, 4);
  scene.add(key, key2, rim, fill);

  // Eagle (from the logo) + the growth trail it leaves behind
  const eagle = await loadEagle();
  eagle.group.rotation.set(POSE.rotX, POSE.rotY, POSE.rotZ);
  eagle.group.position.set(0.4, -0.4, 0); // tail sits at the end of the trail
  const trail = createTrail();
  const pose = new THREE.Group();
  pose.add(trail.group, eagle.group);
  scene.add(pose);

  // Drifting particles ("data" rising)
  const count = opts.lite ? 260 : 700;
  const pts = new Float32Array(count * 3);
  const cols = new Float32Array(count * 3);
  const palette = [new THREE.Color("#00f0ff"), new THREE.Color("#0099ff"), new THREE.Color("#dce4ec")];
  for (let i = 0; i < count; i++) {
    pts.set([(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 12, -Math.random() * 14 + 1], i * 3);
    const c = palette[i % 3];
    cols.set([c.r, c.g, c.b], i * 3);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  scene.add(particles);

  // Perspective grid floor sliding towards the camera (sense of flight)
  const grid = new THREE.GridHelper(40, 40, "#1d3a5c", "#132a44");
  grid.position.y = -2.6;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.35;
  scene.add(grid);

  // Interaction state
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scroll = 0;
  let running = false;
  let raf = 0;
  const clock = new THREE.Clock();
  const start = performance.now();

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // place the eagle relative to the visible width at its depth
    const visibleW = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    pose.position.x = (visibleW / 2) * opts.shiftX;
    const s = Math.min(1.25, visibleW / 6.2);
    pose.scale.setScalar(s * (opts.shiftX > 0 ? 0.6 : 0.9));
  }

  function frame() {
    const t = clock.getElapsedTime();
    const intro = opts.still ? 1 : Math.min(1, (performance.now() - start) / 1800);
    const ease = 1 - Math.pow(1 - intro, 3);

    // Wing beat: glide, beat, glide
    const phase = t * POSE.speed * 1.6;
    const beat = opts.still ? 0 : Math.sin(phase) * POSE.beat * (0.6 + 0.4 * Math.sin(t * 0.5));
    eagle.flap(POSE.lift + beat, Math.sin(phase - 0.6) * POSE.beat * 0.5);
    trail.update(t, ease);

    // Pointer tilt + idle bob + scroll flight (up and away)
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    eagle.group.rotation.y = POSE.rotY + pointer.x * 0.25;
    eagle.group.rotation.x = POSE.rotX - pointer.y * 0.12;
    pose.position.y = (opts.shiftX > 0 ? 1.05 : 0.35) + Math.sin(t * 1.2) * 0.08 + scroll * 1.6 - (1 - ease) * 0.6;
    pose.rotation.z = scroll * 0.25;
    camera.position.x = pointer.x * 0.35;
    camera.position.y = 0.3 + pointer.y * 0.2;
    camera.lookAt(0, 0.1, 0);

    // particles rise, grid slides
    const p = pGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let y = p.getY(i) + 0.004 + (i % 5) * 0.0015;
      if (y > 6) y = -6;
      p.setY(i, y);
    }
    p.needsUpdate = true;
    grid.position.z = (t * 0.6) % 1;

    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const api = {
    /** Pointer in -1..1 (relative to the hero). */
    point(x: number, y: number) {
      pointer.tx = x;
      pointer.ty = y;
    },
    /** 0 at the top of the page, 1 once the hero has scrolled away. */
    scrollTo(v: number) {
      scroll = v;
      if (opts.still) frame();
    },
    play() {
      if (opts.still) return frame();
      if (running) return;
      running = true;
      clock.start();
      raf = requestAnimationFrame(frame);
    },
    pause() {
      running = false;
      cancelAnimationFrame(raf);
    },
    dispose() {
      api.pause();
      ro.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
    },
  };
  return api;
}
