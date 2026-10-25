import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ClipboardList,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Program Kerja",
  description:
    "Jelajahi program kerja Kesantika, dokumentasi kegiatan, dan kontribusi organisasi.",
};

const PROGRAM_KERJA = [
  {
    nomor: "01",
    nama: "Progja 1",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#971A17]",
    slug: "progja-1",
  },
  {
    nomor: "02",
    nama: "Progja 2",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#00AED6]",
    slug: "progja-2",
  },
  {
    nomor: "03",
    nama: "Progja 3",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#93328E]",
    slug: "progja-3",
  },
  {
    nomor: "04",
    nama: "Progja 4",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#FF8000]",
    slug: "progja-4",
  },
  {
    nomor: "05",
    nama: "Progja 5",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#971A17]",
    slug: "progja-5",
  },
  {
    nomor: "06",
    nama: "Progja 6",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#00AED6]",
    slug: "progja-6",
  },
  {
    nomor: "07",
    nama: "Progja 7",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#93328E]",
    slug: "progja-7",
  },
  {
    nomor: "08",
    nama: "Progja 8",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#FF8000]",
    slug: "progja-8",
  },
  {
    nomor: "09",
    nama: "Progja 9",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#971A17]",
    slug: "progja-9",
  },
  {
    nomor: "10",
    nama: "Progja 10",
    kategori: "Program Kerja",
    bidang: "Bidang Penyelenggara",
    deskripsi:
      "Keterangan mengenai tujuan, rangkaian kegiatan, dan manfaat program kerja akan ditampilkan di sini.",
    tanggal: "Segera diperbarui",
    warna: "bg-[#00AED6]",
    slug: "progja-10",
  },
];

export default function ProgramKerjaPage() {
  return (
    <main className="overflow-hidden bg-white text-[#101820]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101820] px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32">
        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-[#971A17]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#00AED6]/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-[#BB9E5F]" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Karya & Kolaborasi
            </span>
          </div>

          <h1 className="mb-6 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Satu gerakan,{" "}
            <span className="text-[#BB9E5F]">banyak dampak.</span>
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Kenali berbagai program kerja Kesantika sebagai ruang untuk
            berkolaborasi, bertumbuh, dan menghadirkan kontribusi nyata.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#daftar-progja"
              className="inline-flex items-center gap-2 rounded-full bg-[#971A17] px-8 py-4 font-bold text-white transition-colors hover:bg-[#7d1512]"
            >
              Jelajahi Program
              <ArrowRight className="h-5 w-5" />
            </Link>

            <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3">
              <ClipboardList className="h-5 w-5 text-[#BB9E5F]" />
              <span className="text-sm font-semibold">
                10 Program Kerja
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DAFTAR PROGRAM KERJA */}
      <section
        id="daftar-progja"
        className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="rounded-full bg-[#971A17]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
                Daftar Kegiatan
              </span>

              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                Program Kerja Kesantika
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Sepuluh ruang kolaborasi yang akan dilengkapi dengan informasi,
              keterangan, dan dokumentasi kegiatan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAM_KERJA.map((program) => (
              <article
                key={program.slug}
                className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#101820] hover:shadow-xl"
              >
                {/* AREA DOKUMENTASI */}
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#F4F6F8]">
                  <div
                    className={`absolute left-0 top-0 h-1.5 w-full ${program.warna}`}
                  />

                  <div className="flex flex-col items-center gap-3 text-slate-400 transition-transform duration-300 group-hover:scale-105">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                      <ImageIcon className="h-8 w-8" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Dokumentasi Kegiatan
                    </span>
                    <span className="text-xs">Foto segera ditambahkan</span>
                  </div>

                  <span
                    className={`absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full ${program.warna} text-sm font-black text-white shadow-lg`}
                  >
                    {program.nomor}
                  </span>
                </div>

                {/* INFORMASI PROGRAM */}
                <div className="p-7 sm:p-8">
                  <span className="inline-block rounded-full bg-[#971A17]/10 px-3 py-1.5 text-xs font-extrabold text-[#971A17]">
                    {program.kategori}
                  </span>

                  <h3 className="mt-4 text-2xl font-black tracking-tight">
                    {program.nama}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {program.deskripsi}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                    <div className="flex items-start gap-2.5 text-sm text-slate-500">
                      <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-[#971A17]" />
                      <span>{program.bidang}</span>
                    </div>

                    <div className="flex items-start gap-2.5 text-sm text-slate-500">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#971A17]" />
                      <span>{program.tanggal}</span>
                    </div>
                  </div>

                  <Link
                    href={`/program-kerja/${program.slug}`}
                    className="mt-7 inline-flex items-center gap-2 font-extrabold text-[#971A17] transition-colors hover:text-[#101820]"
                  >
                    Lihat Detail
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2.5rem] bg-[#971A17] p-8 text-white sm:p-12 lg:flex-row lg:p-14">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-white/75">
              Tumbuh Bersama
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Setiap program punya cerita.
            </h2>

            <p className="mt-4 leading-relaxed text-white/90">
              Nantikan dokumentasi dan informasi lengkap dari berbagai
              kegiatan Kesantika.
            </p>
          </div>

          <Link
            href="/kontak"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#101820] px-8 py-4 font-bold text-white transition-colors hover:bg-slate-800"
          >
            Hubungi Kami
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}