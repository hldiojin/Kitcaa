/*
 * KASANÉ — scroll-driven 3D keyboard scene.
 *
 * Faithful reconstruction of kasane-keyboard.com's home hero, rebuilt on
 * plain three.js + GSAP ScrollTrigger (the original ships react-three-fiber
 * + @react-three/drei; this module reproduces the same technique framework-
 * agnostically so it runs identically in a standalone page and inside Next.js).
 *
 * Technique (verified against the site's real bundle, chunk 936):
 *   - Every model carries a baked Blender animation. A single ScrollTrigger
 *     (`#threeDScrollSection`, start "top top" / end "bottom bottom", scrub)
 *     drives each clip's playback time = clip.duration * scrollProgress.
 *   - The camera is not key-framed in code: `camera-position-v1.glb` and
 *     `camera-target-v1.glb` contain animated empties (`camera-position-control`
 *     / `camera-target`) whose scrubbed world position the camera lerps toward
 *     (0.04 for position, 0.05 for look-at) for buttery smoothing.
 *   - Lighting is a single drei <Environment preset="studio" intensity 0.1>.
 *     We stand that in with three's RoomEnvironment at the same 0.1 intensity.
 *   - Camera fov 25 (30 on mobile / <768px). Materials are MeshStandard with
 *     real PBR webp maps + a baked keycaps diffuse atlas.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MODELS = {
  keyboard: "models/home/keyboard-v9.glb",
  cameraPosition: "models/home/camera-position-v1.glb",
  cameraTarget: "models/home/camera-target-v1.glb",
  treeBranch: "models/home/tree-branch-v3.glb",
  deskSetUp: "models/home/desk-set-up-v3.glb",
};

const lerp = (a, b, t) => a + (b - a) * t;

export async function initKasaneScene(opts = {}) {
  const {
    canvas,
    assetBase = "assets",
    triggerSelector = "#threeDScrollSection",
    onProgress = () => {},
    onReady = () => {},
  } = opts;
  if (!canvas) throw new Error("initKasaneScene: canvas is required");

  const base = assetBase.replace(/\/$/, "");
  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || window.innerWidth < 768;

  /* ---- renderer (matches drei <Canvas> defaults: sRGB + ACES) ---- */
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 30 : 25,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 4.25);

  /* ---- studio environment (only light source), intensity 0.1 ---- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  if ("environmentIntensity" in scene) scene.environmentIntensity = 0.32;

  /* ---- loaders (keyboard is KHR_draco compressed) ---- */
  const draco = new DRACOLoader();
  draco.setDecoderPath(`${base}/draco/`);
  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(draco);
  const texLoader = new THREE.TextureLoader();
  const loadTex = (path, { srgb = false, flipY = false } = {}) => {
    const t = texLoader.load(`${base}/${path}`);
    t.flipY = flipY;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  };
  const loadGLB = (path) =>
    new Promise((res, rej) =>
      gltfLoader.load(`${base}/${path}`, res, undefined, rej)
    );

  /* ---- load everything ---- */
  let loaded = 0;
  const total = Object.keys(MODELS).length;
  const tick = () => onProgress(Math.round((++loaded / total) * 100));
  const [kb, camPos, camTgt, tree, desk] = await Promise.all(
    Object.values(MODELS).map((p) => loadGLB(p).then((g) => (tick(), g)))
  );

  /* ---- scroll-scrubbed animation mixers ---- */
  const mixers = [];
  const scrubbed = []; // { mixer, actions:[{action,duration}] }
  function registerClips(gltf, root) {
    if (!gltf.animations || !gltf.animations.length) return null;
    const mixer = new THREE.AnimationMixer(root);
    const actions = gltf.animations.map((clip) => {
      const action = mixer.clipAction(clip);
      action.play();
      action.paused = true;
      action.setLoop(THREE.LoopOnce);
      return { action, duration: clip.duration };
    });
    mixers.push(mixer);
    const entry = { mixer, actions };
    scrubbed.push(entry);
    return entry;
  }

  /* ---- keyboard: real PBR / baked materials (chunk 936:35-111) ---- */
  const keycaps = loadTex(
    isMobile
      ? "textures/home/keyboard/keycaps/keycaps-diffuse-2K.webp"
      : "textures/home/keyboard/keycaps/keycaps-diffuse-4K.webp",
    { srgb: true }
  );
  const caseRearNormal = loadTex(
    "textures/home/keyboard/outer-case/outer-case-rear-normal-2K.webp"
  );
  const caseRearRough = loadTex(
    "textures/home/keyboard/outer-case/outer-case-rear-roughness-2K.webp"
  );
  const caseFrontRough = loadTex(
    "textures/home/keyboard/outer-case/outer-case-front-roughness-1K.webp"
  );
  const switchNormal = loadTex(
    "textures/home/keyboard/switch-knob-module/switch-knob-module-normal.webp"
  );
  const switchRough = loadTex(
    "textures/home/keyboard/switch-knob-module/switch-knob-module-roughness.webp"
  );
  for (const t of [switchNormal, switchRough]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(250, 250);
    t.channel = 1;
  }

  const M = {
    keycaps: new THREE.MeshStandardMaterial({ map: keycaps, roughness: 1, metalness: 0 }),
    caseRear: new THREE.MeshStandardMaterial({ color: 0x000000, normalMap: caseRearNormal, roughnessMap: caseRearRough, metalness: 0.75 }),
    caseFront: new THREE.MeshStandardMaterial({ color: 0x000000, roughnessMap: caseFrontRough, metalness: 0.2 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd1b769, roughness: 0.3, metalness: 0.75 }),
    goldSolid: new THREE.MeshStandardMaterial({ color: 0xd1b769, roughness: 0.3, metalness: 1 }),
    switchRed: new THREE.MeshStandardMaterial({ color: 0xca2824, normalMap: switchNormal, roughnessMap: switchRough, metalness: 0.2 }),
    switchDark: new THREE.MeshStandardMaterial({ color: 0x000000, normalMap: switchNormal, roughnessMap: switchRough }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb4b4b4, roughness: 0.35, metalness: 1 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe7e7e7, roughness: 0.175, metalness: 1 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x1c1c1c, roughness: 0.2, metalness: 1 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x232323, roughness: 0.45, metalness: 0 }),
  };

  function assignKeyboardMaterial(mesh) {
    const n = (mesh.name || "").toLowerCase();
    const has = (...k) => k.some((x) => n.includes(x));
    if (has("keycap")) return M.keycaps;
    if (has("outer-case", "case")) return n.includes("front") ? M.caseFront : M.caseRear;
    if (has("switch", "knob")) return M.switchRed;
    if (has("stabilis", "metall", "screw", "plate")) return M.steel;
    if (has("rubber", "feet")) return M.rubber;
    if (has("knob", "dial", "ring", "accent", "tag", "badge")) return M.gold;
    return M.darkMetal;
  }

  const keyboardRoot = kb.scene;
  keyboardRoot.traverse((o) => {
    if (o.isMesh) {
      o.material = assignKeyboardMaterial(o);
      o.material.envMapIntensity = 0.3;
      o.frustumCulled = false;
    }
  });

  /* ---- desk + tree: MeshStandard with a single baked diffuse map ---- */
  function applyBakedMap(gltf, texPath) {
    const tex = loadTex(texPath, { srgb: true });
    const mat = new THREE.MeshStandardMaterial({ map: tex });
    mat.envMapIntensity = 0.3;
    gltf.scene.traverse((o) => {
      if (o.isMesh) {
        o.material = mat;
        o.frustumCulled = false;
      }
    });
    return mat;
  }
  applyBakedMap(tree, "textures/home/tree-branch/tree-branch-2K.webp");
  applyBakedMap(desk, "textures/home/desk-set-up/desk-set-up-2K.webp");

  /* ---- parallax group holds the visible props (chunk 936:2334) ---- */
  const propGroup = new THREE.Group();
  propGroup.add(keyboardRoot, tree.scene, desk.scene);
  scene.add(propGroup);

  registerClips(kb, keyboardRoot);
  registerClips(tree, tree.scene);
  registerClips(desk, desk.scene);

  /* ---- camera rigs: empties whose scrubbed motion the camera follows ---- */
  scene.add(camPos.scene, camTgt.scene);
  const camPosEntry = registerClips(camPos, camPos.scene);
  const camTgtEntry = registerClips(camTgt, camTgt.scene);
  const camPosCtrl = camPos.scene.getObjectByName("camera-position-control");
  const camTgtCtrl = camTgt.scene.getObjectByName("camera-target");

  const desiredCamPos = new THREE.Vector3(0, 0, 4.25);
  const desiredTarget = new THREE.Vector3(0, 0, 0);
  const smoothedTarget = new THREE.Vector3(0, 0, 0);
  const tmp = new THREE.Vector3();

  const applyScrub = (progress) => {
    for (const { mixer, actions } of scrubbed) {
      for (const { action, duration } of actions) action.time = duration * progress;
      mixer.update(0); // write the paused pose to the bindings
    }
    if (camPosCtrl) desiredCamPos.copy(camPosCtrl.getWorldPosition(tmp));
    if (camTgtCtrl) desiredTarget.copy(camTgtCtrl.getWorldPosition(tmp));
  };

  // Prime pose at progress 0 so nothing pops before the first scroll frame.
  applyScrub(0);
  if (camPosCtrl) camera.position.copy(desiredCamPos);
  if (camTgtCtrl) {
    smoothedTarget.copy(desiredTarget);
    camera.lookAt(smoothedTarget);
  }

  const trigger = document.querySelector(triggerSelector);
  const st = ScrollTrigger.create({
    trigger,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => applyScrub(self.progress),
  });

  /* ---- mouse parallax (chunk 936:2315-2329) ---- */
  const mouse = { x: 0, y: 0 };
  const onMouse = (e) => {
    mouse.x = -(2 * (e.clientX / window.innerWidth)) - 1;
    mouse.y = -(2 * (e.clientY / window.innerHeight)) + 1;
  };
  window.addEventListener("mousemove", onMouse);

  /* ---- resize ---- */
  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  };
  window.addEventListener("resize", onResize);

  /* ---- render loop ---- */
  const clock = new THREE.Clock();
  let raf = 0;
  const render = () => {
    raf = requestAnimationFrame(render);
    const dt = clock.getDelta();

    // position/look-at smoothing toward the scrubbed rig targets
    camera.position.lerp(desiredCamPos, 0.04);
    const k = Math.min(2.5 * dt, 1) || 0.05;
    smoothedTarget.lerp(desiredTarget, 0.05);
    camera.lookAt(smoothedTarget);

    // damped mouse parallax on the prop group
    const damp = Math.min(2.5 * dt, 1);
    propGroup.rotation.y = lerp(propGroup.rotation.y, 0.05 * mouse.x, damp);
    propGroup.rotation.x = lerp(propGroup.rotation.x, 0.05 * mouse.y, damp);

    renderer.render(scene, camera);
  };
  render();

  // 3 visible props loaded → the site waits 2s then reveals (chunk 936:2307-2313)
  setTimeout(onReady, 400);

  return {
    renderer,
    scene,
    camera,
    dispose() {
      cancelAnimationFrame(raf);
      st.kill();
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      mixers.forEach((m) => m.stopAllAction());
      renderer.dispose();
      pmrem.dispose();
    },
  };
}
