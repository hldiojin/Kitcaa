/*
 * KITCA — the four switch colours, shared by every 3D scene.
 *
 * These are the stem colours of the real product photos in
 * public/assets/images/home/switch-*.webp, and the site's CSS accent family
 * (--linear / --tactile / --clicky / --silent) is built from the same four.
 *
 * Both keyboard GLBs give every switch its own `switch-<key>` node, so the
 * board can wear Kitca's whole line-up at once instead of one flat colour.
 * Those nodes carry a 3-primitive mesh, which GLTFLoader turns into a Group of
 * `Cube123`, `Cube123_1`, … children — the authored name stays on the parent.
 * Matching on the child names (as both scenes used to) silently missed every
 * switch and left them all on the dark-metal default; that is what made the
 * board read as a single black mass.
 */
import * as THREE from "three";

export const SWITCH_COLORS = {
  linear: 0xe0413a,  // đỏ  — hành trình mượt, đều
  tactile: 0xc4783d, // nâu — có khấc phản hồi
  clicky: 0x4787e0,  // xanh— khấc + tiếng click
  silent: 0xd66576,  // hồng— giảm chấn, êm
};

// Which type sits under which key. Grouped by zone so the board reads as a
// designed keyset rather than a random scatter.
const ZONES = {
  // the frame of modifiers + the function row
  clicky: ["esc", "tab", "capslock", "shift-left", "shift-right", "ctrl-left", "ctrl-right",
    "alt", "win", "fn", "enter", "backspace",
    "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "f10", "f11", "f12"],
  // the number row
  tactile: ["num0", "num1", "num2", "num3", "num4", "num5", "num6", "num7", "num8", "num9",
    "minus", "equal", "backtick"],
  // the big/quiet keys: space + the nav and arrow cluster
  silent: ["space", "arrow-top", "arrow-up", "arrow-down", "arrow-left", "arrow-right",
    "delete", "end", "pgup", "pgdn"],
};

const BY_KEY = {};
for (const [type, keys] of Object.entries(ZONES)) for (const k of keys) BY_KEY[k] = type;

// Everything else — the 26 letters and the remaining punctuation — stays linear,
// which keeps the red bulk in the middle of the board.
export const switchType = (suffix) => BY_KEY[suffix] || "linear";

// GLTFLoader drops the dot: "switch-A.004" -> "switch-A004".
const strip = (n) => (n || "").replace(/\.?\d{3}$/, "");

/* A real switch is a black housing with a coloured stem, so each type gets a
   pair: the stem in full colour, plus a housing tinted a touch toward that
   colour so the board still reads as colour-coded from a distance. The tint is
   mixed in sRGB bytes — lerping through THREE.Color's linear working space
   blows a 16% tint up into a fully saturated housing. */
const HOUSING = 0x121419;
const tint = (hex, amt) => {
  const mix = (sh) => {
    const s = (HOUSING >> sh) & 255, d = (hex >> sh) & 255;
    return Math.round(s + (d - s) * amt) << sh;
  };
  return mix(16) | mix(8) | mix(0);
};

/* `stemRoughness` / `housingRoughness` để mỗi cảnh tự chỉnh độ bóng: cảnh nào
   được rọi mạnh thì hạ độ nhám xuống cho nhựa bắt sáng rõ khối, cảnh nào ánh
   sáng dịu thì để nguyên mặc định kẻo bề mặt loang loáng. */
export function createSwitchMaterials(
  envMapIntensity = 0.7,
  { stemRoughness = 0.42, housingRoughness = 0.62 } = {}
) {
  const make = (color, roughness) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 });
    m.envMapIntensity = envMapIntensity;
    return m;
  };
  return Object.fromEntries(Object.entries(SWITCH_COLORS).map(([k, c]) => [k, {
    stem: make(c, stemRoughness),
    housing: make(tint(c, 0.16), housingRoughness),
  }]));
}

/**
 * Paint every `switch-*` node under `root`. Of a switch's three primitives the
 * one reaching highest is the stem — the part that wears the colour on a real
 * switch — and the rest are housing.
 *
 * `onSwitch(base, node, stem, parts)` is called per switch so a scene can index
 * the node (to press it on a keystroke) and keep the stem/parts split around for
 * a cheap repaint later — see `wearType` below.
 */
export function paintSwitches(root, mats, onSwitch) {
  root.traverse((o) => {
    const base = strip(o.name).toLowerCase();
    if (!base.startsWith("switch-")) return;
    const parts = o.isMesh ? [o] : o.children.filter((c) => c.isMesh);
    if (!parts.length) return;

    for (const c of parts) { c.frustumCulled = false; c.geometry.computeBoundingBox(); }
    const stemMesh = parts.reduce((a, b) =>
      b.geometry.boundingBox.max.y > a.geometry.boundingBox.max.y ? b : a);
    wearType(mats, switchType(base.slice(7)), stemMesh, parts);

    onSwitch?.(base, o, stemMesh, parts);
  });
}

/** Cho một con switch "mặc" màu của một dòng. Chỉ đổi material nên gọi lại
 *  bao nhiêu lần cũng được — dùng khi người xem chọn thử một dòng switch khác. */
export function wearType(mats, type, stemMesh, parts) {
  const { stem, housing } = mats[type] || mats.linear;
  for (const c of parts) c.material = housing;
  stemMesh.material = stem;
}
