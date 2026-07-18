"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollState } from "@/lib/scrollState";
import { ExperienceLoader } from "@/components/experience/ExperienceLoader";
import { Hero } from "./Hero";
import { LayerCaption } from "./LayerCaption";
import styles from "./ExplodeChapter.module.css";

/**
 * The pinned centrepiece. A single scrubbed GSAP timeline (total duration 1, so
 * positions map 1:1 to scroll progress) writes scrollState.progress — read by
 * both the 3D scene and the LayerCaption overlay. The hero exits and an intro
 * line flashes; the per-layer annotation is a single caption that follows the
 * active layer (see LayerCaption), keeping the frame open and uncluttered.
 * Reduced-motion users get a static, fully-exploded view with the last caption.
 */
export function ExplodeChapter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);

    const ctx = gsap.context(() => {
      if (mql.matches) {
        scrollState.progress = 1;
        gsap.set(".od-hero", { autoAlpha: 0 });
        gsap.set(".od-intro", { autoAlpha: 0 });
        return;
      }

      gsap.registerPlugin(ScrollTrigger);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: "top top",
          end: "+=600%",
          scrub: 0.8,
          pin: pinRef.current!,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollState.progress = self.progress;
          },
        },
      });

      tl.to({}, { duration: 1 }, 0); // reserve total = 1

      tl.fromTo(
        ".od-hero",
        { autoAlpha: 1, y: 0, filter: "blur(0px)" },
        { autoAlpha: 0, y: -60, filter: "blur(8px)", duration: 0.1, ease: "power2.in" },
        0.02,
      );

      tl.fromTo(".od-intro", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.04 }, 0.1).to(
        ".od-intro",
        { autoAlpha: 0, y: -20, duration: 0.04 },
        0.2,
      );
    }, sectionRef);

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className={`${styles.section} ${reduced ? styles.reduced : ""}`}>
      <div ref={pinRef} className={styles.pin}>
        <ExperienceLoader />

        <div className={styles.overlay}>
          <Hero />
          <p className={`${styles.intro} od-intro`}>Mổ xẻ từng lớp một</p>
          <LayerCaption />
        </div>
      </div>
    </section>
  );
}
