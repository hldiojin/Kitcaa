"use client";
import { useEffect, useRef, useState } from "react";

// 8 bộ phận hiển thị trên trang → khớp với các node trong keyboard-v3.glb.
const PARTS = [
  ["keycaps", "Keycap", "Keycap PBT bền, hạn chế bóng và mòn theo thời gian."],
  ["media-knob", "Núm xoay", "Núm xoay tích hợp cho âm lượng và các thao tác tùy biến."],
  ["top-case", "Nắp trên", "Vỏ nhôm phủ sơn, hoàn thiện thủ công."],
  ["metal-tag", "Thẻ kim loại", "Thẻ chứng thực khắc số, thuộc phiên bản giới hạn."],
  ["switches", "Switch", "Switch hot-swap, tinh chỉnh theo cảm giác gõ của bạn."],
  ["plate", "Plate", "Tấm plate để các switch gá vào."],
  ["stabilisers", "Stab (chống rung)", "Giữ cho các phím dài ổn định và cân đều."],
  ["bottom-case", "Nắp dưới", "Phần đế khung, có chân cao su để phím nằm chắc."],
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
          onHover: (key) => setActive(key), // hover trên 3D → đồng bộ danh sách + bảng
        });
      } catch (e) {
        console.error("Kitca — scene Thông số lỗi:", e);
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
        {!ready && <div className="fp-loading"><span>Đang tải 3D…</span></div>}
      </div>

      <div className="ts-info" data-od-id="techspec-info">
        {cur ? (
          <div className="ts-info-card">
            <div className="ts-info-name">{cur.l}</div>
            <p className="ts-info-desc">{cur.d}</p>
          </div>
        ) : (
          <p className="ts-info-hint">Rê chuột vào một bộ phận ở danh sách bên trái</p>
        )}
      </div>
    </section>
  );
}
