"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollState";
import { sampleCam } from "@/lib/phases";

const targetPos = new THREE.Vector3();
const targetLook = new THREE.Vector3();
const currentLook = new THREE.Vector3(0, 0.4, 0);

/**
 * Moves the camera along the keyframed path in phases.ts, damping toward the
 * sampled pose so fast scrubs stay smooth. Renders nothing.
 */
export function Rig() {
  const camera = useThree((s) => s.camera);

  useFrame((_, dt) => {
    const { pos, target } = sampleCam(scrollState.progress);
    targetPos.set(pos[0], pos[1], pos[2]);
    targetLook.set(target[0], target[1], target[2]);
    const a = 1 - Math.pow(0.0015, dt); // frame-rate independent damping
    camera.position.lerp(targetPos, a);
    currentLook.lerp(targetLook, a);
    camera.lookAt(currentLook);
  });

  return null;
}
