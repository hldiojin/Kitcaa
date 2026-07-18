import { useCallback, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/stores/experience";
import type { PartSlug } from "@/lib/phases";

/**
 * Smoothly ramps the `emissiveIntensity` of every registered material toward a
 * target when this layer is the hovered one, giving a per-layer accent glow
 * without recreating materials each frame.
 *
 * Attach the returned callback to a material via `ref={register}`, or call it
 * with a material instance you created in `useMemo`.
 */
export function useHoverGlow(slug: PartSlug, intensity = 0.6) {
  const hovered = useExperience((s) => s.hoveredSlug === slug);
  const mats = useRef<THREE.MeshStandardMaterial[]>([]);

  const register = useCallback((m: THREE.MeshStandardMaterial | null) => {
    if (m && !mats.current.includes(m)) mats.current.push(m);
  }, []);

  useFrame((_, dt) => {
    const target = hovered ? intensity : 0;
    const list = mats.current;
    for (let i = 0; i < list.length; i++) {
      list[i].emissiveIntensity = THREE.MathUtils.damp(
        list[i].emissiveIntensity,
        target,
        9,
        dt,
      );
    }
  });

  return register;
}
