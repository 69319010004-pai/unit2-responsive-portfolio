import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const notoSansThai = Noto_Sans_Thai({ subsets: ["thai", "latin"] });

export const metadata: Metadata = {
  title: "สมชาย ใจดี | Front-End Developer",
  description: "เว็บไซต์แฟ้มสะสมผลงานของนักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${notoSansThai.className} flex min-h-screen flex-col bg-[#09090b] text-zinc-100 antialiased selection:bg-[#d4af37] selection:text-black`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}