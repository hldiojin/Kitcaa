import { STAB_KEYS } from "@/lib/keyboardLayout";
import { PALETTE } from "../materials";
import { useHoverGlow } from "../useHoverGlow";

/**
 * Two housings and a gold wire under each key ≥ 2u (Backspace, Enter, both
 * Shifts, Space) — the mechanism that keeps wide keys level.
 */
export function Stabilizers() {
  const register = useHoverGlow("stabilizer");

  return (
    <group>
      {STAB_KEYS.map((k) => {
        const off = k.w * 0.38;
        return (
          <group key={k.id} position={[k.x, 0, k.z]}>
            {[off, -off].map((dx, i) => (
              <mesh key={i} position={[dx, 0, 0]} castShadow>
                <boxGeometry args={[0.34, 0.44, 0.5]} />
                <meshStandardMaterial
                  ref={register}
                  color={PALETTE.stabHousing}
                  roughness={0.5}
                  metalness={0.15}
                  emissive={PALETTE.accent}
                  emissiveIntensity={0}
                />
              </mesh>
            ))}
            <mesh position={[0, -0.16, 0.18]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.035, 0.035, off * 2, 12]} />
              <meshStandardMaterial color={PALETTE.stabWire} metalness={0.9} roughness={0.35} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
