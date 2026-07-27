"use client";
import { useEffect, useRef, useState } from "react";

// 8 bộ phận hiển thị trên trang → khớp với các node trong keyboard-v3.glb,
// xếp từ trên xuống dưới đúng thứ tự khi tháo một chiếc bàn phím cơ ra.
const PARTS = [
  ["keycaps", "Keycap", "Phần bạn chạm vào. Chất nhựa (PBT hay ABS) và biên dạng cao thấp quyết định cảm giác đầu ngón tay."],
  ["media-knob", "Núm xoay", "Núm xoay để chỉnh âm lượng hoặc gán thao tác khác. Không bắt buộc, nhưng dùng rất tiện."],
  ["top-case", "Nắp trên", "Nửa trên của khung. Chất liệu và độ dày khung quyết định phần lớn âm thanh bàn phím."],
  ["switches", "Switch", "Trái tim của bàn phím cơ — mỗi phím một công tắc riêng. Chọn switch là chọn cảm giác và tiếng gõ."],
  ["stabilisers", "Stab (chống rung)", "Bộ chống rung cho các phím dài: Space, Enter, Shift. Lắp tốt thì phím dài gõ chắc, không lạch cạch."],
  ["plate", "Plate", "Tấm giữ switch. Plate thép cho cảm giác cứng, nhôm mềm hơn, FR4 nảy và ấm tiếng."],
  ["pcb-board", "PCB (mạch)", "Mạch đọc tín hiệu phím. PCB hot-swap cho phép rút và cắm switch bằng tay, không cần hàn."],
  ["bottom-case", "Nắp dưới", "Nửa dưới của khung, có chân cao su. Bên trong thường lót foam để tiếng gõ đầm hơn."],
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
