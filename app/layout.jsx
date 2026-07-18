import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Real faces from kasane-keyboard.com: body Inter, headings Playfair Display.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "K A S A N É",
  description:
    "KASANÉ — Urushi Lacquered Keyboard. Faithful clone rebuilt with Next.js + GSAP + Three.js.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
