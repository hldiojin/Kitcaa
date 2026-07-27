import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Liên hệ — Kitca",
  description:
    "Kitca — hướng dẫn nhập môn bàn phím cơ. Gửi câu hỏi của bạn về switch, keycap hay chiếc phím đầu tiên.",
};

export default function Contact() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="contact-page">
        <section className="contact" data-od-id="contact-hero">
          <div className="bg">
            <video
              src="/assets/videos/kasane-concept-reel-w1280h720.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="inner">
            <div className="eyebrow">Liên hệ</div>
            <h1>Còn thắc mắc gì?</h1>
            <p>
              Kitca là một trang hướng dẫn — chúng tôi không bán bàn phím. Mục đích duy nhất là để
              một người chưa biết gì về phím cơ vẫn đọc hiểu và tự chọn được chiếc đầu tiên.
            </p>
            <p>
              Nếu có chỗ nào trong bài còn khó hiểu, hoặc bạn đang cân nhắc giữa hai lựa chọn mà
              chưa quyết được, cứ nhắn cho chúng tôi. Góp ý để nội dung dễ hiểu hơn thì càng quý.
            </p>
            <a className="cta" href="/feelandplay" data-od-id="contact-cta">Nghe thử bốn dòng switch</a>
          </div>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
