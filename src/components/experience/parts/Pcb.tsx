import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { BOARD } from "@/lib/keyboardLayout";
import { PALETTE } from "../materials";
import { useHoverGlow } from "../useHoverGlow";

type Dot = { pos: [number, number, number]; emit: boolean };

/** Matte board with scattered surface-mount components; a few glow as accents. */
export function Pcb() {
  const register = useHoverGlow("pcb");

  const dots = useMemo<Dot[]>(() => {
    const arr: Dot[] = [];
    const hw = BOARD.width / 2 - 0.6;
    const hd = BOARD.depth / 2 - 0.4;
    // Seeded LCG so component positions are stable across renders.
    let s = 7;
    const rnd = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    for (let i = 0; i < 46; i++) {
      arr.push({ pos: [(rnd() * 2 - 1) * hw, 0.06, (rnd() * 2 - 1) * hd], emit: rnd() > 0.72 });
    }
    return arr;
  }, []);

  const [padMat, dotMat] = useMemo(() => {
    const pad = new THREE.MeshStandardMaterial({ color: PALETTE.pcbPad, roughness: 0.6, metalness: 0.3 });
    const dot = new THREE.MeshStandardMaterial({
      color: PALETTE.pcbDot,
      emissive: new THREE.Color(PALETTE.pcbDot),
      emissiveIntensity: 1.4,
      roughness: 0.4,
    });
    return [pad, dot];
  }, []);

  useEffect(() => {
    return () => {
      padMat.dispose();
      dotMat.dispose();
    };
  }, [padMat, dotMat]);

  return (
    <group>
      <RoundedBox
        args={[BOARD.width + 0.2, 0.08, BOARD.depth + 0.2]}
        radius={0.05}
        smoothness={3}
        receiveShadow
      >
        <meshStandardMaterial
          ref={register}
          color={PALETTE.pcb}
          roughness={0.7}
          metalness={0.2}
          emissive={PALETTE.accent}
          emissiveIntensity={0}
        />
      </RoundedBox>
      {dots.map((d, i) => (
        <mesh key={i} position={d.pos} material={d.emit ? dotMat : padMat}>
          <boxGeometry args={[0.16, 0.07, 0.11]} />
        </mesh>
      ))}
    </group>
  );
}
