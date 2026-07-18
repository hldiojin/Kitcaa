import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { BOARD } from "@/lib/keyboardLayout";
import { PALETTE } from "../materials";
import { useHoverGlow } from "../useHoverGlow";

/**
 * The anodized-aluminium tray: a bottom slab plus four rim walls. This layer
 * anchors the explosion (it never lifts) so the whole diagram reads as rising
 * out of the case.
 */
export function CaseBottom() {
  const register = useHoverGlow("case");

  const w = BOARD.width + 1.2;
  const d = BOARD.depth + 1.2;
  const wall = 0.4;
  const wallH = 1.1;

  const wallMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: PALETTE.caseRim,
        metalness: 0.82,
        roughness: 0.38,
        emissive: new THREE.Color(PALETTE.accent),
        emissiveIntensity: 0,
      }),
    [],
  );

  useEffect(() => {
    register(wallMat);
    return () => wallMat.dispose();
  }, [register, wallMat]);

  const walls: { pos: [number, number, number]; size: [number, number, number] }[] = [
    { pos: [0, 0, -d / 2 + wall / 2], size: [w, wallH, wall] },
    { pos: [0, 0, d / 2 - wall / 2], size: [w, wallH, wall] },
    { pos: [-w / 2 + wall / 2, 0, 0], size: [wall, wallH, d] },
    { pos: [w / 2 - wall / 2, 0, 0], size: [wall, wallH, d] },
  ];

  return (
    <group>
      <RoundedBox
        args={[w, 0.5, d]}
        radius={0.14}
        smoothness={3}
        position={[0, -0.55, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={register}
          color={PALETTE.caseBody}
          metalness={0.8}
          roughness={0.42}
          emissive={PALETTE.accent}
          emissiveIntensity={0}
        />
      </RoundedBox>
      {walls.map((wdef, i) => (
        <mesh key={i} position={wdef.pos} material={wallMat} castShadow receiveShadow>
          <boxGeometry args={wdef.size} />
        </mesh>
      ))}
    </group>
  );
}
