"use client";
import Link from "next/link";
import { useState } from "react";

// Shared header + full-screen menu overlay, reused on every route.
// Real routes (kasane-keyboard.com): /  /feelandplay  /craftanddesign  /techandspec  /contact
const LINKS = [
  ["HOME", "/"],
  ["FEEL & PLAY", "/feelandplay"],
  ["CRAFT & DESIGN", "/craftanddesign"],
  ["TECH & SPEC", "/techandspec"],
  ["CONTACT", "/contact"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header data-od-id="site-header">
        <Link href="/" className="brand">KASANÉ</Link>
        <div className="header-right">
          <Link href="/contact" className="buy-btn">Buy Now</Link>
          <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu">
            MENU <span className="bars"><i /><i /></span>
          </button>
        </div>
      </header>

      <nav id="menu" className={open ? "open" : ""} data-od-id="nav-overlay">
        <div className="menu-close" onClick={() => setOpen(false)}>CLOSE ✕</div>
        {LINKS.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </nav>
    </>
  );
}
