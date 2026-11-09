
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  ArrowRight,
  Check,
  List,
} from "lucide-react";

import { PROGRAM_KERJA } from "@/lib/progja";

type Props = {
  currentSlug: string;
};

export default function ProgramNavigation({ currentSlug }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const currentIndex = PROGRAM_KERJA.findIndex(
    (program) => program.slug === currentSlug
  );

  // Jika slug tidak ditemukan, jangan tampilkan navigasi
  if (currentIndex === -1) {
    return null;
  }

  const previousProgram = PROGRAM_KERJA[currentIndex - 1];
  const nextProgram = PROGRAM_KERJA[currentIndex + 1];
  const currentProgram = PROGRAM_KERJA[currentIndex];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">

      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

        {/* HEADER */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
              Eksplorasi
            </span>

            <h2 className="mt-2 text-2xl font-black text-[#101820]">
              Program Kerja Lainnya
            </h2>
          </div>

          <span className="rounded-full bg-[#971A17]/10 px-4 py-2 text-xs font-extrabold text-[#971A17]">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(PROGRAM_KERJA.length).padStart(2, "0")}
          </span>
        </div>

        {/* DROPDOWN */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            className="flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8F9FA] p-4 text-left transition-colors hover:border-[#971A17]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="rounded-xl bg-[#971A17]/10 p-3">
                <List className="h-5 w-5 text-[#971A17]" />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-400">
                  Program yang sedang dibuka
                </p>

                <p className="truncate font-bold text-[#101820]">
                  {currentProgram.nama}
                </p>
              </div>
            </div>

            {isOpen ? (
              <ChevronUp className="h-5 w-5 shrink-0 text-[#971A17]" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0 text-[#971A17]" />
            )}
          </button>

          {/* DAFTAR PROGRAM */}
          {isOpen && (
            <div className="mt-3 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">

              {PROGRAM_KERJA.map((program, index) => {
                const isActive = program.slug === currentSlug;

                return (
                  <Link
                    key={program.slug}
                    href={`/progja/${program.slug}`}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl p-3 transition-colors ${
                      isActive
                        ? "bg-[#971A17] text-white"
                        : "text-[#101820] hover:bg-slate-100"
                    }`}
                  >
                    <span
                      className={`text-xs font-extrabold ${
                        isActive ? "text-white/70" : "text-slate-400"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex-1 text-sm font-semibold">
                      {program.nama}
                    </span>

                    {isActive && (
                      <Check className="h-4 w-4" />
                    )}
                  </Link>
                );
              })}

            </div>
          )}
        </div>

        {/* PREVIOUS & NEXT */}
        <div className="mt-6 grid grid-cols-2 gap-3">

          {previousProgram ? (
            <Link
              href={`/progja/${previousProgram.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200 p-4 transition-all hover:border-[#971A17] hover:bg-[#971A17]/5"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-[#971A17] transition-transform group-hover:-translate-x-1" />

              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  Sebelumnya
                </p>

                <p className="mt-1 truncate text-sm font-bold text-[#101820]">
                  {previousProgram.nama}
                </p>
              </div>
            </Link>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 p-4 opacity-50">
              <p className="text-xs font-bold text-slate-400">
                Ini program pertama
              </p>
            </div>
          )}

          {nextProgram ? (
            <Link
              href={`/progja/${nextProgram.slug}`}
              className="group flex items-center justify-end gap-3 rounded-2xl border border-slate-200 p-4 text-right transition-all hover:border-[#971A17] hover:bg-[#971A17]/5"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  Selanjutnya
                </p>

                <p className="mt-1 truncate text-sm font-bold text-[#101820]">
                  {nextProgram.nama}
                </p>
              </div>

              <ArrowRight className="h-5 w-5 shrink-0 text-[#971A17] transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 p-4 text-right opacity-50">
              <p className="text-xs font-bold text-slate-400">
                Ini program terakhir
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
