import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Inter cho body, Playfair Display cho tiêu đề. Thêm subset "vietnamese"
// để hiển thị đầy đủ dấu tiếng Việt — vẫn giữ nguyên hai phông chữ.
const inter = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const TITLE = "Kitca — Nhập môn bàn phím cơ";
const DESC =
  "Hướng dẫn bàn phím cơ cho người mới: switch khác nhau ra sao, nghe thử tiếng gõ từng dòng, chọn keycap, và đọc hiểu thông số khi đi mua.";

export const metadata = {
  metadataBase: new URL("https://kitcaaa.vercel.app"),
  title: TITLE,
  description: DESC,
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: "/",
    siteName: "Kitca",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/assets/images/home/switch-clicky.webp", width: 2160, height: 2160, alt: "Switch bàn phím cơ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
