/*
 * KITCA — tiếng gõ của bốn dòng switch, tổng hợp bằng Web Audio.
 *
 * Cả bốn tiếng đều được dựng từ số, không dùng file thu âm: vừa không vướng bản
 * quyền, vừa chỉ nặng vài KB thay vì vài MB, và quan trọng nhất là bốn dòng
 * switch nghe khác nhau đúng ở những điểm cần dạy người mới.
 *
 * Một tiếng gõ thật gồm mấy thành phần rời:
 *   1. tiếng "tách" rất ngắn khi cần switch chạm vào vỏ (2–6 ms, phổ rộng);
 *   2. với dòng clicky, thêm tiếng click của lá click — sáng và ngân hơn hẳn;
 *   3. với dòng tactile, một cái tách nhẹ ở khấc phản hồi, TRƯỚC khi phím tới đáy;
 *   4. tiếng vọng trầm của khung khi phím chạm đáy;
 *   5. tiếng nhựa lạo xạo tắt nhanh.
 * Mỗi thành phần ở đây là một "hạt" (grain): một tiếng nổ nhiễu, hoặc một xung,
 * đưa qua bộ cộng hưởng hai cực. Nhiễu qua cộng hưởng cho tiếng va đập có màu;
 * xung qua cộng hưởng cho sóng sin tắt dần, tức tiếng vọng của khung.
 *
 * Các hạt được render sẵn thành AudioBuffer ngay lần gõ đầu (mỗi tiếng 3 biến
 * thể lệch nhau chút), nên mỗi lần gõ chỉ tốn một BufferSource — bấm liên tục
 * hàng chục phím một giây vẫn không kịp nóng máy.
 */

/** Một hạt: f tần số cộng hưởng, q độ ngân, g biên độ, dec thời gian tắt của
 *  nguồn kích (giây), noise=false nghĩa là kích bằng một xung → ra sóng sin
 *  tắt dần, at là thời điểm hạt bắt đầu (giây). */
const g = (f, q, gain, dec, noise = true, at = 0) => ({ f, q, gain, dec, noise, at });

/* Bốn dòng switch. Chỗ khác nhau nằm đúng ở đặc trưng của từng dòng:
   linear một nhịp gọn · tactile có tách khấc trước khi tới đáy ·
   clicky thêm lá click sáng và ngân · silent bọc đệm nên trầm và rất nhẹ. */
const PROFILES = {
  linear: {
    len: 0.17, level: 1,
    press: [g(2200, 1.8, 0.22, 0.0035), g(196, 20, 0.5, 0, false), g(118, 26, 0.34, 0, false), g(780, 1.1, 0.1, 0.02)],
    release: [g(2900, 1.8, 0.14, 0.003), g(252, 14, 0.24, 0, false), g(1500, 1, 0.06, 0.012)],
  },
  tactile: {
    len: 0.19, level: 1,
    // hạt đầu là cái khấc; cả cụm chạm đáy lùi lại 18 ms để nghe rõ hai nhịp
    press: [g(1500, 2.6, 0.16, 0.004), g(2100, 1.8, 0.2, 0.0035, true, 0.018),
      g(178, 22, 0.5, 0, false, 0.018), g(108, 26, 0.32, 0, false, 0.018), g(700, 1.1, 0.09, 0.022, true, 0.018)],
    release: [g(1800, 2.4, 0.1, 0.0035), g(2600, 1.8, 0.12, 0.003, true, 0.01), g(248, 13, 0.22, 0, false, 0.01)],
  },
  clicky: {
    len: 0.23, level: 1.05,
    // lá click: nổ nhiễu hẹp + một dải ngân kim khí lấn át cả tiếng chạm đáy —
    // đây mới là thứ khiến người ta nhận ra ngay một bàn phím clicky
    press: [g(3400, 5.5, 0.95, 0.007), g(2600, 40, 0.34, 0, false), g(5200, 8, 0.3, 0.004),
      g(2000, 1.8, 0.16, 0.003, true, 0.014), g(200, 18, 0.2, 0, false, 0.014), g(124, 22, 0.12, 0, false, 0.014)],
    release: [g(3000, 5, 0.7, 0.006), g(2400, 30, 0.24, 0, false), g(240, 12, 0.12, 0, false, 0.008)],
  },
  silent: {
    len: 0.13, level: 0.5,
    // đệm silicon ăn hết tiếng tách và cắt ngắn tiếng vọng
    press: [g(1300, 1.4, 0.1, 0.005), g(138, 11, 0.3, 0, false), g(88, 13, 0.2, 0, false), g(520, 1, 0.05, 0.012)],
    release: [g(1700, 1.3, 0.06, 0.004), g(190, 8, 0.12, 0, false)],
  },
};

export const SOUND_TYPES = Object.keys(PROFILES);

/* Bộ cộng hưởng hai cực: y[n] = x[n] + 2r·cos(w)·y[n-1] − r²·y[n-2].
   r quyết định độ ngân (τ ≈ q/πf).
   Độ lợi của bộ lọc phải bù lại, và bù khác nhau tùy nguồn kích: với nhiễu
   trắng, độ lợi hiệu dụng là 1/√(1−r²); với một xung đơn, đáp ứng là
   r^n·sin((n+1)w)/sin(w) nên đỉnh xấp xỉ 1/sin(w). Dùng nhầm một công thức cho
   cả hai thì hoặc tiếng vọng trầm biến mất, hoặc tiếng tách bị đè xuống — và
   đúng hai thứ đó mới là chỗ bốn dòng switch khác nhau. */
function grain(out, gr, sr, jitter) {
  const from = Math.round(gr.at * sr);
  const w = (2 * Math.PI * gr.f * jitter) / sr;
  if (w <= 0 || w >= Math.PI) return;
  const r = Math.exp(-w / (2 * gr.q));
  const c1 = 2 * r * Math.cos(w);
  const c2 = -r * r;
  const k = gr.dec > 0 ? 1 / (gr.dec * sr) : 0;
  const amp = gr.gain * (gr.dec > 0 ? Math.sqrt(1 - r * r) : Math.sin(w));
  let y1 = 0;
  let y2 = 0;
  for (let i = from; i < out.length; i++) {
    let x;
    if (gr.dec > 0) x = (Math.random() * 2 - 1) * Math.exp(-(i - from) * k);
    else x = i === from ? 1 : 0;
    const y = x + c1 * y1 + c2 * y2;
    y2 = y1;
    y1 = y;
    out[i] += y * amp;
  }
}

function renderBuffer(ctx, profile, phase, jitter) {
  const sr = ctx.sampleRate;
  const n = Math.max(1, Math.ceil(profile.len * sr));
  const buf = ctx.createBuffer(1, n, sr);
  const out = buf.getChannelData(0);
  for (const gr of profile[phase]) grain(out, gr, sr, jitter);

  // vuốt 6 ms cuối về 0 — cắt ngang buffer sẽ nghe thành một tiếng "cạch"
  const fade = Math.min(n, Math.round(0.006 * sr));
  for (let i = 0; i < n; i++) {
    let v = Math.tanh(out[i] * 1.6) * 0.62 * profile.level; // giới hạn mềm
    const tail = n - i;
    if (tail < fade) v *= tail / fade;
    out[i] = v;
  }
  return buf;
}

const JITTERS = [0.97, 1, 1.035]; // ba biến thể: gõ liên tục không nghe như máy

/**
 * Tạo bộ phát tiếng gõ. AudioContext chỉ được dựng ở lần gõ đầu tiên (trình
 * duyệt chặn audio trước khi người dùng tương tác), và buffer của mỗi dòng
 * switch chỉ render khi dòng đó thực sự được dùng.
 */
export function createSwitchAudio({ type = "linear", volume = 0.55, enabled = true } = {}) {
  let ctx = null;
  let master = null;
  const cache = new Map(); // `${type}:${phase}` -> AudioBuffer[]

  const ensure = () => {
    if (typeof window === "undefined") return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = volume;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };

  const buffers = (t, phase) => {
    const key = `${t}:${phase}`;
    let list = cache.get(key);
    if (!list) {
      const profile = PROFILES[t] || PROFILES.linear;
      list = JITTERS.map((j) => renderBuffer(ctx, profile, phase, j));
      cache.set(key, list);
    }
    return list;
  };

  const fire = (phase, { type: t = type, deep = false, gain = 1 } = {}) => {
    if (!enabled || !ensure()) return;
    const list = buffers(PROFILES[t] ? t : "linear", phase);
    const src = ctx.createBufferSource();
    src.buffer = list[(Math.random() * list.length) | 0];
    // phím dài (Space, Enter…) nghe trầm và to hơn vì keycap lớn, khoang rỗng hơn
    src.playbackRate.value = (deep ? 0.84 : 1) * (0.975 + Math.random() * 0.05);
    const vca = ctx.createGain();
    vca.gain.value = gain * (deep ? 1.28 : 1) * (0.88 + Math.random() * 0.24);
    src.connect(vca).connect(master);
    src.start();
  };

  return {
    /** Nạp trước buffer để tiếng đầu tiên không bị trễ. Gọi trong một sự kiện
     *  người dùng (click/keydown), nếu không trình duyệt sẽ chặn AudioContext. */
    prime(t = type) {
      if (!ensure()) return;
      buffers(PROFILES[t] ? t : "linear", "press");
      buffers(PROFILES[t] ? t : "linear", "release");
    },
    setType(t) { if (PROFILES[t]) type = t; },
    setEnabled(v) { enabled = !!v; },
    setVolume(v) { volume = v; if (master) master.gain.value = v; },
    press(opts) { fire("press", opts); },
    release(opts) { fire("release", opts); },
    dispose() { ctx?.close?.(); ctx = null; master = null; cache.clear(); },
  };
}
