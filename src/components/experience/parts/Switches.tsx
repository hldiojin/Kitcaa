import { Instances, Instance } from "@react-three/drei";
import { KEYS } from "@/lib/keyboardLayout";
import { PALETTE } from "../materials";
import { useHoverGlow } from "../useHoverGlow";

/**
 * One smoked housing + one red cross-stem per key, both instanced so the whole
 * switch layer draws in two passes regardless of key count.
 */
export function Switches() {
  const register = useHoverGlow("switch");

  return (
    <group>
      <Instances limit={KEYS.length} range={KEYS.length} castShadow>
        <boxGeometry args={[0.72, 0.5, 0.72]} />
        <meshStandardMaterial
          ref={register}
          color={PALETTE.switchHousing}
          roughness={0.42}
          metalness={0.12}
          emissive={PALETTE.accent}
          emissiveIntensity={0}
        />
        {KEYS.map((k) => (
          <Instance key={k.id} position={[k.x, 0, k.z]} />
        ))}
      </Instances>

      <Instances limit={KEYS.length} range={KEYS.length}>
        <boxGeometry args={[0.26, 0.24, 0.26]} />
        <meshStandardMaterial color={PALETTE.switchStem} roughness={0.5} metalness={0.05} />
        {KEYS.map((k) => (
          <Instance key={k.id} position={[k.x, 0.3, k.z]} />
        ))}
      </Instances>
    </group>
  );
}
