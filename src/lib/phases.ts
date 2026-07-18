/**
 * Single source of truth for the scroll-driven explode choreography. Both the
 * 3D scene (per-layer Y offset, camera path) and the DOM overlay (label timing)
 * read from here so the annotation always lines up with the geometry.
 *
 * Progress is the normalized scroll position through the explode chapter, 0..1.
 */

export type PartSlug =
  | "keycap"
  | "switch"
  | "stabilizer"
  | "plate"
  | "gasket"
  | "pcb"
  | "foam"
  | "case";

export interface Layer {
  slug: PartSlug;
  /** Stacking order, 0 = topmost (keycaps). */
  order: number;
  /** Y offset (world units) when the board is assembled. */
  restY: number;
  /** Extra Y lift (world units) added when fully exploded. */
  deltaY: number;
  /** Scroll-progress window during which this layer lifts. */
  window: [number, number];
}

const EXPLODE_START = 0.2;
const STEP = 0.085;
const WIN = 0.14;

/** Explode window for the i-th separating layer. */
function win(i: number): [number, number] {
  const start = EXPLODE_START + i * STEP;
  return [start, start + WIN];
}

/**
 * The eight layers, top to bottom. The case anchors the stack (deltaY 0); the
 * seven layers above it lift in sequence. Rest/delta values are hand-tuned so
 * the assembled board reads as solid and the exploded diagram stays legible.
 */
export const LAYERS: Layer[] = [
  { slug: "keycap", order: 0, restY: 1.05, deltaY: 7.5, window: win(0) },
  { slug: "switch", order: 1, restY: 0.55, deltaY: 6.0, window: win(1) },
  { slug: "stabilizer", order: 2, restY: 0.5, deltaY: 4.8, window: win(2) },
  { slug: "plate", order: 3, restY: 0.28, deltaY: 3.7, window: win(3) },
  { slug: "gasket", order: 4, restY: 0.18, deltaY: 2.8, window: win(4) },
  { slug: "pcb", order: 5, restY: 0.05, deltaY: 1.9, window: win(5) },
  { slug: "foam", order: 6, restY: -0.18, deltaY: 1.0, window: win(6) },
  // Case never lifts (deltaY 0); the window only sequences its caption last.
  { slug: "case", order: 7, restY: -0.8, deltaY: 0.0, window: [0.79, 0.9] },
];

// ── Easing / math helpers ──────────────────────────────────────────────────

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Remap global progress into 0..1 within a layer's window. */
export function windowProgress(p: number, [start, end]: [number, number]) {
  return clamp01((p - start) / (end - start));
}

// ── Camera path ──────────────────────────────────────────────────────────────

type Vec3 = [number, number, number];

export interface CamPose {
  at: number;
  pos: Vec3;
  target: Vec3;
}

/**
 * Camera keyframes across the chapter: a close hero 3/4 view that dollies back
 * and cranes upward as the stack grows, ending on a wide "poster" frame.
 */
export const CAM_KEYFRAMES: CamPose[] = [
  { at: 0.0, pos: [8.5, 5.5, 13.5], target: [0, 0.4, 0] },
  { at: 0.16, pos: [10.5, 8.5, 16.5], target: [0, 1.8, 0] },
  { at: 0.55, pos: [12.0, 12.5, 18.5], target: [0, 3.8, 0] },
  { at: 1.0, pos: [12.8, 15.5, 21.5], target: [0, 4.8, 0] },
];

/** Sample the camera pose at a given progress, easing between keyframes. */
export function sampleCam(p: number): { pos: Vec3; target: Vec3 } {
  const k = CAM_KEYFRAMES;
  if (p <= k[0].at) return { pos: k[0].pos, target: k[0].target };
  const last = k[k.length - 1];
  if (p >= last.at) return { pos: last.pos, target: last.target };

  let i = 0;
  while (i < k.length - 1 && p > k[i + 1].at) i++;
  const a = k[i];
  const b = k[i + 1];
  const t = easeInOutCubic((p - a.at) / (b.at - a.at));
  const mix = (u: number, v: number) => u + (v - u) * t;
  return {
    pos: [mix(a.pos[0], b.pos[0]), mix(a.pos[1], b.pos[1]), mix(a.pos[2], b.pos[2])],
    target: [
      mix(a.target[0], b.target[0]),
      mix(a.target[1], b.target[1]),
      mix(a.target[2], b.target[2]),
    ],
  };
}
