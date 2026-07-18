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
  metadataBase: new URL("https://kitcaaa.vercel.app"),
  title: "Kitca — Bàn phím cơ custom",
  description:
    "Kitca — bàn phím cơ custom cho người mới bắt đầu. Đẹp, gõ sướng và dễ tùy biến theo ý bạn.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Kitca — Bàn phím cơ custom",
    description:
      "Bàn phím cơ custom cho người mới bắt đầu. Đẹp, gõ sướng và dễ tùy biến theo ý bạn.",
    url: "/",
    siteName: "Kitca",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/assets/images/craft/urushi-05.webp", width: 1200, height: 630, alt: "Kitca — Bàn phím cơ custom" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kitca — Bàn phím cơ custom",
    description: "Bàn phím cơ custom cho người mới bắt đầu.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
