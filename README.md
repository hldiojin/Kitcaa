# Kitca — Bàn phím cơ custom

Website giới thiệu **Kitca** — thương hiệu bàn phím cơ custom dành cho người mới bắt đầu.
Trang web cuộn tương tác với mô hình bàn phím 3D, dựng trên Next.js 14 (App Router), GSAP ScrollTrigger và Three.js.

## Chạy dự án
```bash
npm install     # yêu cầu Node 18.18+
npm run dev     # → http://localhost:3000
npm run build   # build bản production
```

## Cấu trúc
- `app/page.jsx` — trang chủ: hero, phần cuộn 3D + 6 callout, khu vực CẢM & GÕ, bảng THÔNG SỐ (accordion 7 mục), footer.
- `app/feelandplay` — CẢM & GÕ: gõ thử tương tác, đổi lớp hoàn thiện, chọn dòng switch.
- `app/craftanddesign` — THIẾT KẾ: triết lý, quy trình hoàn thiện, chất liệu, vì sao chọn Kitca.
- `app/techandspec` — THÔNG SỐ: khám phá 8 bộ phận trên mô hình 3D + bảng thông số.
- `app/contact` — LIÊN HỆ.
- `components/` — header, footer, các component tương tác 3D (dựng client-side).
- `lib/` — scene Three.js + GSAP (tách riêng khỏi framework).
- `public/assets/` — mô hình, texture, video, hình ảnh, decoder DRACO. Scene dùng `assetBase="/assets"`.

## Phông chữ
Body dùng **Inter**, tiêu đề dùng **Playfair Display** qua `next/font/google`, đã bật subset `vietnamese` để hiển thị đầy đủ dấu tiếng Việt.
