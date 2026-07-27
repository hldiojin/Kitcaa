/*
 * KITCA — bốn dòng switch, một nguồn dữ liệu duy nhất.
 *
 * Cùng bộ dữ liệu này chạy ở ba nơi: bảng thông tin cuộn ở trang chủ, khu gõ
 * thử ở trang Cảm & Gõ, và phần hướng dẫn chọn switch ở trang Thiết kế. Màu
 * `hex` khớp với màu cần switch trên mô hình 3D (lib/switch-palette.js) và với
 * các biến --linear / --tactile / --clicky / --silent trong globals.css.
 *
 * Số liệu là mức phổ biến của từng dòng trên thị trường, dùng để người mới so
 * sánh tương đối giữa bốn dòng — không phải thông số của một mã switch cụ thể.
 */
export const SWITCHES = [
  {
    id: "linear",
    name: "Linear",
    vi: "Trơn đều",
    hex: "#ef4a42",
    tag: "Dễ làm quen nhất",
    short: "Hành trình trơn một nhịp từ trên xuống đáy — không khấc, không tiếng click.",
    feel: "Mượt, đều tay",
    sound: "Trầm và gọn",
    force: "45 cN",
    travel: "2.0 / 4.0 mm",
    forWho: "Người mới chưa biết chọn gì, người chơi game, ai gõ nhanh.",
  },
  {
    id: "tactile",
    name: "Tactile",
    vi: "Có khấc",
    hex: "#d2854a",
    tag: "Gõ văn bản nhiều",
    short: "Có một khấc rõ ngay chỗ phím ăn, nên ngón tay biết phím đã nhận mà không cần nhấn tới đáy.",
    feel: "Một khấc rõ giữa hành trình",
    sound: "Nhẹ, có nhịp",
    force: "55 cN",
    travel: "2.0 / 4.0 mm",
    forWho: "Ai gõ văn bản, code nhiều giờ và muốn có phản hồi ở đầu ngón tay.",
  },
  {
    id: "clicky",
    name: "Clicky",
    vi: "Có tiếng click",
    hex: "#5296ef",
    tag: "Ồn nhất",
    short: "Vừa có khấc, vừa có lá click bật ra tiếng “tách” giòn và vang ở mỗi phím.",
    feel: "Khấc rõ, dứt khoát",
    sound: "Click giòn, vang",
    force: "50 cN",
    travel: "2.2 / 4.0 mm",
    forWho: "Ai thích nghe tiếng gõ và ngồi làm việc một mình.",
  },
  {
    id: "silent",
    name: "Silent",
    vi: "Giảm âm",
    hex: "#e5738a",
    tag: "Êm nhất",
    short: "Có đệm cao su ở hai đầu hành trình để nuốt tiếng va chạm, gõ gần như không ai nghe thấy.",
    feel: "Mềm, hơi “bèo” ở đáy",
    sound: "Rất nhỏ, trầm",
    force: "45 cN",
    travel: "1.9 / 3.7 mm",
    forWho: "Văn phòng chung, phòng trọ, gõ đêm, hay họp online nhiều.",
  },
];

export const SWITCH_BY_ID = Object.fromEntries(SWITCHES.map((s) => [s.id, s]));
