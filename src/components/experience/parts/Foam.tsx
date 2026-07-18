import { RoundedBox } from "@react-three/drei";
import { BOARD } from "@/lib/keyboardLayout";
import { PALETTE } from "../materials";
import { useHoverGlow } from "../useHoverGlow";

/** A thick charcoal case-foam slab that deadens the hollow below the board. */
export function Foam() {
  const register = useHoverGlow("foam");

  return (
    <RoundedBox args={[BOARD.width, 0.3, BOARD.depth]} radius={0.06} smoothness={2} receiveShadow>
      <meshStandardMaterial
        ref={register}
        color={PALETTE.foam}
        roughness={1}
        metalness={0}
        emissive={PALETTE.accent}
        emissiveIntensity={0}
      />
    </RoundedBox>
  );
}
