import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Contact — KASANÉ",
  description:
    "KASANÉ is a demo project — showcasing 3D modeling & animation, immersive web design, and interactive development. Let’s make your idea real.",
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
            <div className="eyebrow">Contact</div>
            <h1>Get in Touch</h1>
            <p>
              Thanks for checking out KASANÉ! This site is a demo project — the keyboard isn&apos;t
              available to order. What is available: my skills in 3D modeling &amp; animation,
              immersive web design, and interactive development.
            </p>
            <p>Got an idea you&apos;d like to bring to life? Let&apos;s make it real together.</p>
            <a className="cta" href="/" data-od-id="contact-cta">View Works</a>
          </div>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
