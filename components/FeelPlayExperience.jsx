"use client";
import { useEffect, useRef, useState } from "react";

// Ba lớp hoàn thiện (giữ nguyên id ứng với vật liệu 3D, chỉ đổi nhãn hiển thị).
const FINISHES = [
  ["sabi-sumi", "Nhám · Trong", "N·T"],
  ["tsuya-sumi", "Bóng · Trong", "B·T"],
  ["tsuya-sabi", "Bóng · Nhám", "B·N"],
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
        console.error("Kitca — scene Cảm & Gõ lỗi:", e);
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
      {!ready && <div className="fp-loading"><span>Đang tải 3D…</span></div>}

      <div className="fp-overlay">
        <div className="eyebrow">Cảm &amp; Gõ</div>
        <h1>Gõ thử<br />để cảm nhận</h1>
        <p className="fp-hint">Gõ trên bàn phím của bạn, hoặc bấm vào các phím, để nhấn thử. Đổi lớp hoàn thiện ở bên dưới.</p>
      </div>

      <div className="fp-panel" data-od-id="fp-control-panel">
        <div className="fp-panel-title">Lớp hoàn thiện</div>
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
          aria-label="Bật/tắt âm thanh gõ"
          data-od-id="fp-sound-toggle"
        >
          <img src={`/assets/images/feel-and-play/icons/sound-${sound ? "on" : "off"}.svg`} alt="" />
          <span>{sound ? "Bật âm" : "Tắt âm"}</span>
        </button>
      </div>
    </section>
  );
}
