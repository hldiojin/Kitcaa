import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Craft & Design — KASANÉ",
  description:
    "Handcrafted with urushi — the Japanese lacquer craft behind KASANÉ, layer by layer.",
};

// Verbatim copy harvested from kasane-keyboard.com/craftanddesign.
const EXPRESSIONS = [
  ["艶", "Tsuya", "A lustrous, glossy coat that reflects light with mirror-like depth."],
  ["錆", "Sabi", "A tactile, opaque ground — matte and grounded to the touch."],
  ["澄", "Sumi", "A transparent layer that reveals the depth lying beneath the surface."],
];

const MEANINGS = [
  ["重ねる", "to pile, repeat", "Urushi is built coat by coat, each layer cured and polished to create depth. This repetition reflects patience, precision, and the timeless craft behind KASANÉ."],
  ["套ねる", "to enclose, sheath", "This nuance suggests wrapping and protection. The keyboard is sheathed not only in lacquer, but in the care that binds tradition with modern design."],
  ["畳ねる", "to fold, overlap", "Folding conveys harmony through overlap. Glossy, rough, and transparent finishes fold into one another, uniting contrasts in a single surface."],
  ["複ねる", "to multiply, entwine", "This character expresses layering as complexity. In KASANÉ, digital function and artisanal craft entwine, multiplying everyday utility with elegance and luxury."],
];

export default function CraftAndDesign() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="craft-page">
        {/* hero */}
        <section className="doc-hero" data-od-id="craft-hero">
          <div className="bg"><img src="/assets/images/craft/urushi-05.webp" alt="" /></div>
          <div className="inner reveal">
            <div className="eyebrow">Craft &amp; Design</div>
            <h1>Handcrafted<br />With Urushi</h1>
            <div className="tagline">A timeless craft meets modern design</div>
            <p className="lede">
              KASANÉ is not just a keyboard — it is a statement of craftsmanship. Each frame is
              finished by hand with urushi, a Japanese lacquer art perfected over centuries. The
              result is a modern tool that carries the spirit of tradition into the digital age.
            </p>
          </div>
        </section>

        {/* learning from traditional craft */}
        <section className="craft-row" data-od-id="craft-tradition">
          <div className="reveal">
            <span className="kicker">01 — Philosophy</span>
            <h2>Learning from Traditional Craft Design</h2>
          </div>
          <div className="body reveal">
            <p>
              The design of KASANÉ draws inspiration from Japanese urushi lacquerware, where
              everyday vessels are shaped with graceful simplicity. Traditional lacquer bowls and
              trays were never ornate — their forms are curved, minimal, and easy to hold, created
              this way so the beauty of the lacquer&apos;s glossy, reflective depth could shine
              without distraction.
            </p>
            <p>
              KASANÉ follows the same philosophy. Its silhouette is clean and understated, shaped to
              fit the human hand with ease, while subtle curves highlight the refined materials and
              finishes. This restraint allows the keyboard&apos;s surface and tactile qualities to
              speak for themselves — transforming daily typing into a moment of quiet luxury.
            </p>
          </div>
        </section>

        <section className="craft-row" data-od-id="craft-ukiyoe">
          <figure className="craft-figure pair reveal">
            <img src="/assets/images/craft/ukiyo-e-05.png" alt="Ukiyo-e woodblock print" />
            <img src="/assets/images/craft/ukiyo-e-07.png" alt="Ukiyo-e woodblock print" />
            <img src="/assets/images/craft/ukiyo-e-03.png" alt="Ukiyo-e woodblock print" />
            <img src="/assets/images/craft/ukiyo-e-06.png" alt="Ukiyo-e woodblock print" />
          </figure>
          <div className="body reveal">
            <span className="kicker">Heritage</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,42px)", marginBottom: 20 }}>
              Rooted in centuries of Japanese art
            </h2>
            <p>
              From ukiyo-e woodblock prints to temple lacquerwork, the visual language of restraint
              and depth informs every surface of KASANÉ — where the material, not ornament, is the
              subject.
            </p>
          </div>
        </section>

        {/* hand-lacquered layer by layer */}
        <section className="craft-row" data-od-id="craft-layers">
          <figure className="craft-figure reveal">
            <img src="/assets/images/craft/urushi-03.webp" alt="Applying urushi lacquer by hand" />
            <figcaption>Urushi applied and cured, coat by coat</figcaption>
          </figure>
          <div className="body reveal">
            <span className="kicker">02 — Process</span>
            <h2 style={{ marginBottom: 24 }}>Hand-Lacquered Layer by Layer</h2>
            <p>
              The making of each KASANÉ frame begins with the touch of an artisan&apos;s brush.
              Layer after layer, urushi is applied with precision, then left to cure slowly before
              being polished to a deep, glass-like finish. This is a process that cannot be rushed.
              Each coat requires time, care, and the steady hands of a master. Subtle variations in
              texture and depth make every frame one of a kind — a signature of the human touch.
            </p>
            <p>
              Because every frame is finished entirely by hand, production is intentionally limited.
              Each KASANÉ keyboard is part of a numbered edition, marked with a small metal tag
              engraved with its unique identity.
            </p>
            <span className="tag-note">KASANÉ — 001 / 100</span>
          </div>
        </section>

        {/* rich contrast in harmony — three expressions */}
        <section className="mean-head" data-od-id="craft-expressions">
          <div className="reveal">
            <span className="kicker" style={{ display: "block", marginBottom: 18 }}>03 — Materials</span>
            <h2>Rich Contrast in Harmony</h2>
            <p>
              With KASANÉ&apos;s minimal form, the materials take center stage — especially the
              urushi lacquer. While objects are usually finished with one style, each KASANÉ
              variation combines two of three expressions. Their interplay of polished and rough,
              opaque and translucent, creates a refined harmony that elevates the keyboard into a
              sensory experience.
            </p>
          </div>
        </section>
        <div className="expr-grid">
          {EXPRESSIONS.map(([glyph, romaji, desc]) => (
            <div className="expr reveal" key={romaji} data-od-id={`expr-${romaji.toLowerCase()}`}>
              <div className="glyph">{glyph}</div>
              <div className="romaji">{romaji}</div>
              <div className="desc">{desc}</div>
            </div>
          ))}
        </div>

        {/* oversized brand band */}
        <div className="brand-band" aria-hidden="true">
          {"KASANÉ".split("").map((c, i) => <span key={i}>{c}</span>)}
        </div>

        {/* why kasané — depth of layering */}
        <section className="mean-head" data-od-id="craft-meaning">
          <div className="reveal">
            <h2>Why “KASANÉ”? The Depth of Layering</h2>
            <p>
              KASANÉ comes from the Japanese verb “kasaneru (かさねる)”, whose meaning shifts with
              the characters used. Each — 重ねる, 套ねる, 畳ねる, and 複ねる — adds a layer of
              significance that shapes the identity of this keyboard.
            </p>
          </div>
        </section>
        <div className="mean-grid">
          {MEANINGS.map(([k, en, d]) => (
            <div className="mean reveal" key={k}>
              <div className="k">{k}</div>
              <div className="en">{en}</div>
              <p className="d">{d}</p>
            </div>
          ))}
        </div>

        {/* closing dialogue */}
        <section className="dialogue" data-od-id="craft-dialogue">
          <div className="bg"><img src="/assets/images/craft/temple-02.webp" alt="" /></div>
          <div className="inner reveal">
            <h2>A Dialogue Between Past and Future</h2>
            <p className="body">
              Urushi is an ancient craft. A keyboard is a modern tool. Together, they create an
              object that transcends both categories — functional and timeless, digital yet
              artisanal. KASANÉ was conceived as more than a device: it is a bridge between heritage
              and innovation, designed for those who value both precision in work and beauty in life.
              In its form, tradition and modernity exist in harmony.
            </p>
            <div className="quote">
              “No two are ever alike.”
              <small>
                Every keyboard carries both the artisan&apos;s touch and its history. More than a
                device, it is a rare artifact, crafted to last, and made to be treasured.
              </small>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
      <ScrollReveal />
    </>
  );
}
