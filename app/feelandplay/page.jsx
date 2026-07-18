import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import FeelPlayExperience from "@/components/FeelPlayExperience";

export const metadata = {
  title: "Cảm & Gõ — Kitca",
  description:
    "Cảm & Gõ — mặt cảm giác của Kitca. Switch hot-swap giúp bạn tinh chỉnh cảm giác gõ và âm thanh theo đúng ý mình.",
};

// Các dòng switch đều hot-swap. Mô tả hướng tới người mới, dễ hình dung.
const SWITCHES = [
  ["Linear", "switch-linear", "Hành trình mượt, đều, không khấc, không tiếng click. Dễ làm quen cho người mới.", "45 cN · 2.0 / 4.0 mm"],
  ["Tactile", "switch-tactile", "Có một khấc nhẹ ở điểm nhận phím, cho phản hồi rõ khi gõ.", "Có khấc phản hồi"],
  ["Clicky", "switch-clicky", "Vừa có khấc, vừa có tiếng click giòn và rõ.", "Click + khấc"],
  ["Silent", "switch-silent", "Hành trình được giảm chấn, gõ êm gần như không tiếng — hợp gõ đêm.", "Giảm chấn, êm"],
];

export default function FeelAndPlay() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="feelplay-page">
        <FeelPlayExperience />

        <section className="section-pad" data-od-id="feelplay-video">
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

        <section className="section-pad" data-od-id="feelplay-switches">
          <span className="kicker">Tùy biến · Hot-swap</span>
          <h2>Chọn switch của bạn</h2>
          <div className="switch-grid">
            {SWITCHES.map(([name, img, char, spec]) => (
              <div className="switch-card reveal" key={name} data-od-id={`switch-${name.toLowerCase()}`}>
                <img src={`/assets/images/home/${img}.webp`} alt={`Switch ${name}`} />
                <div className="name">{name}</div>
                <div className="char">{char}</div>
                <div className="spec">{spec}</div>
              </div>
            ))}
          </div>
        </section>

        <SiteFooter />
      </main>
      <ScrollReveal />
    </>
  );
}
