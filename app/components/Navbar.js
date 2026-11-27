"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#d4af37]/25 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* โลโก้ชื่อ */}
        <Link href="/" className="text-xl font-bold tracking-wider">
          <span className="text-gold-gradient">SOMCHAI</span>
          <span className="ml-1.5 text-xs font-light tracking-widest text-zinc-400 uppercase">
            Portfolio
          </span>
        </Link>

        {/* เมนูบน Desktop */}
        <nav className="hidden space-x-8 text-sm font-medium tracking-wide md:flex">
          <Link href="#about" className="text-zinc-300 transition hover:text-[#f3e5ab]">
            เกี่ยวกับฉัน
          </Link>
          <Link href="#skills" className="text-zinc-300 transition hover:text-[#f3e5ab]">
            ทักษะความสามารถ
          </Link>
          <Link href="#projects" className="text-zinc-300 transition hover:text-[#f3e5ab]">
            ผลงานเด่น
          </Link>
          <Link
            href="#contact"
            className="rounded-full border border-[#d4af37]/60 bg-[#d4af37]/10 px-4 py-1.5 text-[#f3e5ab] transition hover:bg-[#d4af37] hover:text-black"
          >
            ติดต่อฉัน
          </Link>
        </nav>

        {/* ปุ่ม Hamburger บนมือถือ */}
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open Menu"
          className="rounded-lg border border-[#d4af37]/30 p-2 text-[#f3e5ab] transition hover:bg-[#d4af37]/10 md:hidden"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Sidebar บนมือถือ (Mobile Drawer) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm md:hidden">
          <div className="flex h-full w-72 flex-col justify-between border-l border-[#d4af37]/30 bg-[#0e0e12] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#d4af37]/20 pb-4">
                <span className="text-gold-gradient font-bold tracking-wider">MENU</span>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Menu"
                  className="rounded-lg border border-zinc-700 p-1.5 text-zinc-400 hover:border-[#d4af37] hover:text-[#f3e5ab]"
                >
                  ✕
                </button>
              </div>

              <nav className="mt-8 flex flex-col space-y-5 text-base font-medium">
                <Link
                  href="#about"
                  onClick={() => setIsOpen(false)}
                  className="border-b border-zinc-800/80 pb-2 text-zinc-200 hover:text-[#f3e5ab]"
                >
                  เกี่ยวกับฉัน
                </Link>
                <Link
                  href="#skills"
                  onClick={() => setIsOpen(false)}
                  className="border-b border-zinc-800/80 pb-2 text-zinc-200 hover:text-[#f3e5ab]"
                >
                  ทักษะความสามารถ
                </Link>
                <Link
                  href="#projects"
                  onClick={() => setIsOpen(false)}
                  className="border-b border-zinc-800/80 pb-2 text-zinc-200 hover:text-[#f3e5ab]"
                >
                  ผลงานเด่น
                </Link>
                <Link
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#b59024] py-2.5 text-center font-semibold text-black shadow-lg"
                >
                  ติดต่อฉัน
                </Link>
              </nav>
            </div>

            <p className="text-xs text-zinc-500">© สมชาย ใจดี • Portfolio</p>
          </div>
        </div>
      )}
    </header>
  );
}