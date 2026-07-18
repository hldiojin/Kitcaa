import { RoundedBox } from "@react-three/drei";
import { BOARD } from "@/lib/keyboardLayout";
import { PALETTE } from "../materials";
import { useHoverGlow } from "../useHoverGlow";

/** A single brushed-brass slab — the metallic "wow" layer that holds switches. */
export function Plate() {
  const register = useHoverGlow("plate");

  return (
    <RoundedBox
      args={[BOARD.width + 0.5, 0.14, BOARD.depth + 0.5]}
      radius={0.08}
      smoothness={3}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        ref={register}
        color={PALETTE.plate}
        metalness={0.9}
        roughness={0.32}
        emissive={PALETTE.accent}
        emissiveIntensity={0}
      />
    </RoundedBox>
  );
}
