import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import FeelPlayExperience from "@/components/FeelPlayExperience";
import SwitchAudition from "@/components/SwitchAudition";

export const metadata = {
  title: "Cảm & Gõ — Kitca",
  description:
    "Nghe thử và gõ thử bốn dòng switch phổ biến: linear, tactile, clicky và silent. Hướng dẫn chọn switch cho người mới chơi bàn phím cơ.",
};

// Chọn dòng nào cho hoàn cảnh nào — phần người mới hỏi nhiều nhất.
const PICKS = [
  ["Chưa biết gì, ráp chiếc đầu tiên", "Linear", "var(--linear)", "Nhẹ tay, không có tiếng lạ, hợp với gần như mọi việc. Chọn sai thì thay sau cũng được."],
  ["Gõ văn bản, viết code cả ngày", "Tactile", "var(--tactile)", "Cái khấc giữa hành trình cho bạn biết phím đã ăn, đỡ phải nhấn hết cỡ nên tay ít mỏi hơn."],
  ["Ở phòng chung, gõ đêm, họp online", "Silent", "var(--silent)", "Có đệm giảm chấn nên gần như không ai nghe thấy. Đánh đổi là cảm giác ở đáy hơi mềm."],
  ["Chơi game, cần nhấn lặp thật nhanh", "Linear", "var(--linear)", "Không vướng khấc nên nhấn liên tục rất nhanh và đều tay."],
  ["Thích nghe tiếng gõ, ngồi một mình", "Clicky", "var(--clicky)", "Tiếng tách giòn và rõ ở từng phím. Nhưng đừng mang tới chỗ đông người."],
];

export default function FeelAndPlay() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="feelplay-page">
        <FeelPlayExperience />

        <SwitchAudition />

        <section className="section-pad" style={{ "--c": "var(--clicky)" }} data-od-id="feelplay-picker">
          <span className="kicker">Chọn switch</span>
          <h2>Vậy nên chọn dòng nào?</h2>
          <p className="section-lede">
            Không có dòng nào “đúng” hơn dòng nào — chỉ có dòng hợp với chỗ bạn ngồi và việc bạn
            làm. Và vì bàn phím hot-swap cho phép rút switch ra thay bằng tay trong vài giây, chọn
            sai cũng không sao cả.
          </p>
          <div className="pick-list">
            {PICKS.map(([when, pick, c, why]) => (
              <div className="pick reveal" key={when} style={{ "--c": c }}>
                <div className="pick-when">{when}</div>
                <div className="pick-name">{pick}</div>
                <p className="pick-why">{why}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-pad" style={{ "--c": "var(--silent)" }} data-od-id="feelplay-terms">
          <span className="kicker">Từ điển bỏ túi</span>
          <h2>Mấy chữ hay gặp</h2>
          <div className="term-grid">
            <div className="term reveal">
              <div className="t">Hành trình</div>
              <p>
                Quãng đường phím đi từ lúc chạm tay tới lúc chạm đáy, thường 4 mm. Con số đầu
                (2 mm) là chỗ phím “ăn” — từ đó máy đã tính là bạn gõ, không cần nhấn hết.
              </p>
            </div>
            <div className="term reveal">
              <div className="t">Lực nhấn (cN)</div>
              <p>
                Phải ấn mạnh cỡ nào phím mới xuống. 45 cN là mức nhẹ và phổ biến nhất; trên 60 cN
                là nặng, gõ lâu sẽ mỏi nếu chưa quen tay.
              </p>
            </div>
            <div className="term reveal">
              <div className="t">Hot-swap</div>
              <p>
                Rút và cắm switch bằng tay, không cần hàn. Đây là thứ khiến việc đổi switch trở nên
                dễ — và cũng là lý do bạn không cần chọn đúng ngay từ lần đầu.
              </p>
            </div>
            <div className="term reveal">
              <div className="t">Lube</div>
              <p>
                Bôi một lớp mỡ mỏng vào bên trong switch cho hết tiếng ken két và mượt tay hơn.
                Không bắt buộc, nhưng khá nhiều người mê phím cơ vì đúng công đoạn này.
              </p>
            </div>
          </div>
        </section>

        <section className="section-pad" style={{ "--c": "var(--tactile)" }} data-od-id="feelplay-video">
          <span className="kicker">Xem · Trải nghiệm</span>
          <h2>Chuyển động</h2>
          <div className="video-grid">
            <div className="fp-card reveal" data-od-id="fp-concept">
              <video src="/assets/videos/kasane-concept-reel-w1280h720.mp4" autoPlay muted loop playsInline />
              <div className="label">Video giới thiệu</div>
            </div>
            <div className="fp-card reveal" data-od-id="fp-demo">
              <video src="/assets/videos/feel-and-play-demo-medium-edited-small.mp4" autoPlay muted loop playsInline />
              <div className="label">Demo Cảm &amp; Gõ</div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
      <ScrollReveal />
    </>
  );
}
