import Link from "next/link";

// Shared footer, reused on every route (mirrors the real site's footer).
const LINKS = [
  ["HOME", "/"],
  ["FEEL & PLAY", "/feelandplay"],
  ["CRAFT & DESIGN", "/craftanddesign"],
  ["TECH & SPEC", "/techandspec"],
  ["CONTACT", "/contact"],
];

export default function SiteFooter({ id = "contact-anchor" }) {
  return (
    <footer id={id} data-od-id="site-footer">
      <div className="foot-brand">KASANÉ</div>
      <nav className="foot-nav">
        {LINKS.map(([label, href]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
      <div className="copyright">©2025 KASANÉ • ALL RIGHTS RESERVED · faithful clone rebuilt with Next.js + GSAP + Three.js</div>
    </footer>
  );
}
