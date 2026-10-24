"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, GraduationCap } from "lucide-react";
import { NAV_LINKS, SCHOOL_INFO } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#101820] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 font-black text-white">
          <div className="p-2 bg-[#00AA13] text-white rounded-xl">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-xl tracking-tight">{SCHOOL_INFO.shortName}</span>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-slate-300 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/ppdb"
            className="bg-[#00AA13] hover:bg-[#008f10] text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors"
          >
            Info PPDB
          </Link>
        </nav>

        {/* Tombol Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-[#101820] border-b border-white/10 px-4 pt-2 pb-6 space-y-3">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-sm font-bold text-slate-200 hover:text-[#00AA13]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/ppdb"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-[#00AA13] text-white text-sm font-bold py-3 rounded-full mt-2"
          >
            Info PPDB
          </Link>
        </div>
      )}
    </header>
  );
}