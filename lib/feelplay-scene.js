/*
 * KASANÉ — Feel & Play configurator + typing scene.
 *
 * Loads the real feel-and-play keyboard (keyboard-v4.glb, 174 nodes: every
 * keycap + switch is its own mesh) on the wood-floor plane.
 *
 * Interactions (matching the live site — keydown/keyup + pointerdown):
 *   - TYPE on your physical keyboard → the matching 3D keycap (and its switch
 *     stem) depress, then spring back on key-up.
 *   - CLICK/tap a keycap → it presses (raycast) and releases.
 *   - Swap the outer-case urushi finish (tsuya·sabi / tsuya·sumi / sabi·sumi),
 *     each with its real PBR map set.
 * Camera is a fixed 3/4 top-down view (so key travel is visible) with damped
 * mouse parallax — no continuous spin, so typing reads clearly.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createSwitchMaterials, paintSwitches, switchType, wearType } from "./switch-palette.js";

const lerp = (a, b, t) => a + (b - a) * t;
// GLTFLoader sanitizes node names, dropping the dot: "keycap-A.003" -> "keycap-A003".
// Strip the trailing 3-digit Blender suffix (with or without dot): -> "keycap-A".
const strip = (n) => (n || "").replace(/\.?\d{3}$/, "");

const FINISHES = {
  "tsuya-sabi": { base: 0x101012, roughness: 0.28, metalness: 0.1, diffuse: null,
    normal: "TSUYA-SABI-normal-1K", rough: "TSUYA-SABI-roughness-1K" },
  "tsuya-sumi": { base: 0xffffff, roughness: 0.4, metalness: 0.1,
    diffuse: "TSUYA-SUMI-diffuse-2K", normal: null, rough: null },
  "sabi-sumi": { base: 0xffffff, roughness: 1, metalness: 0.1,
    diffuse: "SABI-SUMI-diffuse-2K", normal: "SABI-SUMI-normal-1K", rough: "SABI-SUMI-roughness-1K" },
};

// KeyboardEvent.code -> keycap node base name (layout-independent).
function buildKeyMap() {
  const m = {};
  for (let c = 65; c <= 90; c++) m["Key" + String.fromCharCode(c)] = "keycap-" + String.fromCharCode(c);
  for (let d = 0; d <= 9; d++) m["Digit" + d] = "keycap-num" + d;
  for (let f = 1; f <= 12; f++) m["F" + f] = "keycap-F" + f;
  Object.assign(m, {
    Space: "keycap-SpaceBar", Enter: "keycap-Enter", Backspace: "keycap-Backspace",
    Tab: "keycap-Tab", CapsLock: "keycap-CapsLock", Escape: "keycap-Esc",
    ShiftLeft: "keycap-Shift-left", ShiftRight: "keycap-Shift-right",
    ControlLeft: "keycap-Ctrl-left", ControlRight: "keycap-Ctrl-right",
    AltLeft: "keycap-Alt", AltRight: "keycap-Alt",
    MetaLeft: "keycap-Win", MetaRight: "keycap-Win",
    Minus: "keycap-minus", Equal: "keycap-equal",
    BracketLeft: "keycap-bracket-open", BracketRight: "keycap-bracket-close",
    Backslash: "keycap-backslash", Semicolon: "keycap-semicolon", Quote: "keycap-quotation",
    Comma: "keycap-comma", Period: "keycap-period", Slash: "keycap-slash", Backquote: "keycap-backtick",
    ArrowUp: "keycap-arrow-up", ArrowDown: "keycap-arrow-down",
    ArrowLeft: "keycap-arrow-left", ArrowRight: "keycap-arrow-right",
    Delete: "keycap-Delete", End: "keycap-End", PageUp: "keycap-PgUp", PageDown: "keycap-PgDn",
  });
  return m;
}
const KEYMAP = buildKeyMap();
const PREVENT = new Set(["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", "Tab", "Backspace"]);
// keycap base -> switch base (naming quirks: SpaceBar/arrow-up differ)
const switchBase = (kc) => {
  const suffix = kc.replace("keycap-", "");
  const map = { SpaceBar: "Space", "arrow-up": "arrow-top" };
  return "switch-" + (map[suffix] || suffix);
};

export async function initFeelPlayScene(opts = {}) {
  const {
    canvas, assetBase = "assets", finish = "sabi-sumi", onReady = () => {},
    // báo ra ngoài mỗi lần một phím đi xuống / bật lên, để trang phát tiếng gõ
    onPress = () => {}, onRelease = () => {},
  } = opts;
  if (!canvas) throw new Error("initFeelPlayScene: canvas is required");
  const base = assetBase.replace(/\/$/, "");
  const T = `${base}/textures/feel-and-play`;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  if ("environmentIntensity" in scene) scene.environmentIntensity = 0.55;

  const draco = new DRACOLoader();
  draco.setDecoderPath(`${base}/draco/`);
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);
  const texLoader = new THREE.TextureLoader();
  const loadTex = (path, srgb = false) => {
    const t = texLoader.load(path);
    t.flipY = false;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  };
  const loadGLB = (p) => new Promise((res, rej) => loader.load(`${base}/${p}`, res, undefined, rej));

  const [kb, floor] = await Promise.all([
    loadGLB("models/feel-and-play/keyboard-v4.glb"),
    loadGLB("models/feel-and-play/desk-set-up-v2.glb"),
  ]);

  /* ---- shared textures + materials ---- */
  const keycaps = loadTex(`${T}/keyboard/keycaps/keycaps-diffuse-2K.webp`, true);
  const plateNormal = loadTex(`${T}/keyboard/keyboard-plate/keyboard-plate-normal-1K.webp`);
  const switches = createSwitchMaterials(0.55);

  const M = {
    keycaps: new THREE.MeshStandardMaterial({ map: keycaps, roughness: 1, metalness: 0 }),
    outer: new THREE.MeshStandardMaterial({ color: 0x101012, roughness: 0.4, metalness: 0.1 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x14171f, normalMap: plateNormal, roughness: 0.5, metalness: 0.6 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xe6c37c, roughness: 0.3, metalness: 0.9 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb4b4b4, roughness: 0.35, metalness: 1 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x1c1c1c, roughness: 0.5, metalness: 0 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1b1f29, roughness: 0.5, metalness: 0.3 }),
  };
  for (const m of Object.values(M)) m.envMapIntensity = 0.55;

  const finishMaps = {};
  function applyFinish(name) {
    const f = FINISHES[name] || FINISHES["sabi-sumi"];
    if (!finishMaps[name]) {
      finishMaps[name] = {
        map: f.diffuse ? loadTex(`${T}/keyboard/outer-case/${name}/outer-case-${f.diffuse}.webp`, true) : null,
        normalMap: f.normal ? loadTex(`${T}/keyboard/outer-case/${name}/outer-case-${f.normal}.webp`) : null,
        roughnessMap: f.rough ? loadTex(`${T}/keyboard/outer-case/${name}/outer-case-${f.rough}.webp`) : null,
      };
    }
    const maps = finishMaps[name];
    M.outer.map = maps.map;
    M.outer.normalMap = maps.normalMap;
    M.outer.roughnessMap = maps.roughnessMap;
    M.outer.color.setHex(maps.map ? 0xffffff : f.base);
    M.outer.roughness = f.roughness;
    M.outer.metalness = f.metalness;
    M.outer.needsUpdate = true;
  }
  applyFinish(finish);

  // A node with a multi-primitive mesh becomes a Group of `Cube123`, `Cube123_1`
  // children and keeps the authored name on the parent, so the meaningful name
  // has to come from the nearest named ancestor.
  const AUTO_NAME = /^(cube|body|mesh|object|plane|circle|scene)/i;
  const nodeName = (mesh) => {
    for (let o = mesh; o; o = o.parent) {
      const n = strip(o.name || "");
      if (n && !AUTO_NAME.test(n)) return n.toLowerCase();
    }
    return "";
  };

  function assign(n) {
    if (n.startsWith("keycap")) return M.keycaps;
    if (n.startsWith("switch")) return switches.linear.housing; // paintSwitches refines these
    if (n.startsWith("outer-case") && !n.includes("nails")) return M.outer;
    if (n.includes("media-knob")) return M.gold;
    if (n.includes("plate")) return M.plate;
    if (n.includes("stabilis") || n.includes("screw") || n.includes("nails")) return M.steel;
    if (n.includes("rubber") || n.includes("feet")) return M.rubber;
    return M.dark;
  }

  /* ---- index keycap + switch meshes by base name for press ---- */
  const kbRoot = kb.scene;
  const keycapByBase = {}; // base -> mesh
  const switchByBase = {};
  const keycapMeshes = []; // for raycast (click)
  // Thẻ kim loại khắc số bản giới hạn + đinh tán: ẩn đi, xem lib/kasane-scene.js.
  const TAG_NODE = /^outer-case-label/;
  kbRoot.traverse((o) => {
    if (TAG_NODE.test(strip(o.name || ""))) { o.visible = false; return; }
    if (!o.isMesh) return;
    o.material = assign(nodeName(o));
    o.frustumCulled = false;
    const b = strip(o.name);
    if (b.startsWith("keycap-")) { keycapByBase[b] = o; keycapMeshes.push(o); }
  });
  // Switches are Groups, not meshes — index the node itself so a keystroke can
  // push the whole switch down with its keycap.
  // key on the original casing — switchBase() builds "switch-Space", "switch-A"
  const switchSkins = []; // { base, stem, parts } — để thay màu cả bàn phím sau này
  paintSwitches(kbRoot, switches, (base, node, stem, parts) => {
    switchByBase[strip(node.name)] = node;
    switchSkins.push({ base, stem, parts });
  });

  // Chọn một dòng switch → cả bàn phím "mặc" màu dòng đó, giúp người mới thấy
  // ngay mình đang nghe và đang gõ thử con nào. null = về lại bộ trộn 4 màu.
  function setSwitchType(type) {
    for (const s of switchSkins) {
      wearType(switches, type || switchType(s.base.slice(7)), s.stem, s.parts);
    }
  }

  // Tháo keycap ra. Người mới gần như chưa bao giờ nhìn thấy bên dưới lớp keycap
  // có gì — và đây cũng là cách duy nhất để thấy được màu switch vừa chọn, vì ở
  // góc nhìn này keycap che kín toàn bộ lớp switch.
  const setKeycaps = (v) => { for (const m of keycapMeshes) m.visible = v; };

  // wood floor
  const woodTex = loadTex(`${T}/desk-set-up/wood-floor/wood-floor-2K.webp`, true);
  const floorMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.8, metalness: 0 });
  floorMat.envMapIntensity = 0.55;
  floor.scene.traverse((o) => { if (o.isMesh) { o.material = floorMat; o.frustumCulled = false; } });

  const group = new THREE.Group();
  group.add(kbRoot, floor.scene);
  scene.add(group);

  /* ---- frame the keyboard (3/4 top-down, keys visible) ---- */
  const box = new THREE.Box3().setFromObject(kbRoot);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  kbRoot.position.sub(center);
  floor.scene.position.sub(center);
  group.rotation.x = -0.32; // tip the top toward the camera so key travel reads
  const dist = size * 0.92;
  camera.position.set(0, dist * 0.62, dist * 0.72);
  camera.lookAt(0, 0, 0);

  const TRAVEL = size * 0.02; // keycap press depth (world-down)

  // Press direction = world DOWN, converted into a mesh's parent-local space
  // (the keycaps' local Y is not vertical, so moving position.y slid them
  // sideways invisibly — this presses straight into the board instead).
  kbRoot.updateWorldMatrix(true, true);
  const WORLD_DOWN = new THREE.Vector3(0, -1, 0);
  const _q = new THREE.Quaternion();
  const localPressAxis = (mesh) => {
    const parent = mesh.parent || mesh;
    parent.getWorldQuaternion(_q).invert();
    return WORLD_DOWN.clone().applyQuaternion(_q).normalize();
  };

  /* ---- press state: base -> {mesh, home, axis, switch, homeS, amt, down} ---- */
  const pressed = new Map();
  function registerPress(base) {
    const cap = keycapByBase[base];
    if (!cap) return null;
    let e = pressed.get(base);
    if (!e) {
      const sw = switchByBase[switchBase(base)] || null;
      e = {
        cap, home: cap.position.clone(), axis: localPressAxis(cap),
        sw, homeS: sw ? sw.position.clone() : null, axisS: sw ? localPressAxis(sw) : null,
        amt: 0, down: false,
      };
      pressed.set(base, e);
    }
    return e;
  }
  // Dòng switch nằm dưới một keycap cụ thể — khi bàn phím đang đeo đủ bốn màu,
  // mỗi phím phát đúng tiếng của con switch bạn đang nhìn thấy.
  const keyType = (capBase) => switchType(switchBase(capBase).slice(7).toLowerCase());

  // chỉ báo ra ngoài khi trạng thái đổi thật, để một lần gõ ra đúng một tiếng
  const setDown = (base, down) => {
    const e = registerPress(base);
    if (!e || e.down === down) return;
    e.down = down;
    (down ? onPress : onRelease)(base, keyType(base));
  };

  /* ---- keyboard typing ---- */
  const onKeyDown = (ev) => {
    const ae = document.activeElement;
    if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
    const b = KEYMAP[ev.code];
    if (!b) return;
    if (PREVENT.has(ev.code)) ev.preventDefault();
    if (ev.repeat) return;
    setDown(b, true);
  };
  const onKeyUp = (ev) => { const b = KEYMAP[ev.code]; if (b) setDown(b, false); };
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  /* ---- click / tap a keycap to press it ---- */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let clickedBase = null;
  const pickBase = (clientX, clientY) => {
    const r = canvas.getBoundingClientRect();
    ndc.x = ((clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(keycapMeshes, false)[0];
    return hit ? strip(hit.object.name) : null;
  };
  const onPointerDown = (e) => {
    const b = pickBase(e.clientX, e.clientY);
    if (b) { clickedBase = b; setDown(b, true); }
  };
  const onPointerUp = () => { if (clickedBase) { setDown(clickedBase, false); clickedBase = null; } };
  canvas.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointerup", onPointerUp);

  /* ---- mouse parallax (no continuous spin) ---- */
  const mouse = { x: 0, y: 0 };
  const onMouse = (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("mousemove", onMouse);

  const onResize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener("resize", onResize);
  onResize();

  const baseRotX = -0.32;
  const clock = new THREE.Clock();
  let raf = 0;
  const render = () => {
    raf = requestAnimationFrame(render);
    const dt = clock.getDelta();
    const k = Math.min(14 * dt, 1); // snappy key spring
    for (const e of pressed.values()) {
      e.amt = lerp(e.amt, e.down ? 1 : 0, k);
      e.cap.position.copy(e.home).addScaledVector(e.axis, e.amt * TRAVEL);
      if (e.sw) e.sw.position.copy(e.homeS).addScaledVector(e.axisS, e.amt * TRAVEL * 0.5);
    }
    const damp = Math.min(2.5 * dt, 1);
    group.rotation.y = lerp(group.rotation.y, 0.18 * mouse.x, damp);
    group.rotation.x = lerp(group.rotation.x, baseRotX + 0.06 * mouse.y, damp);
    renderer.render(scene, camera);
  };
  render();
  setTimeout(onReady, 300);

  return {
    setFinish: applyFinish,
    setSwitchType,
    setKeycaps,
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      pmrem.dispose();
    },
  };
}
