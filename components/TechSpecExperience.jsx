"use client";
import { useEffect, useRef, useState } from "react";

// 8 parts the live page exposes → keyboard-v3.glb node keys.
const PARTS = [
  ["keycaps", "Keycaps", "Durable PBT keycaps, resistant to shine and wear."],
  ["media-knob", "Media Knob", "Integrated rotary knob for volume and custom controls."],
  ["top-case", "Top Case", "Urushi-lacquered aluminium shell, hand-finished."],
  ["metal-tag", "Metal Tag", "Engraved, numbered limited-edition authenticity tag."],
  ["switches", "Switches", "Hot-swappable switches, tuned to your typing feel."],
  ["plate", "Plate", "Mounting plate the switches seat into."],
  ["stabilisers", "Stabilizers", "Keep longer keys steady and even."],
  ["bottom-case", "Bottom Case", "The frame base, with rubber feet for a planted stance."],
];
const BY_KEY = Object.fromEntries(PARTS.map(([k, l, d]) => [k, { l, d }]));

export default function TechSpecExperience() {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const booted = useRef(false);
  const [active, setActive] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    (async () => {
      const { initTechSpecScene } = await import("@/lib/techspec-scene.js");
      try {
        sceneRef.current = await initTechSpecScene({
          canvas: canvasRef.current,
          assetBase: "/assets",
          onReady: () => setReady(true),
          onHover: (key) => setActive(key), // 3D hover → sync list + panel
        });
      } catch (e) {
        console.error("Tech & Spec scene failed:", e);
      }
    })();
    return () => sceneRef.current?.dispose?.();
  }, []);

  const hover = (key) => { setActive(key); sceneRef.current?.setActive?.(key); };
  const clear = () => { setActive(null); sceneRef.current?.setActive?.(null); };
  const cur = active ? BY_KEY[active] : null;

  return (
    <section className="ts-stage" data-od-id="techspec-explorer">
      <div className="ts-list" onMouseLeave={clear}>
        {PARTS.map(([key, label]) => (
          <button
            key={key}
            className={`ts-part${active === key ? " on" : ""}`}
            onMouseEnter={() => hover(key)}
            data-od-id={`part-${key}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="ts-viewport">
        <canvas ref={canvasRef} className={`ts-canvas${ready ? " ready" : ""}`} />
        {!ready && <div className="fp-loading"><span>Loading 3D…</span></div>}
      </div>

      <div className="ts-info" data-od-id="techspec-info">
        {cur ? (
          <div className="ts-info-card">
            <div className="ts-info-name">{cur.l}</div>
            <p className="ts-info-desc">{cur.d}</p>
          </div>
        ) : (
          <p className="ts-info-hint">Hover over one of the parts on the left list</p>
        )}
      </div>
    </section>
  );
}
