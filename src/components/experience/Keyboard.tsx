"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LAYERS, type PartSlug } from "@/lib/phases";
import { scrollState } from "@/lib/scrollState";
import { ExplodedPart } from "./ExplodedPart";
import { Keycaps } from "./parts/Keycaps";
import { Switches } from "./parts/Switches";
import { Stabilizers } from "./parts/Stabilizers";
import { Plate } from "./parts/Plate";
import { Gasket } from "./parts/Gasket";
import { Pcb } from "./parts/Pcb";
import { Foam } from "./parts/Foam";
import { CaseBottom } from "./parts/CaseBottom";

const PART_COMPONENTS: Record<PartSlug, () => React.ReactElement> = {
  keycap: Keycaps,
  switch: Switches,
  stabilizer: Stabilizers,
  plate: Plate,
  gasket: Gasket,
  pcb: Pcb,
  foam: Foam,
  case: CaseBottom,
};

/**
 * The full board: a tilted root group holding the eight explodable layers.
 * Idles with a slow yaw while assembled, then settles to a near-front angle as
 * the explosion begins so every layer stays readable.
 */
export function Keyboard() {
  const root = useRef<THREE.Group>(null);

  useFrame((state) => {
    const g = root.current;
    if (!g) return;
    const p = scrollState.progress;
    const settle = THREE.MathUtils.clamp((p - 0.08) / 0.12, 0, 1);
    const idle = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
    g.rotation.y = 0.5 * (1 - settle) + idle * (1 - settle);
  });

  return (
    <group ref={root} rotation={[-0.32, 0.5, 0]}>
      {LAYERS.map((layer) => {
        const Comp = PART_COMPONENTS[layer.slug];
        return (
          <ExplodedPart key={layer.slug} layer={layer}>
            <Comp />
          </ExplodedPart>
        );
      })}
    </group>
  );
}
