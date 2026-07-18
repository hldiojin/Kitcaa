"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import { Keyboard } from "./Keyboard";
import { Rig } from "./Rig";

/**
 * The single WebGL canvas. A studio light rig (Lightformers inside an
 * Environment — no network HDRI) gives the brass and aluminium their
 * reflections; ContactShadows grounds the board on the black void.
 *
 * Default export so it can be code-split via next/dynamic(ssr:false).
 */
export default function Scene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [8.5, 5.5, 13.5], fov: 32, near: 0.1, far: 120 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      {/* Transparent canvas — the page's slate gradient shows through. Fog blends
          distant geometry into the gradient's lower tone. */}
      <fog attach="fog" args={["#0f141d", 26, 60]} />

      <Rig />

      <ambientLight intensity={0.3} />
      <directionalLight position={[7, 14, 8]} intensity={1.3} color="#fff4e8" />
      <directionalLight position={[-9, 6, -4]} intensity={0.5} color="#cdd8ff" />

      <Keyboard />

      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.55}
        blur={2.6}
        scale={36}
        far={14}
        resolution={512}
        color="#000000"
      />

      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} position={[-6, 8, 6]} scale={[9, 9, 1]} color="#fff6ea" />
        <Lightformer form="rect" intensity={1.1} position={[9, 6, -5]} scale={[7, 7, 1]} color="#dfe8ff" />
        <Lightformer form="circle" intensity={1.5} position={[0, 11, 1]} scale={[6, 6, 1]} color="#ffffff" />
      </Environment>
    </Canvas>
  );
}
