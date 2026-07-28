import KasaneExperience from "@/components/KasaneExperience";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SWITCHES } from "@/lib/switches";

/* Câu hỏi người mới hay hỏi nhất, thay cho bảng thông số của một sản phẩm —
   Kitca là trang hướng dẫn chứ không bán chiếc phím nào. */
const FAQ = [
  ["01", "Bàn phím cơ khác bàn phím thường ở chỗ nào?",
    "Bàn phím thường dùng chung một tấm cao su cho cả bàn phím, nên phím nào cũng na ná nhau và mềm. Bàn phím cơ cho mỗi phím một công tắc riêng — gõ chắc tay hơn, bền hơn nhiều, và quan trọng nhất là bạn đổi được công tắc đó để chọn cảm giác gõ mình thích."],
  ["02", "Mới chơi thì bắt đầu từ đâu?",
    "Bắt đầu bằng một chiếc lắp sẵn có hot-swap, layout 65% hoặc 75%, switch linear hoặc tactile. Cắm dây vào là gõ được ngay, không cần hàn, không cần dụng cụ. Khi đã quen tay, chỉ cần rút switch ra thay là đổi hẳn cảm giác gõ mà không phải mua bàn phím mới."],
  ["03", "Layout 65%, TKL, full-size nghĩa là gì?",
    "Là số phím có trên bàn. Full-size có đủ cả cụm số bên phải. TKL (tenkeyless) bỏ cụm số đó. 65% bỏ thêm hàng phím F, gọn gàng và chừa nhiều chỗ cho chuột — cỡ này được người mới chọn nhiều nhất. 60% bỏ luôn cụm mũi tên, nhỏ nhất nhưng cần thời gian làm quen."],
  ["04", "Hot-swap có thật sự cần không?",
    "Với người mới thì rất nên có. PCB hot-swap cho phép rút và cắm switch bằng tay như thay bóng đèn, không cần hàn. Nghĩa là bạn không phải chọn đúng ngay từ đầu: thấy không hợp thì thay, mỗi lần mất vài phút và không hỏng gì cả."],
  ["05", "Vì sao cùng một loại switch mà mỗi bàn phím một tiếng?",
    "Vì tiếng gõ không chỉ đến từ switch. Khung phím, tấm plate giữ switch, lớp foam bên trong và cả keycap đều góp phần. Khung nhôm đặc cho tiếng đầm và gọn; khung nhựa mỏng thì vang và rỗng hơn. Đây là lý do người chơi lâu năm hay mở phím ra chèn thêm foam."],
  ["06", "Có cần lube switch không?",
    "Không bắt buộc. Lube là bôi một lớp mỡ mỏng vào bên trong switch cho hết tiếng ken két và mượt tay hơn. Nhiều loại switch bây giờ đã được lube sẵn từ nhà máy. Cứ dùng thử trước, thấy sạn hoặc rít thì hẵng tính."],
  ["07", "Vệ sinh và giữ bàn phím thế nào?",
    "Rút keycap ra bằng dụng cụ kẹp, rửa nước ấm với xà phòng loãng rồi phơi thật khô trước khi lắp lại. Phần khung lau bằng khăn mềm và thổi bụi bằng bình khí nén. Tránh dung môi mạnh, và đừng để nắng chiếu trực tiếp lâu ngày."],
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
          <h1>BÀN PHÍM CƠ<br /><span className="thin">NHẬP MÔN</span></h1>
          <div className="sub">Hiểu chiếc phím đầu tiên của bạn</div>
          <div className="scroll-hint"><span>Cuộn để khám phá</span><span className="rail" /></div>
        </section>

        <section id="threeDScrollSection" data-od-id="three-d-scroll">
          <div className="callout left" data-at="0.08" data-od-id="callout-what">
            <h2>BÀN PHÍM CƠ LÀ GÌ?</h2>
            <p>Bàn phím thường dùng chung một tấm cao su cho mọi phím. Bàn phím cơ cho mỗi phím một công tắc riêng — gọi là switch. Đó là lý do nó gõ chắc tay hơn, bền hơn, và đổi được cảm giác gõ theo ý bạn.</p>
          </div>
          <div className="callout right" data-at="0.23" data-od-id="callout-start">
            <h2>KHÔNG KHÓ NHƯ BẠN NGHĨ</h2>
            <p>Nghe “custom” thì tưởng phải biết hàn, biết chỉnh. Thật ra một chiếc lắp sẵn cắm dây vào là gõ được ngay. Mọi thứ còn lại — đổi switch, đổi keycap — học dần cũng kịp.</p>
            <a className="link" href="/feelandplay">Nghe thử các dòng switch</a>
          </div>
          <div className="callout left" data-at="0.38" data-od-id="callout-case">
            <h2>KHUNG QUYẾT ĐỊNH TIẾNG GÕ</h2>
            <p>Cùng một bộ switch, đổi khung là đổi hẳn tiếng. Khung nhôm đặc cho tiếng đầm và gọn; khung nhựa mỏng thì vang và rỗng hơn. Lớp foam bên trong là thứ nhiều người chèn thêm để tiếng gõ dày lại.</p>
          </div>
          <div className="callout right" data-at="0.53" data-od-id="callout-layers">
            <h2>MỞ RA CÓ GÌ BÊN TRONG?</h2>
            <p>Từ trên xuống: keycap, switch, tấm plate giữ switch, mạch PCB đọc phím, rồi tới khung trên và khung dưới. Biết mỗi lớp làm gì là bạn đã đủ vốn để bắt đầu.</p>
            <a className="link" href="/techandspec">Xem từng bộ phận</a>
          </div>

          {/* Chú giải lớp switch — hiện đúng lúc camera đi qua lớp switch, để bốn
              màu đang thấy trên bàn phím có nghĩa ngay tại chỗ. Quãng 0.46→0.90
              là đo trực tiếp trên hoạt cảnh: trước 0.46 lớp switch chưa lộ ra,
              sau 0.90 máy quay đã lùi về bàn làm việc. */}
          <aside className="sw-legend" id="switchLegend" data-from="0.46" data-to="0.90" data-od-id="switch-legend">
            <div className="sw-legend-head">
              <span className="k">Lớp switch</span>
              <span className="t">Bốn dòng phổ biến — bốn cảm giác và bốn tiếng gõ khác nhau</span>
              <a className="lnk" href="/feelandplay">Nghe thử →</a>
            </div>
            <div className="sw-legend-row">
              {SWITCHES.map((s) => (
                <div className="sw-chip" key={s.id} style={{ "--c": s.hex }}>
                  <div className="n"><i />{s.name}</div>
                  <div className="d">{s.feel}</div>
                  <div className="m">{s.force} · {s.travel}</div>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="feelplay" id="feelplay" data-od-id="feel-and-play">
          <div className="fp-head"><span>CẢM</span><span>GÕ</span></div>
          <p className="fp-blurb">
            Đọc thì chỉ hình dung được một nửa. Sang trang Cảm &amp; Gõ để nghe thử tiếng của từng
            dòng switch, tháo thử lớp keycap ra xem bên dưới có gì, rồi gõ thử ngay trên bàn phím
            của bạn.
          </p>
          <div className="fp-media">
            <div className="fp-card" data-od-id="fp-concept">
              <video src="/assets/videos/kasane-concept-reel-w1280h720.mp4" muted loop playsInline preload="metadata" />
              <div className="label">Video giới thiệu</div>
            </div>
            <div className="fp-card" data-od-id="fp-demo">
              <video src="/assets/videos/feel-and-play-demo-medium-edited-small.mp4" muted loop playsInline preload="metadata" />
              <div className="label">Cảm &amp; Gõ — Xem</div>
            </div>
          </div>
        </section>

        <section className="techspec" id="techspec" data-od-id="faq">
          <h2>CÂU HỎI THƯỜNG GẶP</h2>
          <div id="accordion">
            {FAQ.map(([n, t, body], i) => (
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
