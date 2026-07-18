import { useMemo } from "react";
import { BOARD } from "@/lib/keyboardLayout";
import { PALETTE } from "../materials";
import { useHoverGlow } from "../useHoverGlow";

type Pad = { pos: [number, number, number]; rot: [number, number, number] };

/** Poron pads ringing the plate perimeter — the cushion of a gasket mount. */
export function Gasket() {
  const register = useHoverGlow("gasket");

  const pads = useMemo<Pad[]>(() => {
    const list: Pad[] = [];
    const halfW = BOARD.width / 2;
    const halfD = BOARD.depth / 2;
    for (let i = -1; i <= 1; i++) {
      list.push({ pos: [-halfW - 0.05, 0, i * halfD * 0.62], rot: [Math.PI / 2, 0, 0] });
      list.push({ pos: [halfW + 0.05, 0, i * halfD * 0.62], rot: [Math.PI / 2, 0, 0] });
    }
    for (let i = -1; i <= 1; i++) {
      list.push({ pos: [i * halfW * 0.5, 0, -halfD - 0.05], rot: [0, 0, Math.PI / 2] });
      list.push({ pos: [i * halfW * 0.5, 0, halfD + 0.05], rot: [0, 0, Math.PI / 2] });
    }
    return list;
  }, []);

  return (
    <group>
      {pads.map((p, idx) => (
        <mesh key={idx} position={p.pos} rotation={p.rot} castShadow>
          <capsuleGeometry args={[0.09, 0.5, 4, 8]} />
          <meshStandardMaterial
            ref={register}
            color={PALETTE.gasket}
            roughness={0.92}
            metalness={0}
            emissive={PALETTE.accent}
            emissiveIntensity={0}
          />
        </mesh>
      ))}
    </group>
  );
}
