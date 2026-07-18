"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperience } from "@/stores/experience";

/**
 * Drives smooth scrolling with Lenis and bridges it to GSAP's ticker +
 * ScrollTrigger so pinned/scrubbed timelines stay in sync. Disabled entirely
 * when the user prefers reduced motion (native scroll, no pin).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const setReducedMotion = useExperience((s) => s.setReducedMotion);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [setReducedMotion]);

  return <>{children}</>;
}
