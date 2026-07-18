import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import SpecAccordion from "@/components/SpecAccordion";
import TechSpecExperience from "@/components/TechSpecExperience";

export const metadata = {
  title: "Tech & Spec — KASANÉ",
  description:
    "Precision in every detail — the engineering behind KASANÉ, part by part, and the full technical specification.",
};

// Verbatim from the site's Tech & Spec accordion.
const SPECS = [
  ["01", "Dimensions & Weight", "Compact 65% form factor. Precision-milled frame with a hand-finished urushi shell; weight tuned for a planted, premium feel on the desk."],
  ["02", "Materials & Finish", "Urushi lacquer over an aluminium frame, glass accents, wood detailing and PBT keycaps — combining two of three lacquer expressions: 艶 Tsuya, 錆 Sabi, 澄 Sumi."],
  ["03", "PCB & Layout", "Hot-swappable PCB with per-key wiring, supporting a wide range of switch types so the typing feel can be tuned to preference."],
  ["04", "Supported Layouts", "ANSI and ISO layouts across common 65% arrangements, with software remapping for every key."],
  ["05", "Connection & Controls", "Wired and wireless connectivity with an integrated rotary knob module for volume and custom controls."],
  ["06", "Box Contents", "Keyboard, engraved numbered metal authenticity tag, cable, keycap & switch puller, and spare switches."],
  ["07", "Care & Maintenance", "Wipe the lacquered surface with a soft dry cloth. Avoid solvents and prolonged direct sunlight to preserve the depth of the urushi finish."],
];

export default function TechAndSpec() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="techspec-page">
        <section className="ts-hero" data-od-id="techspec-hero">
          <h1>Precision in Every Detail</h1>
          <p>
            While KASANÉ embodies the spirit of handcrafted urushi lacquer, it is also engineered for
            modern performance. Every element — from battery life to software support — is designed to
            meet the needs of professionals who expect both reliability and refinement.
          </p>
        </section>

        <TechSpecExperience />

        <section className="techspec" data-od-id="techspec-table" style={{ borderTop: "1px solid var(--line)" }}>
          <h2>TECH &amp; SPEC</h2>
          <SpecAccordion items={SPECS} />
        </section>

        <SiteFooter />
      </main>
      <ScrollReveal />
    </>
  );
}
