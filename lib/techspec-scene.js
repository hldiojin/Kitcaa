/*
 * KASANÉ — Tech & Spec exploded wireframe (matches the live blueprint look).
 *
 * keyboard-v3.glb ships 12 discrete part meshes. The live site renders them as
 * a white see-through wireframe (edge lines on black) exploded vertically, and
 * assembles → explodes on load. Hovering a part (list or 3D) lights its lines
 * gold and dims the rest.
 *
 * Implementation: each part keeps an invisible-but-pickable solid mesh (for
 * raycasting) plus a white EdgesGeometry LineSegments child that is what you see.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";

const lerp = (a, b, t) => a + (b - a) * t;

// vertical explode factor per part (× model size), signed: + up.
const EXPLODE = {
  "top-case": 1.45, "keycaps": 1.05, "media-knob": 1.35, "switches": 0.62,
  "media-knob-module": 0.36, "stabilisers": 0.3, "plate": 0.14, "pcb-board": -0.1,
  "screws": -0.34, "bottom-case": -0.55, "metal-tag": -0.72, "feet": -0.92,
};

const COL_IDLE = new THREE.Color(0xdfe3ea);
const COL_DIM = new THREE.Color(0x4c5262);
const COL_HOT = new THREE.Color(0xe6c37c);

export async function initTechSpecScene(opts = {}) {
  const { canvas, assetBase = "assets", onReady = () => {}, onHover = () => {} } = opts;
  if (!canvas) throw new Error("initTechSpecScene: canvas is required");
  const base = assetBase.replace(/\/$/, "");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  const draco = new DRACOLoader();
  draco.setDecoderPath(`${base}/draco/`);
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);
  const gltf = await new Promise((res, rej) =>
    loader.load(`${base}/models/tech-and-spec/keyboard-v3.glb`, res, undefined, rej)
  );

  const pickMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });

  const parts = []; // { key, mesh, line, lineMat, home, up }
  const pickables = [];
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const key = (o.name || "").toLowerCase().replace(/\.?\d{3}$/, "");
    o.material = pickMat;            // invisible but raycastable
    o.frustumCulled = false;
    o.userData.key = key;
    const edges = new THREE.EdgesGeometry(o.geometry, 24);
    const lineMat = new THREE.LineBasicMaterial({ color: COL_IDLE.clone(), transparent: true, opacity: 0.9 });
    const line = new THREE.LineSegments(edges, lineMat);
    line.frustumCulled = false;
    o.add(line);
    o.userData.line = line;
    o.userData.lineMat = lineMat;
    pickables.push(o);
  });

  const group = new THREE.Group();
  group.add(gltf.scene);
  scene.add(group);

  // recenter + frame
  const box = new THREE.Box3().setFromObject(gltf.scene);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  gltf.scene.position.sub(center);
  const step = size * 0.12;

  gltf.scene.traverse((o) => {
    if (o.isMesh && o.userData.key) {
      const key = o.userData.key;
      parts.push({
        key, mesh: o, line: o.userData.line, lineMat: o.userData.lineMat,
        home: o.position.clone(), up: (EXPLODE[key] || 0) * step,
      });
    }
  });

  const dist = size * 1.55;
  camera.position.set(0, dist * 0.24, dist);
  camera.lookAt(0, 0, 0);

  /* ---- state ---- */
  let explode = 0;
  let explodeTarget = 0;       // starts assembled, animates to 1 on ready
  let active = null;
  const tmp = new THREE.Vector3();

  function paint() {
    for (const p of parts) {
      const c = !active ? COL_IDLE : (p.key === active ? COL_HOT : COL_DIM);
      p.lineMat.color.copy(c);
      p.lineMat.opacity = !active ? 0.9 : (p.key === active ? 1 : 0.28);
    }
  }
  function setActive(key) { active = key; paint(); }
  paint();

  /* ---- raycast hover ---- */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let hovering = null;
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    const key = hit ? hit.object.userData.key : null;
    if (key !== hovering) { hovering = key; setActive(key); onHover(key); }
  };
  canvas.addEventListener("mousemove", onMove);
  canvas.addEventListener("mouseleave", () => { hovering = null; setActive(null); onHover(null); });

  const mouse = { x: 0 };
  const onWin = (e) => { mouse.x = (e.clientX / window.innerWidth) * 2 - 1; };
  window.addEventListener("mousemove", onWin);

  const onResize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener("resize", onResize);
  onResize();

  const clock = new THREE.Clock();
  let raf = 0;
  const render = () => {
    raf = requestAnimationFrame(render);
    const dt = clock.getDelta();
    explode = lerp(explode, explodeTarget, Math.min(2.2 * dt, 1)); // assemble → explode
    for (const p of parts) {
      const lift = active && p.key === active ? step * 0.22 : 0;
      tmp.copy(p.home);
      tmp.y += p.up * explode + lift;
      p.mesh.position.lerp(tmp, Math.min(7 * dt, 1));
    }
    // gentle parallax only (ref view is static)
    group.rotation.y = lerp(group.rotation.y, 0.16 * mouse.x, Math.min(2 * dt, 1));
    renderer.render(scene, camera);
  };
  render();

  // assemble → explode intro shortly after load
  setTimeout(() => { explodeTarget = 1; }, 450);
  setTimeout(onReady, 300);

  return {
    setActive,
    setExplode: (t) => { explodeTarget = t; },
    dispose() {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousemove", onWin);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    },
  };
}
