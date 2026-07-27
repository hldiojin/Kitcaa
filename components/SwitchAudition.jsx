"use client";
import { useEffect, useRef, useState } from "react";
import { SWITCHES } from "@/lib/switches";
import { createSwitchAudio } from "@/lib/switch-sound";

/* Một nhịp gõ mẫu, tính bằng mili giây: năm phím thường rồi một phím dài.
   Nghe một chuỗi như đang gõ thật thì phân biệt bốn dòng dễ hơn nhiều so với
   nghe đúng một tiếng lẻ. */
const RHYTHM = [
  [0, false], [125, false], [255, false], [385, false], [520, false], [700, true],
];
const HOLD = 85; // giữ phím bao lâu trước khi nhả

export default function SwitchAudition() {
  const audioRef = useRef(null);
  const timers = useRef([]);
  const [playing, setPlaying] = useState(null);

  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    audioRef.current?.dispose?.();
  }, []);

  const play = (id) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    // AudioContext chỉ dựng được sau khi người dùng đã tương tác với trang —
    // cú bấm nút này chính là thao tác đó.
    const a = (audioRef.current ||= createSwitchAudio({ volume: 0.55 }));
    a.prime(id);
    setPlaying(id);
    for (const [at, deep] of RHYTHM) {
      timers.current.push(setTimeout(() => a.press({ type: id, deep }), at));
      timers.current.push(setTimeout(() => a.release({ type: id, deep }), at + HOLD));
    }
    const end = RHYTHM[RHYTHM.length - 1][0] + 500;
    timers.current.push(setTimeout(() => setPlaying(null), end));
  };

  return (
    <section className="section-pad" data-od-id="switch-audition">
      <span className="kicker" style={{ color: "var(--gold)" }}>Nghe thử · Bốn dòng</span>
      <h2>Mỗi dòng switch một tiếng gõ</h2>
      <p className="section-lede">
        Bấm “Nghe thử” để nghe một nhịp gõ mẫu của từng dòng. Tiếng ở đây được dựng lại từ đúng
        những thành phần tạo nên tiếng gõ thật: cái tách của lá click, cái khấc giữa hành trình, và
        tiếng vọng trầm khi phím chạm đáy. Nhớ bật loa nhé.
      </p>

      <div className="aud-grid">
        {SWITCHES.map((s) => (
          <article
            className={`aud-card reveal${playing === s.id ? " playing" : ""}`}
            key={s.id}
            style={{ "--c": s.hex }}
            data-od-id={`audition-${s.id}`}
          >
            <div className="aud-shot">
              <img src={`/assets/images/home/switch-${s.id}.webp`} alt={`Switch ${s.name}`} loading="lazy" />
              <span className="aud-tag">{s.tag}</span>
            </div>

            <div className="aud-name">{s.name}</div>
            <div className="aud-vi">{s.vi}</div>
            <p className="aud-short">{s.short}</p>

            <dl className="aud-spec">
              <dt>Cảm giác</dt><dd>{s.feel}</dd>
              <dt>Tiếng</dt><dd>{s.sound}</dd>
              <dt>Lực nhấn</dt><dd>{s.force}</dd>
              <dt>Hành trình</dt><dd>{s.travel}</dd>
            </dl>

            <p className="aud-for"><span>Hợp với</span>{s.forWho}</p>

            <button className="aud-play" onClick={() => play(s.id)} data-od-id={`play-${s.id}`}>
              <span className="ico" aria-hidden="true" />
              {playing === s.id ? "Đang phát…" : "Nghe thử"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
