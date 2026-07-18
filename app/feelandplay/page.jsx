import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import FeelPlayExperience from "@/components/FeelPlayExperience";

export const metadata = {
  title: "Feel & Play — KASANÉ",
  description:
    "Feel & Play — the multisensory side of KASANÉ. Hot-swappable switches let you tune your ideal typing feel and sound.",
};

// Switch families are hot-swappable (verified: home Tech&Spec #03). Descriptions are
// universal mechanical-switch definitions; only Linear carries verified product numbers.
const SWITCHES = [
  ["Linear", "switch-linear", "A smooth, consistent keystroke with no bump or click.", "45 cN · 2.0 / 4.0 mm"],
  ["Tactile", "switch-tactile", "A noticeable bump at the actuation point for typing feedback.", "Tactile bump"],
  ["Clicky", "switch-clicky", "A tactile bump paired with a crisp, audible click.", "Click + bump"],
  ["Silent", "switch-silent", "Dampened travel for near-noiseless, late-night typing.", "Dampened"],
];

export default function FeelAndPlay() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="feelplay-page">
        <FeelPlayExperience />

        <section className="section-pad" data-od-id="feelplay-video">
          <span className="kicker">Watch · View</span>
          <h2>In motion</h2>
          <div className="video-grid">
            <div className="fp-card reveal" data-od-id="fp-concept">
              <video src="/assets/videos/kasane-concept-reel-w1280h720.mp4" autoPlay muted loop playsInline />
              <div className="label">Concept Reel</div>
            </div>
            <div className="fp-card reveal" data-od-id="fp-demo">
              <video src="/assets/videos/feel-and-play-demo-medium-edited-small.mp4" autoPlay muted loop playsInline />
              <div className="label">Feel &amp; Play Demo</div>
            </div>
          </div>
        </section>

        <section className="section-pad" data-od-id="feelplay-switches">
          <span className="kicker">Customize · Hot-swappable</span>
          <h2>Choose your switch</h2>
          <div className="switch-grid">
            {SWITCHES.map(([name, img, char, spec]) => (
              <div className="switch-card reveal" key={name} data-od-id={`switch-${name.toLowerCase()}`}>
                <img src={`/assets/images/home/${img}.webp`} alt={`${name} switch`} />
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
