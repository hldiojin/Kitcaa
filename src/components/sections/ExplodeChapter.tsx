"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LAYERS } from "@/lib/phases";
import { partBySlug } from "@/data/parts";
import { scrollState } from "@/lib/scrollState";
import { useExperience } from "@/stores/experience";
import { ExperienceLoader } from "@/components/experience/ExperienceLoader";
import { Hero } from "./Hero";
import styles from "./ExplodeChapter.module.css";

/**
 * The pinned centrepiece. A single scrubbed GSAP timeline (total duration 1, so
 * timeline positions map 1:1 to scroll progress) writes scrollState.progress —
 * which the 3D scene reads — and drives the DOM overlay: the hero exits, an
 * intro line flashes, then each layer's label slides in during its explode
 * window. Reduced-motion users get a static, fully-exploded, fully-labelled view.
 */
export function ExplodeChapter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const hoveredSlug = useExperience((s) => s.hoveredSlug);
  const setHovered = useExperience((s) => s.setHovered);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);

    const ctx = gsap.context(() => {
      if (mql.matches) {
        scrollState.progress = 1;
        gsap.set(".od-hero", { autoAlpha: 0 });
        gsap.set(".od-intro", { autoAlpha: 0 });
        gsap.set(".od-label", { autoAlpha: 1, x: 0 });
        gsap.set(".od-hint", { autoAlpha: 1 });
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

      // Reserve a total duration of 1 so every position below equals a progress value.
      tl.to({}, { duration: 1 }, 0);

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

      LAYERS.forEach((layer) => {
        const dir = layer.order % 2 === 0 ? -48 : 48;
        tl.fromTo(
          `.od-label-${layer.slug}`,
          { autoAlpha: 0, x: dir },
          { autoAlpha: 1, x: 0, duration: 0.05 },
          layer.window[0],
        );
      });

      tl.fromTo(".od-hint", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.05 }, 0.9);
    }, sectionRef);

    // Pin measurement depends on final font metrics; refresh once they're ready.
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

          <div className={styles.labels}>
            {LAYERS.map((layer) => {
              const part = partBySlug[layer.slug];
              const side = layer.order % 2 === 0 ? "left" : "right";
              const top = 9 + layer.order * 10.2;
              const active = hoveredSlug === layer.slug;
              return (
                <Link
                  key={layer.slug}
                  href={`/parts/${layer.slug}`}
                  className={[
                    styles.label,
                    styles[side],
                    active ? styles.active : "",
                    "od-label",
                    `od-label-${layer.slug}`,
                  ].join(" ")}
                  style={{ top: `${top}%` }}
                  onMouseEnter={() => setHovered(layer.slug)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <span className={styles.labelIndex}>
                    {String(layer.order + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.labelBody}>
                    <span className={styles.labelName}>{part.nameVi}</span>
                    <span className={styles.labelRole}>{part.tagline}</span>
                    <span className={styles.labelCta}>Đọc bài →</span>
                  </span>
                </Link>
              );
            })}
          </div>

          <p className={`${styles.hint} od-hint`}>Chạm vào từng bộ phận để tìm hiểu</p>
        </div>
      </div>
    </section>
  );
}
