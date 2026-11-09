
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProgramNavigation from "@/components/layout/progja/ProgramNavigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ClipboardList,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

import { PROGRAM_KERJA } from "@/lib/progja";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// Mencari program berdasarkan slug
function getProgram(slug: string) {
  return PROGRAM_KERJA.find(
    (program) => program.slug === slug
  );
}

// Metadata halaman detail
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);

  if (!program) {
    return {
      title: "Program Tidak Ditemukan",
    };
  }

  return {
    title: `${program.nama} | Kesantika`,
    description: program.deskripsi,
  };
}

// Halaman detail program kerja
export default async function DetailProgramPage({
  params,
}: Props) {
  const { slug } = await params;
  const program = getProgram(slug);

  // Jika program tidak ditemukan
  if (!program) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#101820]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101820] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">

        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-[#971A17]/30 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">

          <Link
            href="/progja"
            className="mb-12 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Program Kerja
          </Link>

          <div className="mb-6 flex flex-wrap items-center gap-3">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="h-4 w-4 text-[#BB9E5F]" />
              {program.kategori}
            </span>

            <span className="text-sm font-semibold text-slate-400">
              Program {program.nomor}
            </span>

          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            {program.nama}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {program.deskripsi}
          </p>

        </div>
      </section>

      {/* DETAIL PROGRAM */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-3">

          {/* DOKUMENTASI */}
          <div className="lg:col-span-2">

            <div className="mb-5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
                Dokumentasi Kegiatan
              </span>

              <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                Momen Program Kerja
              </h2>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-[#F4F6F8]">

              {program.foto ? (
                <Image
                  src={program.foto}
                  alt={`Dokumentasi ${program.nama}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-400">
                  <ImageIcon className="h-12 w-12" />
                  <span className="text-sm font-bold">
                    Dokumentasi belum tersedia
                  </span>
                </div>
              )}

            </div>

            {/* TENTANG PROGRAM */}
            <div className="mt-10">

              <h2 className="text-2xl font-black">
                Tentang Program
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {program.deskripsi}
              </p>

            </div>

          </div>

          {/* INFORMASI PROGRAM */}
          <aside className="h-fit rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-8">

            <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
              Informasi Program
            </span>

            <h2 className="mb-8 mt-3 text-2xl font-black">
              Detail Kegiatan
            </h2>

            <div className="space-y-7">

              {/* BIDANG */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#971A17]/10 p-3">
                  <ClipboardList className="h-5 w-5 text-[#971A17]" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Bidang Penanggung Jawab
                  </p>

                  <p className="mt-1 font-bold">
                    {program.bidang}
                  </p>
                </div>
              </div>

              {/* TANGGAL */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#971A17]/10 p-3">
                  <CalendarDays className="h-5 w-5 text-[#971A17]" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Waktu Pelaksanaan
                  </p>

                  <p className="mt-1 font-bold">
                    {program.tanggal}
                  </p>
                </div>
              </div>

              {/* NOMOR */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#971A17]/10 p-3">
                  <Sparkles className="h-5 w-5 text-[#971A17]" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Nomor Program
                  </p>

                  <p className="mt-1 font-bold">
                    {program.nomor}
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-9 border-t border-slate-100 pt-7">

              <Link
                href="/kontak"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#971A17] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#7d1512]"
              >
                Hubungi Kami
                <ArrowUpRight className="h-4 w-4" />
              </Link>

            </div>

          </aside>

        </div>
      </section>
      {/* NAVIGASI ANTAR PROGRAM */}
      <ProgramNavigation currentSlug={slug} />
      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-[2rem] bg-[#F4F6F8] p-8 sm:p-12 md:flex-row">

          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
              Kesantika
            </span>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              Temukan program lainnya.
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Jelajahi berbagai kegiatan dan kontribusi Kesantika.
            </p>
          </div>

          <Link
            href="/progja"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#101820] px-7 py-4 font-bold text-white transition-colors hover:bg-slate-800"
          >
            Semua Program
            <ArrowUpRight className="h-5 w-5" />
          </Link>

        </div>
      </section>

    </main>
  );
}
