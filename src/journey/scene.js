import {
  ACESFilmicToneMapping, Color, DirectionalLight, Euler, Group, InstancedMesh, MathUtils, Matrix4, Mesh, MeshStandardMaterial,
  PerspectiveCamera, Plane, PlaneGeometry, PMREMGenerator, Quaternion, Raycaster, Scene, ShadowMaterial, SRGBColorSpace, Vector2, Vector3, WebGLRenderer, PCFShadowMap,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { SHAPES, SIZE, star } from "./shapes";

const { clamp, lerp, smoothstep, damp } = MathUtils;
const noise = (i) => { const n = Math.sin(i * 127.1 + 11.7) * 43758.5453; return n - Math.floor(n); };

/**
 * One set of blocks that builds one shape after the other.
 * `progress()` gives the place on the page: 0 is the first shape, 1 the second, 1.5 is half way to the third.
 */
export async function start(canvas, { names, progress, dark, still }) {
  const logo = new Image();
  logo.src = "/kamora_logo.png";
  await logo.decode();

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, 1, 400), pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  pmrem.dispose();
  camera.position.z = 130;

  const key = new DirectionalLight("#fff3dc", 2.6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.12;
  Object.assign(key.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 1, far: 190 });
  const holder = new Group(), body = new Group();
  scene.add(holder);
  holder.add(body, key, key.target);
  key.position.set(-34, 46, 74);

  const wall = new Mesh(new PlaneGeometry(400, 400), new ShadowMaterial({ color: "#0d2340", opacity: 0.2 }));
  wall.position.z = -17;
  wall.receiveShadow = true;
  holder.add(wall);

  /* Shapes: the same number of blocks each time. Blocks that are not needed shrink away. */
  const shapes = names.map((n) => (n === "star" ? star(logo) : SHAPES[n]()));
  const count = Math.max(...shapes.map((s) => s.blocks.length)), mid = (SIZE - 1) / 2;
  const data = shapes.map(({ blocks }) => {
    const order = blocks.map((b, i) => [b[1] + b[0] * 0.35 + noise(i) * 9, b]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const pos = new Float32Array(count * 3), size = new Float32Array(count), deep = new Float32Array(count), col = new Float32Array(count * 3), c = new Color();
    for (let i = 0; i < count; i++) {
      const used = i * order.length / count, b = order[Math.floor(used)], first = Math.floor(used) !== Math.floor((i - 1) * order.length / count) || i === 0;
      pos.set([b[0] - mid, mid - b[1], b[3] + b[4] / 2], i * 3);
      size[i] = first ? 1 : 0;
      deep[i] = b[4];
      c.set(b[2]).toArray(col, i * 3);
    }
    return { pos, size, deep, col };
  });

  const material = new MeshStandardMaterial({ metalness: 0.1, roughness: 0.3 });
  // Gold blocks are metal, all others are lacquer.
  material.onBeforeCompile = (x) => {
    x.fragmentShader = x.fragmentShader.replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
      float gold = smoothstep(0.18, 0.5, vColor.r - vColor.b);
      metalnessFactor = mix(metalnessFactor, 0.92, gold);
      roughnessFactor = mix(roughnessFactor, 0.27, gold);`);
  };
  const mesh = new InstancedMesh(new RoundedBoxGeometry(0.95, 0.95, 1, 2, 0.11), material, count);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  const tint = new Color();
  for (let i = 0; i < count; i++) mesh.setColorAt(i, tint);
  body.add(mesh);

  const late = Float32Array.from({ length: count }, (_, i) => noise(i + 900)), side = Float32Array.from({ length: count }, (_, i) => noise(i + 50) * 2 - 1);
  const push = new Float32Array(count), m = new Matrix4(), p = new Vector3(), q = new Quaternion(), s = new Vector3(), e = new Euler();
  const mouse = new Vector2(), tilt = new Vector2(), ray = new Raycaster(), flat = new Plane(), hit = new Vector3(), normal = new Vector3();
  let touching = false, at = progress(), shade = dark() ? 1 : 0, wide = true, running = false, visible = true, last = 0, drawn = -1, pushed = false, rise = still ? 1 : 0, ratio = Math.min(devicePixelRatio, 1.75), slow = 0;

  function build(v, dt) {
    const k = clamp(Math.floor(v), 0, data.length - 1), a = data[k], b = data[Math.min(k + 1, data.length - 1)], t = smoothstep(v - k, 0.2, 0.8);
    let moving = false;
    if (touching && !still) {
      ray.setFromCamera(mouse, camera);
      normal.set(0, 0, 1).applyQuaternion(body.getWorldQuaternion(q));
      flat.setFromNormalAndCoplanarPoint(normal, body.getWorldPosition(hit));
      if (ray.ray.intersectPlane(flat, hit)) body.worldToLocal(hit); else hit.set(999, 999, 0);
    }
    for (let i = 0; i < count; i++) {
      const j = i * 3, f = smoothstep(t * 1.5 - late[i] * 0.5, 0, 1), arc = Math.sin(f * Math.PI);
      let x = lerp(a.pos[j], b.pos[j], f), y = lerp(a.pos[j + 1], b.pos[j + 1], f), z = lerp(a.pos[j + 2], b.pos[j + 2], f);
      const d = lerp(a.deep[i], b.deep[i], f);
      let n = lerp(a.size[i], b.size[i], f);
      const goal = touching && !still ? Math.max(0, 1 - Math.hypot(x - hit.x, y - hit.y) / 8) ** 2 * 5 : 0;
      push[i] = damp(push[i], goal, 7, dt);
      if (push[i] > 0.01) moving = true;
      // At the start the blocks fall into place.
      const r = smoothstep(rise * 1.7 - late[i] * 0.7, 0, 1), drop = (1 - r) ** 2;
      x += arc * side[i] * 11 + drop * side[i] * 26;
      y += arc * (late[i] - 0.5) * 16 + drop * (30 + late[i] * 24);
      z += arc * (14 + late[i] * 22) + drop * 46 * late[i] + push[i];
      n = Math.max(n * r, arc * 0.55 * Math.max(a.size[i], b.size[i]));
      p.set(x, y, z);
      q.setFromEuler(e.set(arc * side[i] * 2.6 + drop * 3 * side[i], arc * (late[i] - 0.5) * 5, (f + drop) * Math.PI * (side[i] > 0 ? 1 : -1) * (f > 0 && f < 1 || drop ? 1 : 0)));
      s.set(n, n, Math.max(0.0001, d * n));
      mesh.setMatrixAt(i, m.compose(p, q, s));
      tint.setRGB(lerp(a.col[j], b.col[j], f), lerp(a.col[j + 1], b.col[j + 1], f), lerp(a.col[j + 2], b.col[j + 2], f));
      mesh.instanceColor.setXYZ(i, tint.r, tint.g, tint.b);
    }
    mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    pushed = moving;
  }

  function frame(now) {
    if (!running) return;
    // The first time stamp after a pause can be earlier than the clock.
    const spent = Math.max(0, now - last), dt = Math.min(0.05, spent / 1000 || 0.016);
    last = now;
    // A slow device gets fewer pixels, not fewer pictures.
    if (spent > 34 && spent < 400 && ratio > 0.8) { if (++slow > 24) { ratio = Math.max(0.8, ratio - 0.3); slow = 0; resize(); } } else if (slow > 0) slow -= 0.5;
    paint(dt, now);
    if (!still) requestAnimationFrame(frame);
    else running = false;
  }
  function paint(dt, now) {
    const goal = progress();
    at = still ? Math.round(goal) : damp(at, goal, 6, dt);
    shade = still ? (dark() ? 1 : 0) : damp(shade, dark() ? 1 : 0, 5, dt);
    rise = Math.min(1, rise + dt / 1.9);
    if (Math.abs(at - drawn) > 0.0004 || pushed || touching || rise < 1 || still) { build(at, dt); drawn = rise < 1 ? -1 : at; }
    const k = clamp(Math.floor(at), 0, shapes.length - 1), a = shapes[k].turn, b = shapes[Math.min(k + 1, shapes.length - 1)].turn, f = smoothstep(at - k, 0.2, 0.8), sway = still ? 0 : now / 1000;
    tilt.x = damp(tilt.x, touching ? mouse.x : 0, 3, dt);
    tilt.y = damp(tilt.y, touching ? mouse.y : 0, 3, dt);
    const less = wide ? 1 : 0.7;
    body.rotation.set((lerp(a[0], b[0], f) + tilt.y * -0.1 + Math.sin(sway * 0.5) * 0.02) * (wide ? 1 : 0.85), lerp(a[1], b[1], f) * less + tilt.x * 0.2 + Math.sin(sway * 0.36) * 0.05, lerp(a[2], b[2], f));
    scene.environmentIntensity = lerp(0.8, 0.7, shade);
    key.intensity = lerp(2.5, 3, shade);
    wall.material.opacity = lerp(0.2, 0.42, shade);
    wall.material.color.set(shade > 0.5 ? "#01060d" : "#0d2340");
    renderer.render(scene, camera);
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    wide = w >= 1024;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const H = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2)), W = H * camera.aspect;
    holder.scale.setScalar(wide ? Math.min((0.68 * H) / SIZE, (0.42 * W) / SIZE) : Math.min((0.4 * H) / SIZE, (0.74 * W) / SIZE));
    holder.position.set(wide ? W * 0.225 : 0, wide ? -H * 0.02 : H * 0.215, 0);
    drawn = -1;
    if (still) kick();
  }
  function kick() {
    if (running || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  const move = (ev) => {
    if (ev.pointerType === "touch") return;
    const r = canvas.getBoundingClientRect();
    mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, 1 - ((ev.clientY - r.top) / r.height) * 2);
    touching = true;
  };
  const leave = () => { touching = false; };
  const seen = new IntersectionObserver(([x]) => { visible = x.isIntersecting; if (visible) kick(); else running = false; });
  const sized = new ResizeObserver(resize);
  const wake = () => (document.hidden ? (running = false) : kick());
  if (!still) { addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("pointerleave", leave); }
  else addEventListener("scroll", kick, { passive: true });
  document.addEventListener("visibilitychange", wake);
  resize();
  build(at, 0.016);
  seen.observe(canvas);
  sized.observe(canvas);
  kick();

  return () => {
    running = false;
    visible = false;
    seen.disconnect();
    sized.disconnect();
    removeEventListener("pointermove", move);
    removeEventListener("scroll", kick);
    document.documentElement.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", wake);
    mesh.geometry.dispose();
    mesh.material.dispose();
    renderer.dispose();
  };
}
