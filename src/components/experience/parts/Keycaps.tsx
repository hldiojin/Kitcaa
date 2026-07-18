import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { KEYS } from "@/lib/keyboardLayout";
import { PALETTE } from "../materials";
import { useHoverGlow } from "../useHoverGlow";

/**
 * 61 sculpted keycaps derived from the shared layout. Two materials are shared
 * across all caps (off-white + accent) so hovering glows the whole layer in a
 * single pass and draw cost stays low.
 */
export function Keycaps() {
  const register = useHoverGlow("keycap");

  const [capMat, accentMat] = useMemo(() => {
    const base = new THREE.MeshStandardMaterial({
      color: PALETTE.keycap,
      roughness: 0.62,
      metalness: 0,
      emissive: new THREE.Color(PALETTE.accent),
      emissiveIntensity: 0,
    });
    const acc = new THREE.MeshStandardMaterial({
      color: PALETTE.keycapAccent,
      roughness: 0.5,
      metalness: 0,
      emissive: new THREE.Color(PALETTE.accent),
      emissiveIntensity: 0,
    });
    return [base, acc];
  }, []);

  useEffect(() => {
    register(capMat);
    register(accentMat);
    return () => {
      capMat.dispose();
      accentMat.dispose();
    };
  }, [register, capMat, accentMat]);

  return (
    <group>
      {KEYS.map((k) => (
        <RoundedBox
          key={k.id}
          args={[k.w - 0.12, 0.5, 0.88]}
          radius={0.06}
          smoothness={3}
          position={[k.x, 0, k.z]}
          rotation={[(k.row - 2) * 0.03, 0, 0]}
          material={k.accent ? accentMat : capMat}
          castShadow
        />
      ))}
    </group>
  );
}
