"use client";
import Link from "next/link";
import { useState } from "react";

// Header + menu toàn màn hình, dùng chung cho mọi trang.
// Kitca là trang hướng dẫn, không phải trang bán hàng — header chỉ có thương hiệu và menu.
const LINKS = [
  ["TRANG CHỦ", "/"],
  ["CẢM & GÕ", "/feelandplay"],
  ["THIẾT KẾ", "/craftanddesign"],
  ["THÔNG SỐ", "/techandspec"],
  ["LIÊN HỆ", "/contact"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header data-od-id="site-header">
        <Link href="/" className="brand">Kitca</Link>
        <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Mở menu">
          MENU <span className="bars"><i /><i /></span>
        </button>
      </header>

      <nav id="menu" className={open ? "open" : ""} data-od-id="nav-overlay">
        <div className="menu-close" onClick={() => setOpen(false)}>ĐÓNG ✕</div>
        <div className="menu-links">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </div>
      </nav>
    </>
  );
}
