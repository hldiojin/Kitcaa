"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import styles from "./ExperienceLoader.module.css";

// ssr:false is only allowed inside a Client Component (this file). The canvas is
// purely decorative — all content is reachable through the parts index below.
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <div className={styles.poster} />,
});

export function ExperienceLoader() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") ?? c.getContext("webgl");
      if (!gl) setSupported(false);
    } catch {
      setSupported(false);
    }
  }, []);

  return (
    <div className={styles.wrap} aria-hidden>
      {supported ? <Scene /> : <div className={styles.poster} />}
    </div>
  );
}
