# Ghi chú kỹ thuật — Kitca

Website giới thiệu bàn phím cơ custom Kitca (Next.js 14 App Router · React 18 · Three.js 0.169 · GSAP 3.12).

## Cách hoạt động
- Mỗi mô hình GLB mang sẵn animation baked từ Blender; một ScrollTrigger duy nhất trên `#threeDScrollSection` "tua" thời gian animation theo tiến độ cuộn (`time = duration * progress`). Camera đi theo các empty được animate (không keyframe trong code), có làm mượt bằng lerp.
- WebGL cần `window`, nên module scene được import động bên trong `useEffect` (không chạy khi SSR).
- Cuộn mượt bằng Lenis, được điều khiển qua ticker của GSAP để phần tua 3D luôn đồng bộ với cuộn.

## Các trang
| Trang | Mô tả |
|---|---|
| `/` | Hero bàn phím 3D tua theo cuộn + 6 callout + video CẢM & GÕ + bảng THÔNG SỐ (accordion). |
| `/feelandplay` | Gõ thử tương tác: gõ trên bàn phím hoặc bấm keycap để phím nhún xuống. Đổi 3 lớp hoàn thiện, bật/tắt biểu tượng âm thanh. |
| `/craftanddesign` | Trang thiết kế: triết lý tối giản, quy trình hoàn thiện từng lớp, ba lớp hoàn thiện, bốn giá trị của Kitca. |
| `/techandspec` | Xem tách lớp 8 bộ phận trên mô hình 3D (rê chuột để xem mô tả) + bảng thông số 7 mục. |
| `/contact` | Trang liên hệ trên nền video giới thiệu. |

## Thành phần dùng chung
- `components/SiteHeader.jsx`, `SiteFooter.jsx`, `ScrollReveal.jsx`, `SpecAccordion.jsx`.
- 3D: `lib/feelplay-scene.js` + `FeelPlayExperience.jsx`; `lib/techspec-scene.js` + `TechSpecExperience.jsx`. Cả hai import Three.js phía client.

## Phông chữ
Body **Inter**, tiêu đề **Playfair Display** qua `next/font/google` — đã bật subset `latin` + `vietnamese`.

## Ghi chú
- Nội dung trang được viết bằng tiếng Việt, hướng tới người mới chơi phím custom.
- Nhãn lớp hoàn thiện (Nhám/Bóng/Trong) chỉ là phần hiển thị; id nội bộ (`sabi-sumi`, `tsuya-sumi`, `tsuya-sabi`) vẫn giữ nguyên để khớp với vật liệu 3D.
