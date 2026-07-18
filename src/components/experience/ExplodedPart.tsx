"use client";

import { useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { type Layer, windowProgress, easeOutCubic } from "@/lib/phases";
import { scrollState } from "@/lib/scrollState";
import { useExperience } from "@/stores/experience";

/**
 * Wraps one keyboard layer. Reads the shared scroll progress each frame to lift
 * the layer along its explode window, adds a subtle idle float at the end, and
 * owns the group-level hover/click that routes to the layer's article.
 */
export function ExplodedPart({ layer, children }: { layer: Layer; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const router = useRouter();
  const setHovered = useExperience((s) => s.setHovered);

  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const p = scrollState.progress;
    const t = easeOutCubic(windowProgress(p, layer.window));
    let y = layer.restY + layer.deltaY * t;
    if (p > 0.88 && layer.deltaY > 0) {
      y += Math.sin(state.clock.elapsedTime * 0.8 + layer.order) * 0.05;
    }
    g.position.y = y;
  });

  const interactive = () => scrollState.progress > 0.15;

  return (
    <group
      ref={ref}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        if (!interactive()) return;
        setHovered(layer.slug);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(null);
        document.body.style.cursor = "auto";
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (!interactive()) return;
        router.push(`/parts/${layer.slug}`);
      }}
    >
      {children}
    </group>
  );
}
