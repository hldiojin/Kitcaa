import Link from "next/link";

// Footer dùng chung cho mọi trang.
const LINKS = [
  ["TRANG CHỦ", "/"],
  ["CẢM & GÕ", "/feelandplay"],
  ["THIẾT KẾ", "/craftanddesign"],
  ["THÔNG SỐ", "/techandspec"],
  ["LIÊN HỆ", "/contact"],
];

export default function SiteFooter({ id = "contact-anchor" }) {
  return (
    <footer id={id} data-od-id="site-footer">
      <div className="foot-brand">Kitca</div>
      <nav className="foot-nav">
        {LINKS.map(([label, href]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
      <div className="copyright">©2026 Kitca · Hướng dẫn nhập môn bàn phím cơ cho người mới</div>
    </footer>
  );
}
