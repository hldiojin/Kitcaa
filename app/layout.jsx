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

export const metadata = {
  title: "Kitca — Bàn phím cơ custom",
  description:
    "Kitca — bàn phím cơ custom cho người mới bắt đầu. Đẹp, gõ sướng và dễ tùy biến theo ý bạn.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
