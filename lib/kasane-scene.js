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
 *   - Lighting: the reference ships a single drei <Environment preset="studio">
 *     (a RoomEnvironment). That room is a dim grey box, which rendered the dark
 *     case as a flat silhouette — no highlight anywhere on it, so the board read
 *     as a cut-out sticker rather than an object. It is replaced here by a bright
 *     studio probe (gradient dome + three softboxes, PMREM-filtered) plus a
 *     four-light rig and one shadow-casting sun. See `studioEnvironment`.
 *   - Camera fov 25 (30 on mobile / <768px). Materials are MeshStandard with
 *     real PBR webp maps + a baked keycaps diffuse atlas.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createSwitchMaterials, paintSwitches } from "./switch-palette.js";

gsap.registerPlugin(ScrollTrigger);

const MODELS = {
  keyboard: "models/home/keyboard-v9.glb",
  cameraPosition: "models/home/camera-position-v1.glb",
  cameraTarget: "models/home/camera-target-v1.glb",
  treeBranch: "models/home/tree-branch-v3.glb",
  deskSetUp: "models/home/desk-set-up-v3.glb",
};

const lerp = (a, b, t) => a + (b - a) * t;
// GLTFLoader sanitizes node names, dropping the dot: "switch-A.004" -> "switch-A004".
// Strip the trailing 3-digit Blender suffix (with or without dot): -> "switch-A".
const strip = (n) => (n || "").replace(/\.?\d{3}$/, "");

/*
 * Bản đồ môi trường: cái quyết định một vật kim loại trông có thật hay không.
 *
 * Mọi điểm sáng chạy dọc thân nhôm, mọi vệt phản chiếu trên núm xoay đều là
 * hình phản chiếu của căn phòng quanh nó. RoomEnvironment của three là một hộp
 * xám tối — phản chiếu vào thân phím đen thì gần như không thấy gì, nên bàn phím
 * hiện ra như một mảng đặc phẳng lì. Ở đây dựng hẳn một phòng chụp sáng: vòm
 * chuyển sắc từ trắng trên đỉnh xuống nền ấm dưới sàn, cộng ba tấm hắt sáng
 * (softbox) đặt như bàn chụp ảnh sản phẩm. PMREM sẽ làm mờ nó thành bản đồ
 * phản chiếu theo từng độ nhám.
 */
function studioEnvironment() {
  const s = new THREE.Scene();

  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, "#ffffff");   // trần
  g.addColorStop(0.46, "#e9ecf3");
  g.addColorStop(0.54, "#cfc9bd"); // đường chân trời
  g.addColorStop(1, "#8b8377");   // sàn
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  s.add(new THREE.Mesh(
    new THREE.SphereGeometry(12, 24, 16),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide })
  ));

  // Softbox = mặt phẳng phát sáng. Cường độ vượt 1 nên phải đi qua emissive
  // (render target của PMREM là half-float, giữ được dải sáng HDR).
  const box = (w, h, x, y, z, intensity, color) => {
    const m = new THREE.MeshStandardMaterial({ color: 0x000000, side: THREE.DoubleSide });
    m.emissive.setHex(color);
    m.emissiveIntensity = intensity;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    p.position.set(x, y, z);
    p.lookAt(0, 0, 0);
    s.add(p);
  };
  // Cường độ để vừa phải: softbox quá gắt thì bề mặt kim loại sẫm phản chiếu
  // trọn tấm sáng đó và cả thân phím bạc trắng ra — hỏng đúng thứ đang muốn giữ.
  box(7, 3.4, 0.5, 6.5, 1.6, 3.1, 0xfff7ec);  // softbox chính, treo trên cao
  box(5, 6, -7, 1.8, 3.4, 1.25, 0xdfe9ff);    // hắt phụ lạnh, bên trái
  box(5, 6, 6.6, 2.4, -3.2, 1.6, 0xffe7d0);   // viền ấm, chếch sau phải
  box(12, 12, 0, -6.5, 0, 0.55, 0xf3ece0);    // sàn hắt ngược lên

  return s;
}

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

  /* ---- renderer (drei <Canvas> defaults, nhưng tone map đổi sang Neutral) ---- */
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  // Trên màn hình 1x, khử răng cưa MSAA vẫn để lại cạnh phím lởm chởm và chữ
  // trên keycap rung khi cuộn. Vẽ ở 1.5x rồi thu về là cách lấy lại nét chắc ăn
  // nhất; máy di động giữ nguyên tỉ lệ thật để khỏi tụt khung hình.
  const dpr = Math.min(isMobile ? window.devicePixelRatio : Math.max(window.devicePixelRatio, 1.5), 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Khronos PBR Neutral thay cho ACES. ACES bóp vùng tối lại và rút bớt sắc độ
  // — đúng hai thứ khiến thân phím sẫm trông như một mảng bẹt. Neutral giữ
  // nguyên màu và độ tương phản của vật liệu; nó sinh ra để dựng ảnh sản phẩm.
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 30 : 25,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 4.25);

  /* ---- phòng chụp sáng + rig bốn đèn + một mặt trời đổ bóng ---- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = studioEnvironment();
  const envTex = pmrem.fromScene(studio, 0.03).texture;
  studio.traverse((o) => {
    o.geometry?.dispose();
    o.material?.map?.dispose();
    o.material?.dispose();
  });
  scene.environment = envTex;
  if ("environmentIntensity" in scene) scene.environmentIntensity = 1;

  // The key light rides over the camera's shoulder. The rig flies all the way
  // around the board, so a fixed key would leave the switch layer backlit for
  // most of the scroll — this keeps whatever you're looking at lit from your side.
  // Hạ từ 2.1 xuống, vì giờ phần lớn ánh sáng đến từ bản đồ môi trường; giữ
  // nguyên mức cũ thì mặt phím cháy trắng và lại mất hết khối.
  const keyLight = new THREE.DirectionalLight(0xfff3e4, 1.6);
  const KEY_OFFSET = new THREE.Vector3(1.2, 1.6, 0.4); // in camera space
  // Đèn phụ để nhạt màu: thân nhôm gần như đen nên toàn bộ màu người xem thấy
  // là màu của đèn. Xanh đậm một chút thôi là cả chiếc phím ngả tím, trông nhựa.
  const fillLight = new THREE.DirectionalLight(0xe6eeff, 0.3);
  fillLight.position.set(-3.2, 1.2, 1.6);
  const rimLight = new THREE.DirectionalLight(0xffd6ab, 0.8);
  rimLight.position.set(-1.4, 2.2, -3.4);

  // Mặt trời đứng yên và là đèn duy nhất đổ bóng. Bóng phải bám theo vật chứ
  // không theo máy quay — gắn vào đèn chính (vốn xoay cùng camera) thì cứ cuộn
  // là bóng lại quét ngang mặt bàn, nhìn chóng mặt. Đây cũng là thứ khiến bàn
  // phím "đặt" xuống mặt bàn thay vì lơ lửng dán lên nền.
  const sun = new THREE.DirectionalLight(0xfff6ea, 1.45);
  sun.castShadow = true;
  sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
  // Khung bóng chỉ ôm đúng chiếc bàn phím nên một texel ≈ 0.0008 đơn vị, trong
  // khi khe giữa hai keycap rộng cỡ 0.008. normalBias mặc định kiểu 0.02 (≈24
  // texel) đủ để xóa sạch mọi vệt tối trong khe — mà đó lại chính là thứ cho
  // thấy các phím là những khối rời nhau.
  sun.shadow.bias = -0.00012;
  sun.shadow.normalBias = 0.0015;
  sun.shadow.radius = 2;

  scene.add(keyLight, keyLight.target, fillLight, rimLight, sun, sun.target,
    new THREE.HemisphereLight(0xf1f5ff, 0x6d6355, 0.5));

  /* ---- loaders (keyboard is KHR_draco compressed) ---- */
  const draco = new DRACOLoader();
  draco.setDecoderPath(`${base}/draco/`);
  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(draco);
  const texLoader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const loadTex = (path, { srgb = false, flipY = false } = {}) => {
    const t = texLoader.load(`${base}/${path}`);
    t.flipY = flipY;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    // Máy quay gần như luôn nhìn chếch mặt phím, tức là bản đồ keycap bị nén
    // rất mạnh theo một chiều. Không bật lọc dị hướng thì mipmap chọn mức quá
    // mờ: chữ trên phím nhòe ra và rung khi cuộn — phần lớn cảm giác "thô,
    // không sắc nét" đến từ đúng chỗ này.
    t.anisotropy = maxAniso;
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
  // The reference bundle tiled the switch normal/roughness maps 250× on uv2; at
  // the scale these are ever seen that detail is sub-pixel and the tiled
  // roughness only crushed them to black, so plain plastic shading is used.
  const switches = createSwitchMaterials(1, { stemRoughness: 0.3, housingRoughness: 0.45 });

  const M = {
    // Keycap: bản bake khuếch tán, và bản bake ấy gần như đen (màu trung bình
    // của các đảo UV chỉ khoảng #1a1c1b). Một mặt đen thì không còn chỗ nào cho
    // sắc độ diễn tả hình khối — toàn bộ khối phải do phản chiếu gánh. Đó cũng
    // là lý do thợ ảnh chụp đồ đen bằng softbox lớn. roughness cũ để 1, tức là
    // tắt sạch phản chiếu, nên cả bàn phím dồn thành một mảng đặc.
    keycaps: new THREE.MeshPhysicalMaterial({ map: keycaps, roughness: 0.34, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.32 }),
    // Nhôm anod. metalness 0.62 là "nửa kim loại nửa nhựa" — thứ không tồn tại
    // ngoài đời và luôn cho ra bề mặt đùng đục. Đẩy lên gần 1 và nâng màu gốc
    // từ #14171f lên xám chì để thân phím còn thấy được khối trên nền giấy sáng.
    caseRear: new THREE.MeshStandardMaterial({ color: 0x282a2e, normalMap: caseRearNormal, roughnessMap: caseRearRough, roughness: 0.45, metalness: 0.9 }),
    caseFront: new THREE.MeshStandardMaterial({ color: 0x2f3138, roughnessMap: caseFrontRough, roughness: 0.55, metalness: 0.55 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xe8c684, roughness: 0.24, metalness: 0.9 }),
    goldSolid: new THREE.MeshStandardMaterial({ color: 0xe8c684, roughness: 0.26, metalness: 1 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xa8a8a8, roughness: 0.34, metalness: 1 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xdedede, roughness: 0.16, metalness: 1 }),
    pcb: new THREE.MeshStandardMaterial({ color: 0x16382f, roughness: 0.66, metalness: 0.25 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x24282f, roughness: 0.38, metalness: 1 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x282828, roughness: 0.5, metalness: 0 }),
  };

  // Trước đây vòng traverse gán đồng loạt envMapIntensity = 0.7 cho mọi thứ, tức
  // là kim loại và nhựa nhận phản chiếu bằng nhau — chẳng còn gì để phân biệt
  // chất liệu. Mỗi chất một mức riêng.
  const ENV = {
    keycaps: 1.25, caseRear: 1.15, caseFront: 1, gold: 1.3, goldSolid: 1.3,
    steel: 1.05, chrome: 1.15, pcb: 0.75, darkMetal: 0.9, rubber: 0.5,
  };
  for (const [k, v] of Object.entries(ENV)) M[k].envMapIntensity = v;

  // Đoạn giữa hoạt cảnh máy quay áp sát thân phím tới mức một hạt của bản đồ
  // pháp tuyến choán vài chục pixel. Ở tỉ lệ 1 thì lớp nhám anod phóng to thành
  // sạn sỏi — chính là cái vẻ "thô" trông rất giả. Hạ xuống 0.16 thì vẫn còn
  // hạt mịn của bề mặt phun cát, nhưng khối lớn của thân phím sạch trở lại.
  M.caseRear.normalScale.set(0.16, 0.16);

  // GLTFLoader splits a multi-material node into `Cube123`, `Cube123_1`, … child
  // meshes and leaves the authored name ("switch-A.004") on the parent, so the
  // meaningful name has to come from the nearest named ancestor. Missing this is
  // why every switch used to fall through to the dark-metal default.
  const AUTO_NAME = /^(cube|body|mesh|object|plane|circle|scene)/i;
  const nodeName = (mesh) => {
    for (let o = mesh; o; o = o.parent) {
      const n = strip(o.name || "");
      if (n && !AUTO_NAME.test(n)) return n.toLowerCase();
    }
    return "";
  };

  function assignKeyboardMaterial(n) {
    const has = (...k) => k.some((x) => n.includes(x));
    if (has("keycap")) return M.keycaps;
    if (has("outer-case", "case")) return n.includes("front") ? M.caseFront : M.caseRear;
    if (has("media-knob")) return n.includes("module") ? M.darkMetal : M.gold;
    if (has("switch", "knob")) return switches.linear.housing; // paintSwitches refines these
    if (has("pcb")) return M.pcb;
    if (has("stabilis", "metall", "screw", "plate")) return M.steel;
    if (has("rubber", "feet")) return M.rubber;
    if (has("dial", "ring", "accent", "tag", "badge")) return M.gold;
    return M.darkMetal;
  }

  // Thẻ kim loại khắc số ("KASANE 001/100") và bộ đinh tán của nó thuộc câu
  // chuyện một sản phẩm bản giới hạn. Kitca là trang hướng dẫn, nên thẻ được ẩn
  // khỏi mọi mô hình thay vì đổi chữ khắc — chữ nằm trong hình khối đã bake.
  const TAG_NODE = /^outer-case-label/;

  const keyboardRoot = kb.scene;
  keyboardRoot.traverse((o) => {
    if (TAG_NODE.test(strip(o.name || ""))) { o.visible = false; return; }
    if (o.isMesh) {
      o.material = assignKeyboardMaterial(nodeName(o));
      o.frustumCulled = false;
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  paintSwitches(keyboardRoot, switches);

  /* ---- desk + tree: MeshStandard with a single baked diffuse map ---- */
  function applyBakedMap(gltf, texPath, { cast = false, receive = false } = {}) {
    const tex = loadTex(texPath, { srgb: true });
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
    mat.envMapIntensity = 0.45; // diffuse is a full bake — keep the props from washing out
    gltf.scene.traverse((o) => {
      if (o.isMesh) {
        o.material = mat;
        o.frustumCulled = false;
        o.castShadow = cast;
        o.receiveShadow = receive;
      }
    });
    return mat;
  }
  // Ánh sáng của hai món này đã được bake sẵn vào bản đồ màu, nên chúng chỉ
  // *nhận* bóng chứ không tự đổ bóng lên nhau — đổ chồng lên phần bake là tối
  // gấp đôi. Riêng mặt bàn nhận bóng của bàn phím: đó là cái neo vật xuống bàn.
  applyBakedMap(tree, "textures/home/tree-branch/tree-branch-2K.webp");
  applyBakedMap(desk, "textures/home/desk-set-up/desk-set-up-2K.webp", { receive: true });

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

  /* ---- khung bóng đổ: ôm trọn bàn phím ở mọi mốc của hoạt cảnh ----
     Bàn phím tách lớp dần theo tiến độ cuộn, nên hộp bao ở mốc 0 nhỏ hơn hẳn
     ở mốc 1. Lấy hợp của vài mốc rồi mới đặt khung, bằng không nửa sau của
     cảnh sẽ có lớp bị cắt cụt khỏi bản đồ bóng. */
  {
    const union = new THREE.Box3();
    const one = new THREE.Box3();
    for (const p of [0, 0.25, 0.5, 0.75, 1]) {
      applyScrub(p);
      keyboardRoot.updateWorldMatrix(true, true);
      union.union(one.setFromObject(keyboardRoot));
    }
    const sph = union.getBoundingSphere(new THREE.Sphere());
    const r = Math.max(sph.radius, 0.5) * 1.3;
    const cam = sun.shadow.camera;
    cam.left = -r; cam.right = r; cam.top = r; cam.bottom = -r;
    cam.near = 0.2; cam.far = r * 9;
    cam.updateProjectionMatrix();
    sun.position.copy(sph.center).add(new THREE.Vector3(2.2, 4.4, 2.8).setLength(r * 3.4));
    sun.target.position.copy(sph.center);
    sun.target.updateMatrixWorld();
  }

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
    // Cần đưa tỉ lệ [0,1] về [-1,1]. Dòng cũ thiếu cặp ngoặc — `-(2x) - 1` cho
    // ra khoảng [-1,-3], nên hễ rê chuột là cả cụm bị xoay lệch hẳn sang một
    // bên và không bao giờ về lại chính diện.
    mouse.x = 1 - 2 * (e.clientX / window.innerWidth);
    mouse.y = 1 - 2 * (e.clientY / window.innerHeight);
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
    smoothedTarget.lerp(desiredTarget, 0.05);
    camera.lookAt(smoothedTarget);

    // key light rides over the camera's shoulder, aimed at whatever it looks at
    keyLight.position.copy(KEY_OFFSET).applyQuaternion(camera.quaternion).add(camera.position);
    keyLight.target.position.copy(smoothedTarget);
    keyLight.target.updateMatrixWorld();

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
    /* Nhảy thẳng tới một mốc của hoạt cảnh rồi vẽ ngay một khung — không cuộn,
       không chờ máy quay trôi tới. Dùng để soi từng chặng khi chỉnh ánh sáng
       hoặc chất liệu; ngoài ra không có gì gọi tới. */
    preview(p) {
      applyScrub(p);
      camera.position.copy(desiredCamPos);
      smoothedTarget.copy(desiredTarget);
      camera.lookAt(smoothedTarget);
      renderer.render(scene, camera);
      return p;
    },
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
