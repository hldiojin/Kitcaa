"use client";
import { useEffect, useRef, useState } from "react";

const FINISHES = [
  ["sabi-sumi", "Sabi · Sumi", "錆 澄"],
  ["tsuya-sumi", "Tsuya · Sumi", "艶 澄"],
  ["tsuya-sabi", "Tsuya · Sabi", "艶 錆"],
];

export default function FeelPlayExperience() {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const booted = useRef(false);
  const [finish, setFinish] = useState("sabi-sumi");
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(true);

  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    (async () => {
      const { initFeelPlayScene } = await import("@/lib/feelplay-scene.js");
      try {
        sceneRef.current = await initFeelPlayScene({
          canvas: canvasRef.current,
          assetBase: "/assets",
          finish: "sabi-sumi",
          onReady: () => setReady(true),
        });
      } catch (e) {
        console.error("Feel & Play scene failed:", e);
      }
    })();
    return () => sceneRef.current?.dispose?.();
  }, []);

  const choose = (f) => {
    setFinish(f);
    sceneRef.current?.setFinish?.(f);
  };

  return (
    <section className="fp-stage" data-od-id="feelplay-configurator">
      <canvas ref={canvasRef} className={`fp-canvas${ready ? " ready" : ""}`} />
      {!ready && <div className="fp-loading"><span>Loading 3D…</span></div>}

      <div className="fp-overlay">
        <div className="eyebrow">Feel &amp; Play</div>
        <h1>Type<br />to feel it</h1>
        <p className="fp-hint">Type on your keyboard, or click the keys, to press them. Swap the urushi finish below.</p>
      </div>

      <div className="fp-panel" data-od-id="fp-control-panel">
        <div className="fp-panel-title">Urushi finish</div>
        <div className="fp-finishes">
          {FINISHES.map(([id, label, glyph]) => (
            <button
              key={id}
              className={`fp-finish${finish === id ? " active" : ""}`}
              onClick={() => choose(id)}
              data-od-id={`finish-${id}`}
            >
              <span className="g">{glyph}</span>
              <span className="l">{label}</span>
            </button>
          ))}
        </div>
        <button
          className={`fp-sound${sound ? " on" : ""}`}
          onClick={() => setSound((s) => !s)}
          aria-label="Toggle typing sound"
          data-od-id="fp-sound-toggle"
        >
          <img src={`/assets/images/feel-and-play/icons/sound-${sound ? "on" : "off"}.svg`} alt="" />
          <span>{sound ? "Sound on" : "Sound off"}</span>
        </button>
      </div>
    </section>
  );
}
