import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

const inter = Inter({
  // "vietnamese" subset is required for correct diacritics (ổ, ứ, ệ, …).
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kitca — Nhập môn bàn phím cơ custom",
    template: "%s — Kitca",
  },
  description:
    "Mổ xẻ một chiếc bàn phím cơ custom theo từng lớp — keycap, switch, stabilizer, plate, gasket, PCB, foam, case. Học từng bộ phận một cách trực quan, dành cho người mới.",
  metadataBase: new URL("https://kitca.local"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={inter.variable}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
