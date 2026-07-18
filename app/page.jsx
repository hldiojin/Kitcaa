import KasaneExperience from "@/components/KasaneExperience";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

// Real TECH & SPEC accordion (7 items, from the site's home route).
const SPECS = [
  ["01", "Dimensions & Weight", "Compact 65% form factor. Precision-milled frame with a hand-finished urushi shell; weight tuned for a planted, premium feel on the desk."],
  ["02", "Materials & Finish", "Urushi lacquer over an aluminium frame, glass accents, wood detailing and PBT keycaps — combining two of three lacquer expressions: 艶 Tsuya, 錆 Sabi, 澄 Sumi."],
  ["03", "PCB & Layout", "Hot-swappable PCB with per-key wiring, supporting a wide range of switch types so the typing feel can be tuned to preference."],
  ["04", "Supported Layouts", "ANSI and ISO layouts across common 65% arrangements, with software remapping for every key."],
  ["05", "Connection & Controls", "Wired and wireless connectivity with an integrated rotary knob module for volume and custom controls."],
  ["06", "Box Contents", "Keyboard, engraved numbered metal authenticity tag, cable, keycap & switch puller, and spare switches."],
  ["07", "Care & Maintenance", "Wipe the lacquered surface with a soft dry cloth. Avoid solvents and prolonged direct sunlight to preserve the depth of the urushi finish."],
];

export default function Home() {
  return (
    <>
      <canvas id="scene-canvas" />

      <div id="loader">
        <div className="loader-mark">KASANÉ</div>
        <div className="loader-bar"><span id="loaderFill" /></div>
        <div className="loader-pct"><span id="loaderPct">0</span>% &nbsp;COMPLETED</div>
      </div>

      <SiteHeader />

      <main id="top">
        <section className="hero" data-od-id="hero">
          <h1>URUSHI LACQUERED<br /><span className="thin">KEYBOARD</span></h1>
          <div className="sub">Hand Crafted in Japan</div>
          <div className="scroll-hint"><span>Scroll to Explore</span><span className="rail" /></div>
        </section>

        <section id="threeDScrollSection" data-od-id="three-d-scroll">
          <div className="callout left" data-at="0.08" data-od-id="callout-minimalist">
            <h2>MINIMALIST LUXURY</h2>
            <p>KASANÉ embodies minimalist luxury — simple in form and subtle in color, yet elegant and ergonomically shaped. Inspired by Japanese lacquerware, its refined design brings comfort to the hand and elevates the everyday typing experience.</p>
            <a className="link" href="/craftanddesign">Explore design backstories</a>
          </div>
          <div className="callout right" data-at="0.24" data-od-id="callout-craftsmanship">
            <h2>CRAFTSMANSHIP</h2>
            <p>Each frame is finished by hand with urushi, a Japanese lacquer art perfected over centuries. KASANÉ carries this timeless tradition into the digital age.</p>
            <a className="link" href="/craftanddesign">Discover urushi craftsmanship</a>
          </div>
          <div className="callout left" data-at="0.40" data-od-id="callout-contrast">
            <h2>RICH MATERIAL CONTRAST</h2>
            <p>With its minimal form, the materials take center stage. Urushi lacquer, glass, wood, and PBT are harmonized into a singular aesthetic of rich contrast and coherence.</p>
          </div>
          <div className="callout right" data-at="0.56" data-od-id="callout-limited">
            <h2>LIMITED PRODUCTION</h2>
            <p>Because every frame is handcrafted, production is intentionally limited. Each KASANÉ keyboard belongs to a numbered edition, marked with an engraved metal tag for authenticity.</p>
          </div>
          <div className="callout left" data-at="0.72" data-od-id="callout-sensory">
            <h2>CUSTOMIZE SENSORY EXPERIENCE</h2>
            <p>KASANÉ is more than visual design — it&apos;s a multisensory experience. Users can swap switches to craft their ideal typing feel.</p>
            <dl className="spec-grid">
              <dt>Type</dt><dd>Linear</dd>
              <dt>Sounds</dt><dd>“snappy clack-clack”</dd>
              <dt>Force</dt><dd>45 cN</dd>
              <dt>Pre Travel</dt><dd>2.0 mm</dd>
              <dt>Total Travel</dt><dd>4.0 mm</dd>
            </dl>
          </div>
          <div className="callout right" data-at="0.90" data-od-id="callout-desk">
            <h2>BEST FIT TO YOUR DESK SETUP</h2>
            <p>Designed for daily use, KASANÉ enhances any desk setup. More than just blending into your space, it elevates it — adding aesthetic harmony and a premium typing experience.</p>
            <a className="link" href="/craftanddesign">Explore design backstories</a>
          </div>
        </section>

        <section className="feelplay" id="feelplay" data-od-id="feel-and-play">
          <div className="fp-head"><span>FEEL</span><span>PLAY</span></div>
          <div className="fp-media">
            <div className="fp-card" data-od-id="fp-concept">
              <video src="/assets/videos/kasane-concept-reel-w1280h720.mp4" muted loop playsInline preload="metadata" />
              <div className="label">Concept Reel — Watch</div>
            </div>
            <div className="fp-card" data-od-id="fp-demo">
              <video src="/assets/videos/feel-and-play-demo-medium-edited-small.mp4" muted loop playsInline preload="metadata" />
              <div className="label">Feel &amp; Play — View</div>
            </div>
          </div>
        </section>

        <section className="techspec" id="techspec" data-od-id="tech-spec">
          <h2>TECH &amp; SPEC</h2>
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
