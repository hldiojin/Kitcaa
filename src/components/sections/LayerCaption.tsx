"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { LAYERS, type PartSlug } from "@/lib/phases";
import { partBySlug } from "@/data/parts";
import { scrollState } from "@/lib/scrollState";
import { useExperience } from "@/stores/experience";
import styles from "./LayerCaption.module.css";

/**
 * A single caption that follows the currently-separating layer as the user
 * scrolls — replacing the old wall of eight stacked cards, which felt cramped.
 * Hovering a part in the 3D scene (or the caption) makes the caption jump to
 * that part. Driven by a rAF loop reading scrollState, so it re-renders only
 * when the active layer actually changes (≈8 times across the whole scroll).
 */
export function LayerCaption() {
  const hoveredSlug = useExperience((s) => s.hoveredSlug);
  const setHovered = useExperience((s) => s.setHovered);
  const [activeSlug, setActiveSlug] = useState<PartSlug | null>(null);
  const [showHint, setShowHint] = useState(false);
  const activeRef = useRef<PartSlug | null>(null);
  const hintRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = scrollState.progress;

      let next: PartSlug | null = null;
      if (hoveredSlug) {
        next = hoveredSlug;
      } else if (p >= LAYERS[0].window[0] - 0.03) {
        // The most recently-started layer is the active one.
        for (const l of LAYERS) if (p >= l.window[0] - 0.03) next = l.slug;
      }
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActiveSlug(next);
      }

      const hint = p > 0.34 && !hoveredSlug;
      if (hint !== hintRef.current) {
        hintRef.current = hint;
        setShowHint(hint);
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hoveredSlug]);

  const part = activeSlug ? partBySlug[activeSlug] : null;

  return (
    <>
      <p className={`${styles.hint} ${showHint ? styles.hintShow : ""}`}>
        Chạm vào từng bộ phận để tìm hiểu
      </p>

      <div className={styles.zone}>
        {part && (
          <Link
            key={part.slug}
            href={`/parts/${part.slug}`}
            className={styles.caption}
            style={{ "--accent": part.accentHex } as CSSProperties}
            onMouseEnter={() => setHovered(part.slug)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className={styles.num}>
              {String(part.order + 1).padStart(2, "0")}
              <span className={styles.total}> / 08</span>
            </span>
            <span className={styles.name}>{part.nameVi}</span>
            <span className={styles.tag}>{part.tagline}</span>
            <span className={styles.cta}>Đọc bài →</span>
          </Link>
        )}
      </div>
    </>
  );
}
