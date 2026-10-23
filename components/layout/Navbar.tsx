"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, GraduationCap } from "lucide-react";
import { NAV_LINKS, SCHOOL_INFO } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Nama Sekolah */}
        <Link href="/" className="flex items-center gap-2.5 font-bold text-slate-900">
          <div className="p-2 bg-blue-700 text-white rounded-lg">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-lg tracking-tight">{SCHOOL_INFO.shortName}</span>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/ppdb"
            className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Info PPDB
          </Link>
        </nav>

        {/* Tombol Menu Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-slate-900"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Dropdown Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/ppdb"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-lg mt-2"
          >
            Info PPDB
          </Link>
        </div>
      )}
    </header>
  );
}