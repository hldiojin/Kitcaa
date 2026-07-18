import KasaneExperience from "@/components/KasaneExperience";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

// Bảng thông số Kitca (accordion 7 mục) — dùng chung với trang Thông số.
const SPECS = [
  ["01", "Kích thước & Trọng lượng", "Layout 65% nhỏ gọn. Khung phay chính xác, vỏ hoàn thiện thủ công; trọng lượng được cân để phím nằm chắc, cho cảm giác cao cấp trên bàn."],
  ["02", "Chất liệu & Hoàn thiện", "Lớp sơn phủ trên khung nhôm, điểm nhấn kính, chi tiết gỗ và keycap PBT — phối hài hòa giữa vẻ bóng, nhám và trong."],
  ["03", "PCB & Layout", "PCB hot-swap, đi dây từng phím, hỗ trợ nhiều loại switch để bạn tinh chỉnh cảm giác gõ theo ý thích — tháo lắp không cần hàn."],
  ["04", "Layout hỗ trợ", "Hỗ trợ layout ANSI và ISO ở các bố cục 65% phổ biến, đổi phím (remap) mọi nút bằng phần mềm."],
  ["05", "Kết nối & Điều khiển", "Kết nối có dây và không dây, kèm núm xoay tích hợp để chỉnh âm lượng và các thao tác tùy biến."],
  ["06", "Trong hộp có gì", "Bàn phím, thẻ kim loại khắc số phiên bản, cáp, dụng cụ tháo keycap và switch, cùng vài switch dự phòng."],
  ["07", "Bảo quản & Vệ sinh", "Lau bề mặt bằng khăn khô, mềm. Tránh dung môi và ánh nắng trực tiếp lâu để giữ độ bền và độ sâu của lớp hoàn thiện."],
];

export default function Home() {
  return (
    <>
      <canvas id="scene-canvas" />

      <div id="loader">
        <div className="loader-mark">Kitca</div>
        <div className="loader-bar"><span id="loaderFill" /></div>
        <div className="loader-pct"><span id="loaderPct">0</span>% &nbsp;HOÀN TẤT</div>
      </div>

      <SiteHeader />

      <main id="top">
        <section className="hero" data-od-id="hero">
          <h1>BÀN PHÍM CƠ<br /><span className="thin">CUSTOM</span></h1>
          <div className="sub">Chiếc phím custom đầu tiên của bạn</div>
          <div className="scroll-hint"><span>Cuộn để khám phá</span><span className="rail" /></div>
        </section>

        <section id="threeDScrollSection" data-od-id="three-d-scroll">
          <div className="callout left" data-at="0.08" data-od-id="callout-minimalist">
            <h2>ĐẸP TỪ ĐIỀU ĐƠN GIẢN</h2>
            <p>Kitca theo đuổi sự tối giản — đường nét gọn gàng, màu sắc điềm tĩnh, nhưng vẫn tinh tế và ôm tay. Một chiếc bàn phím chỉ cần đặt lên bàn là đã thấy muốn gõ.</p>
            <a className="link" href="/craftanddesign">Tìm hiểu thiết kế</a>
          </div>
          <div className="callout right" data-at="0.24" data-od-id="callout-craftsmanship">
            <h2>HOÀN THIỆN TỈ MỈ</h2>
            <p>Mỗi khung phím Kitca được lắp ráp và tinh chỉnh cẩn thận, từ lớp sơn phủ đến từng con switch. Chúng tôi chăm chút để chiếc phím đến tay bạn là gõ được ngay.</p>
            <a className="link" href="/craftanddesign">Khám phá cách chế tác</a>
          </div>
          <div className="callout left" data-at="0.40" data-od-id="callout-contrast">
            <h2>CHẤT LIỆU TƯƠNG PHẢN</h2>
            <p>Với hình khối tối giản, chất liệu được đưa lên hàng đầu. Nhôm phay, lớp sơn phủ, gỗ và keycap PBT được phối hài hòa thành một tổng thể tương phản mà vẫn liền mạch.</p>
          </div>
          <div className="callout right" data-at="0.56" data-od-id="callout-limited">
            <h2>SẢN XUẤT GIỚI HẠN</h2>
            <p>Vì mỗi khung phím đều được hoàn thiện thủ công, số lượng luôn có hạn. Mỗi chiếc Kitca thuộc một phiên bản được đánh số, kèm thẻ kim loại khắc riêng để chứng thực.</p>
          </div>
          <div className="callout left" data-at="0.72" data-od-id="callout-sensory">
            <h2>TÙY BIẾN CẢM GIÁC GÕ</h2>
            <p>Kitca không chỉ để nhìn — mà để cảm. Bạn có thể thay switch để tạo ra cảm giác gõ và âm thanh đúng ý mình, dù mới chơi lần đầu.</p>
            <dl className="spec-grid">
              <dt>Loại</dt><dd>Linear</dd>
              <dt>Âm thanh</dt><dd>“lạch cạch gọn, đanh”</dd>
              <dt>Lực nhấn</dt><dd>45 cN</dd>
              <dt>Hành trình đầu</dt><dd>2.0 mm</dd>
              <dt>Hành trình tổng</dt><dd>4.0 mm</dd>
            </dl>
          </div>
          <div className="callout right" data-at="0.90" data-od-id="callout-desk">
            <h2>HỢP MỌI GÓC BÀN</h2>
            <p>Được thiết kế cho việc dùng hằng ngày, Kitca hợp với mọi góc làm việc. Không chỉ hòa vào không gian của bạn, mà còn nâng nó lên — thêm gọn gàng và thêm cảm hứng gõ.</p>
            <a className="link" href="/craftanddesign">Tìm hiểu thiết kế</a>
          </div>
        </section>

        <section className="feelplay" id="feelplay" data-od-id="feel-and-play">
          <div className="fp-head"><span>CẢM</span><span>GÕ</span></div>
          <div className="fp-media">
            <div className="fp-card" data-od-id="fp-concept">
              <video src="/assets/videos/kasane-concept-reel-w1280h720.mp4" muted loop playsInline preload="metadata" />
              <div className="label">Video giới thiệu — Xem</div>
            </div>
            <div className="fp-card" data-od-id="fp-demo">
              <video src="/assets/videos/feel-and-play-demo-medium-edited-small.mp4" muted loop playsInline preload="metadata" />
              <div className="label">Cảm &amp; Gõ — Xem</div>
            </div>
          </div>
        </section>

        <section className="techspec" id="techspec" data-od-id="tech-spec">
          <h2>THÔNG SỐ KỸ THUẬT</h2>
          <div id="accordion">
            {SPECS.map(([n, t, body], i) => (
              <div className="acc-item" data-i={i} key={n}>
                <div className="acc-head"><span className="n">{n}</span><span className="t">{t}</span><span className="plus">+</span></div>
                <div className="acc-body"><p>{body}</p></div>
              </div>
            ))}
          </div>
        </section>

        <SiteFooter id="contact" />
      </main>

      <KasaneExperience />
    </>
  );
}
