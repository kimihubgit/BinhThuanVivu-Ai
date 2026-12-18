import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileDock from "@/components/MobileDock";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bình Thuận Vivu — Ăn ngon - Ở đẹp - Đi vui",
  description:
    "ĂN NGON - Ở ĐẸP - ĐI VUI tất cả mọi chỗ. Bảng xếp hạng quán ăn, cà phê, khách sạn, phòng tập và điểm tham quan ở Bình Thuận do người địa phương kiểm chứng.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable} suppressHydrationWarning>
      <body
        className="min-h-screen bg-white font-sans text-[#0f1a14] antialiased"
        suppressHydrationWarning
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileDock />
      </body>
    </html>
  );
}
