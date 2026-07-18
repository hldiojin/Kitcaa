import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Liên hệ — Kitca",
  description:
    "Kitca — bàn phím cơ custom cho người mới bắt đầu. Liên hệ để đặt mua hoặc hỏi thêm về chiếc phím đầu tiên của bạn.",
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
            <h1>Kết nối với Kitca</h1>
            <p>
              Cảm ơn bạn đã ghé Kitca! Nếu bạn đang tò mò về phím custom và chưa biết bắt đầu từ
              đâu, thì đây chính là nơi dành cho bạn.
            </p>
            <p>
              Có câu hỏi, hoặc muốn đặt một chiếc Kitca cho riêng mình? Hãy nhắn cho chúng tôi —
              Kitca sẽ đồng hành cùng bạn từ những phím đầu tiên.
            </p>
            <a className="cta" href="/" data-od-id="contact-cta">Khám phá Kitca</a>
          </div>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
