/*
 * KITCA — hình minh họa cho phần hướng dẫn switch và keycap.
 *
 * Tất cả đều là SVG vẽ tay ngay trong mã, không phải ảnh chụp. Lý do: hình kỹ
 * thuật thì phải đúng và phải đọc được nhãn, mà ảnh chụp switch bổ đôi hay bộ
 * keycap đủ profile thì không tự có. Vẽ bằng SVG còn cho phép hình ăn theo biến
 * màu --c của từng khối, nên mỗi mục giữ đúng màu dòng switch của nó.
 *
 * Nét vẽ dùng currentColor / var(--c) để tự hợp với nền tối của trang.
 */

/* ---------- 1. Mặt cắt một con switch ---------- */
export function SwitchAnatomy() {
  // nhãn: [x, y, chữ, neo] — toạ độ trong hệ của viewBox
  const labels = [
    [24, 52, "Cần (stem)", "start", 148, 62],
    [24, 112, "Vỏ trên", "start", 150, 118],
    [24, 176, "Lá đồng", "start", 168, 196],
    [24, 236, "Lò xo", "start", 186, 226],
    [376, 112, "Ngàm giữ keycap", "end", 236, 46],
    [376, 176, "Vỏ dưới", "end", 268, 232],
    [376, 250, "Chân cắm", "end", 232, 292],
  ];
  return (
    <svg className="art art-anatomy" viewBox="0 0 400 320" role="img"
      aria-label="Mặt cắt một con switch bàn phím cơ, chú thích các bộ phận bên trong">
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        {/* đường dẫn từ nhãn tới bộ phận */}
        <g stroke="currentColor" strokeOpacity=".28" strokeWidth="1" strokeDasharray="2 3">
          {labels.map(([lx, ly, , anchor, tx, ty]) => (
            <line key={`${lx}-${ly}`} x1={anchor === "start" ? lx + 78 : lx - 96} y1={ly - 4} x2={tx} y2={ty} />
          ))}
        </g>

        {/* vỏ dưới */}
        <path d="M132 168 h136 v92 h-136 z" stroke="currentColor" strokeOpacity=".75" strokeWidth="1.6" />
        <path d="M118 260 h164 v14 h-164 z" stroke="currentColor" strokeOpacity=".75" strokeWidth="1.6" />
        {/* vỏ trên */}
        <path d="M138 96 h124 v72 h-124 z" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.6" />
        <path d="M150 96 v-10 h100 v10" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.6" />
        {/* cần switch — phần mang màu của dòng, đúng như ngoài đời */}
        <path d="M182 40 h36 v18 h14 v14 h-14 v86 h-36 v-86 h-14 v-14 h14 z"
          fill="var(--c)" fillOpacity=".9" stroke="var(--c)" strokeWidth="1.4" />
        {/* lò xo */}
        <path d="M188 176 l24 10 l-24 10 l24 10 l-24 10 l24 10 l-24 10 l24 10"
          stroke="currentColor" strokeOpacity=".6" strokeWidth="1.4" />
        {/* lá đồng: cặp tiếp điểm, chỗ phím "ăn" */}
        <path d="M154 186 q10 18 0 36 q-8 14 4 22" stroke="var(--c)" strokeOpacity=".8" strokeWidth="1.4" />
        <path d="M246 186 q-10 18 0 36 q8 14 -4 22" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.4" />
        {/* chân cắm */}
        <path d="M172 274 v22 M228 274 v22" stroke="var(--c)" strokeOpacity=".85" strokeWidth="3" />
      </g>
      <g fontSize="11" letterSpacing=".08em" fill="currentColor" fillOpacity=".72">
        {labels.map(([x, y, text, anchor]) => (
          <text key={text} x={x} y={y} textAnchor={anchor}>{text}</text>
        ))}
      </g>
    </svg>
  );
}

/* ---------- 2. Đồ thị lực theo hành trình ---------- */
/* Trục ngang là hành trình phím đi xuống, trục dọc là lực phải ấn. Đây là cách
   gọn nhất để thấy "khấc" của tactile/clicky thật ra là cái gì: một chỗ lực vọt
   lên rồi tụt xuống, chứ không phải một tiếng động. */
const CURVES = {
  linear: "M30 128 L206 44",
  tactile: "M30 132 C60 122 74 78 92 74 C112 70 116 104 134 110 C160 118 184 66 206 44",
  clicky: "M30 132 C58 124 72 74 88 70 C104 66 106 96 118 112 C142 122 184 66 206 44",
};

export function ForceCurve({ kind = "linear", label }) {
  return (
    <svg className="art art-curve" viewBox="0 0 240 160" role="img"
      aria-label={`Đồ thị lực theo hành trình của switch ${label || kind}`}>
      {/* khung trục */}
      <g stroke="currentColor" strokeOpacity=".22" strokeWidth="1">
        <line x1="30" y1="12" x2="30" y2="140" />
        <line x1="30" y1="140" x2="216" y2="140" />
      </g>
      {/* mốc phím ăn */}
      <line x1="118" y1="18" x2="118" y2="140" stroke="var(--c)" strokeOpacity=".35"
        strokeWidth="1" strokeDasharray="3 4" />
      <text x="122" y="26" fontSize="9.5" letterSpacing=".1em" fill="var(--c)" fillOpacity=".85">
        PHÍM ĂN
      </text>
      <path d={CURVES[kind] || CURVES.linear} fill="none" stroke="var(--c)"
        strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {kind === "clicky" && (
        <g stroke="var(--c)" strokeWidth="1.4" strokeLinecap="round" opacity=".8">
          <path d="M124 96 l10 -8 M128 104 l13 -4 M126 112 l12 2" />
        </g>
      )}
      <g fontSize="9.5" letterSpacing=".12em" fill="currentColor" fillOpacity=".5">
        <text x="30" y="154">HÀNH TRÌNH →</text>
        <text x="22" y="14" textAnchor="end" transform="rotate(-90 22 14)">LỰC →</text>
      </g>
    </svg>
  );
}

/* ---------- 3. Biên dạng keycap nhìn ngang ---------- */
/* rows: chiều cao và độ nghiêng của từng hàng phím, tính từ hàng dưới cùng lên.
   Vẽ bằng vòng lặp thay vì gõ tay path — vừa ngắn vừa không sai toạ độ. */
export function KeycapProfile({ rows, spherical = false }) {
  const W = 34;
  const GAP = 5;
  const BASE = 84;
  return (
    <svg className="art art-profile" viewBox="0 0 168 96" role="img" aria-hidden="true">
      <line x1="4" y1={BASE} x2="164" y2={BASE} stroke="currentColor" strokeOpacity=".22" strokeWidth="1" />
      {rows.map(([h, tilt], i) => {
        const x = 6 + i * (W + GAP);
        const lY = BASE - h + tilt;
        const rY = BASE - h - tilt;
        const top = spherical
          ? `M${x + 6} ${lY} Q${x + W / 2} ${(lY + rY) / 2 + 5} ${x + W - 6} ${rY}`
          : `M${x + 6} ${lY} L${x + W - 6} ${rY}`;
        return (
          <g key={i} fill="none" strokeLinejoin="round">
            <path d={`M${x} ${BASE} L${x + 6} ${lY}`} stroke="var(--c)" strokeOpacity=".75" strokeWidth="1.6" />
            <path d={`M${x + W} ${BASE} L${x + W - 6} ${rY}`} stroke="var(--c)" strokeOpacity=".75" strokeWidth="1.6" />
            <path d={top} stroke="var(--c)" strokeWidth="2" />
            <path d={`M${x} ${BASE} h${W}`} stroke="currentColor" strokeOpacity=".3" strokeWidth="1.4" />
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- 4. Bề ngang các phím, tính theo "u" ---------- */
export function KeyUnits({ units }) {
  const U = 26; // 1u trên hình
  const H = 26;
  return (
    <svg className="art art-units" viewBox="0 0 400 220" role="img"
      aria-label="So sánh bề ngang các phím theo đơn vị u">
      {units.map(([u, name], i) => {
        const y = 8 + i * (H + 10);
        const w = u * U;
        return (
          <g key={name}>
            <rect x="0" y={y} width={w} height={H} rx="4" fill="var(--c)" fillOpacity=".12"
              stroke="var(--c)" strokeOpacity=".6" strokeWidth="1.4" />
            <text x="10" y={y + 17} fontSize="11" fill="currentColor" fillOpacity=".85">{u}u</text>
            <text x={w + 12} y={y + 17} fontSize="11.5" letterSpacing=".04em"
              fill="currentColor" fillOpacity=".6">{name}</text>
          </g>
        );
      })}
    </svg>
  );
}
