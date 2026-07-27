"use client";
import { useEffect, useRef, useState } from "react";
import { SWITCHES } from "@/lib/switches";

// Ba lớp hoàn thiện (giữ nguyên id ứng với vật liệu 3D, chỉ đổi nhãn hiển thị).
const FINISHES = [
  ["sabi-sumi", "Nhám", "N"],
  ["tsuya-sumi", "Bóng", "B"],
  ["tsuya-sabi", "Pha", "P"],
];

// Phím dài (keycap to, khoang rỗng hơn) nghe trầm và to hơn phím thường.
const DEEP = /^keycap-(SpaceBar|Enter|Backspace|Shift|Tab|CapsLock)/i;

export default function FeelPlayExperience() {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const audioRef = useRef(null);
  const booted = useRef(false);
  const [finish, setFinish] = useState("sabi-sumi");
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(true);
  const [caps, setCaps] = useState(true);
  // null = bàn phím đeo đủ bốn màu, mỗi phím phát đúng tiếng của dòng nó mang
  const [type, setType] = useState(null);

  // Scene chỉ nhận callback một lần lúc khởi tạo nên nó "đóng băng" state của
  // lần render đầu — đọc qua ref để mỗi tiếng gõ luôn theo lựa chọn hiện tại.
  const typeRef = useRef(type);
  typeRef.current = type;

  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    (async () => {
      const [{ initFeelPlayScene }, { createSwitchAudio }] = await Promise.all([
        import("@/lib/feelplay-scene.js"),
        import("@/lib/switch-sound.js"),
      ]);
      audioRef.current = createSwitchAudio({ volume: 0.5 });
      const hit = (phase) => (base, kind) =>
        audioRef.current?.[phase]({ type: typeRef.current || kind, deep: DEEP.test(base) });
      try {
        sceneRef.current = await initFeelPlayScene({
          canvas: canvasRef.current,
          assetBase: "/assets",
          finish: "sabi-sumi",
          onReady: () => setReady(true),
          onPress: hit("press"),
          onRelease: hit("release"),
        });
      } catch (e) {
        console.error("Kitca — scene Cảm & Gõ lỗi:", e);
      }
    })();
    return () => {
      sceneRef.current?.dispose?.();
      audioRef.current?.dispose?.();
    };
  }, []);

  const chooseFinish = (f) => {
    setFinish(f);
    sceneRef.current?.setFinish?.(f);
  };

  // Bấm vào một dòng switch: bàn phím đổi màu theo dòng đó và gõ thử luôn một
  // tiếng. Cú bấm chuột chính là thao tác người dùng mà trình duyệt đòi trước
  // khi cho phép phát âm thanh.
  const chooseType = (id) => {
    setType(id);
    sceneRef.current?.setSwitchType?.(id);
    const a = audioRef.current;
    if (!a || !id) return;
    a.prime(id);
    a.press({ type: id });
    setTimeout(() => a.release({ type: id }), 110);
  };

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    audioRef.current?.setEnabled(next);
  };

  const toggleCaps = () => {
    const next = !caps;
    setCaps(next);
    sceneRef.current?.setKeycaps?.(next);
  };

  return (
    <section className="fp-stage" data-od-id="feelplay-configurator">
      <canvas ref={canvasRef} className={`fp-canvas${ready ? " ready" : ""}`} />
      {!ready && <div className="fp-loading"><span>Đang tải 3D…</span></div>}

      <div className="fp-overlay">
        <div className="eyebrow">Cảm &amp; Gõ</div>
        <h1>Nghe thử<br />bốn dòng switch</h1>
        <p className="fp-hint">
          Chọn một dòng switch ở bảng bên rồi gõ trên bàn phím của bạn — hoặc bấm thẳng vào phím
          trong hình. Để nguyên “Cả bốn” thì mỗi phím phát đúng tiếng của con switch màu đó.
        </p>
      </div>

      <div className="fp-panel" data-od-id="fp-control-panel">
        <div className="fp-panel-title">Dòng switch</div>
        <div className="fp-switches">
          <button
            className={`fp-switch all${type === null ? " active" : ""}`}
            style={{ "--c": "var(--gold)" }}
            onClick={() => chooseType(null)}
            data-od-id="switch-all"
          >
            <span className="dots" aria-hidden="true">
              {SWITCHES.map((s) => <i key={s.id} style={{ background: s.hex }} />)}
            </span>
            <span className="l">Cả bốn</span>
          </button>
          {SWITCHES.map((s) => (
            <button
              key={s.id}
              className={`fp-switch${type === s.id ? " active" : ""}`}
              style={{ "--c": s.hex }}
              onClick={() => chooseType(s.id)}
              data-od-id={`switch-${s.id}`}
            >
              <span className="dot" aria-hidden="true" />
              <span className="l">{s.name}</span>
              <span className="s">{s.sound}</span>
            </button>
          ))}
        </div>

        <div className="fp-panel-title">Lớp hoàn thiện</div>
        <div className="fp-finishes">
          {FINISHES.map(([id, label, glyph]) => (
            <button
              key={id}
              className={`fp-finish${finish === id ? " active" : ""}`}
              onClick={() => chooseFinish(id)}
              data-od-id={`finish-${id}`}
            >
              <span className="g">{glyph}</span>
              <span className="l">{label}</span>
            </button>
          ))}
        </div>

        <div className="fp-toggles">
          <button
            className={`fp-sound${sound ? " on" : ""}`}
            onClick={toggleSound}
            aria-label="Bật/tắt âm thanh gõ"
            data-od-id="fp-sound-toggle"
          >
            <img src={`/assets/images/feel-and-play/icons/sound-${sound ? "on" : "off"}.svg`} alt="" />
            <span>{sound ? "Bật âm" : "Tắt âm"}</span>
          </button>
          <button
            className={`fp-sound${!caps ? " on" : ""}`}
            onClick={toggleCaps}
            data-od-id="fp-caps-toggle"
          >
            <span className="ico" aria-hidden="true" />
            <span>{caps ? "Tháo keycap" : "Lắp keycap"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
