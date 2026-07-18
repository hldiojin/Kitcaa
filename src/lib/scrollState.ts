/**
 * Non-React bridge between GSAP ScrollTrigger and the react-three-fiber render
 * loop. ScrollTrigger writes `progress` (0..1) on every scroll update; the R3F
 * `useFrame` loop reads it each frame. Keeping it outside React means scrolling
 * never triggers a component re-render — the 3D scene reacts imperatively.
 */
export const scrollState = {
  /** Normalized scroll progress through the explode chapter, 0 (assembled) → 1 (fully exploded). */
  progress: 0,
};
