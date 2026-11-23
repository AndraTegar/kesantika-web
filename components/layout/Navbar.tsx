"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SCHOOL_INFO } from "@/lib/constants";
import { getSiteData } from "@/lib/site-data";

interface NavbarProps {
  pendaftaranUrl?: string;
}

export default function Navbar({ pendaftaranUrl = "/kontak" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [shortName, setShortName] = useState(SCHOOL_INFO.shortName);

  const isExternalPendaftaran = /^https?:\/\//i.test(pendaftaranUrl);

  useEffect(() => {
    getSiteData()
      .then((data) => {
        if (data?.schoolInfo?.shortName) {
          setShortName(data.schoolInfo.shortName);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#BB9E5F] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 font-black text-white"
        >
          <Image
            src="/images/logo.svg"
            alt="Kesantika"
            width={48}
            height={48}
            className="object-contain"
          />
          <span className="text-xl tracking-tight">{shortName}</span>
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

          {isExternalPendaftaran ? (
            <a
              href={pendaftaranUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#971A17] hover:bg-[#7a1512] text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors"
            >
              Info Pendaftaran
            </a>
          ) : (
            <Link
              href={pendaftaranUrl}
              className="bg-[#971A17] hover:bg-[#7a1512] text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors"
            >
              Info Pendaftaran
            </Link>
          )}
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
              className="block py-2 text-sm font-bold text-slate-200 hover:text-[#BB9E5F]"
            >
              {item.label}
            </Link>
          ))}

          {isExternalPendaftaran ? (
            <a
              href={pendaftaranUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-[#971A17] text-white text-sm font-bold py-3 rounded-full mt-2"
            >
              Info Pendaftaran
            </a>
          ) : (
            <Link
              href={pendaftaranUrl}
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-[#971A17] text-white text-sm font-bold py-3 rounded-full mt-2"
            >
              Info Pendaftaran
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
