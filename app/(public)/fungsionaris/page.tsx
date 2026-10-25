import type { Metadata } from "next";
import {
  ArrowUpRight,
  Users,
  Crown,
  BriefcaseBusiness,
  Megaphone,
  Wallet,
  ClipboardList,
  Code,
  HeartHandshake,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Fungsionaris",
  description:
    "Kenali fungsionaris dan pengurus Kesantika yang bergerak bersama untuk berkolaborasi dan berdampak nyata.",
};

const PENGURUS_INTI = [
  {
    nama: "Nama Ketua",
    jabatan: "Ketua Umum",
    bidang: "Badan Pengurus Harian",
    inisial: "K",
    warna: "bg-[#971A17]",
  },
  {
    nama: "Nama Wakil",
    jabatan: "Wakil Ketua",
    bidang: "Badan Pengurus Harian",
    inisial: "W",
    warna: "bg-[#00AED6]",
  },
  {
    nama: "Nama Sekretaris",
    jabatan: "Sekretaris Umum",
    bidang: "Administrasi & Kesekretariatan",
    inisial: "S",
    warna: "bg-[#93328E]",
  },
  {
    nama: "Nama Bendahara",
    jabatan: "Bendahara Umum",
    bidang: "Keuangan",
    inisial: "B",
    warna: "bg-[#FF8000]",
  },
];

const BIDANG = [
  {
    nama: "PSDM",
    deskripsi:
      "Mengembangkan kapasitas, kompetensi, dan kualitas sumber daya anggota.",
    icon: Users,
    warna: "bg-[#971A17]",
  },
  {
    nama: "Komunikasi & Informasi",
    deskripsi:
      "Mengelola komunikasi, publikasi, dokumentasi, dan penyebaran informasi.",
    icon: Megaphone,
    warna: "bg-[#00AED6]",
  },
  {
    nama: "Keuangan",
    deskripsi:
      "Mendukung pengelolaan keuangan yang tertib, transparan, dan bertanggung jawab.",
    icon: Wallet,
    warna: "bg-[#93328E]",
  },
  {
    nama: "Program Kerja",
    deskripsi:
      "Merancang dan menjalankan kegiatan organisasi sesuai tujuan bersama.",
    icon: ClipboardList,
    warna: "bg-[#FF8000]",
  },
  {
    nama: "Teknologi & Kreativitas",
    deskripsi:
      "Mendorong inovasi, pengembangan ide, dan pemanfaatan teknologi.",
    icon: Code,
    warna: "bg-[#971A17]",
  },
  {
    nama: "Kemitraan",
    deskripsi:
      "Membangun relasi dan kolaborasi dengan pihak internal maupun eksternal.",
    icon: HeartHandshake,
    warna: "bg-[#00AED6]",
  },
];

export default function FungsionarisPage() {
  return (
    <main className="overflow-hidden bg-white text-[#101820]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101820] px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#971A17]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#00AED6]/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md">
            <Users className="h-4 w-4 text-[#BB9E5F]" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Kenali Tim Kami
            </span>
          </div>

          <h1 className="mb-6 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Di balik gerakan, ada{" "}
            <span className="text-[#BB9E5F]">orang-orang hebat.</span>
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Berkenalan dengan para fungsionaris yang berkolaborasi,
            menggerakkan program, dan membangun Kesantika bersama.
          </p>

          <a
            href="#pengurus-inti"
            className="inline-flex items-center gap-2 rounded-full bg-[#971A17] px-8 py-4 font-bold text-white shadow-lg transition-colors hover:bg-[#7d1512]"
          >
            Kenali Fungsionaris
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* PENGURUS INTI */}
      <section
        id="pengurus-inti"
        className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="rounded-full bg-[#971A17]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
                Penggerak Organisasi
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                Pengurus Inti
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Tim yang mengoordinasikan arah organisasi, menjaga kolaborasi,
              dan memastikan program kerja berjalan dengan baik.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PENGURUS_INTI.map((orang) => (
              <article
                key={orang.jabatan}
                className="group rounded-[2rem] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#971A17] hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-20 w-20 items-center justify-center rounded-3xl ${orang.warna} text-3xl font-black text-white shadow-lg transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105`}
                >
                  {orang.inisial}
                </div>

                <span className="mb-3 inline-block rounded-full bg-[#101820]/5 px-3 py-1 text-xs font-bold text-[#971A17]">
                  {orang.jabatan}
                </span>

                <h3 className="text-xl font-black">{orang.nama}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {orang.bidang}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BIDANG ORGANISASI */}
      <section className="bg-[#F4F6F8] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <span className="rounded-full bg-[#971A17]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
              Bergerak Bersama
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Setiap bidang punya peran.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Setiap bagian saling melengkapi untuk mewujudkan program dan
              tujuan organisasi.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BIDANG.map((bidang) => {
              const Icon = bidang.icon;

              return (
                <article
                  key={bidang.nama}
                  className="group rounded-[2rem] border border-slate-200/80 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#101820] hover:shadow-lg"
                >
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${bidang.warna} text-white transition-transform group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mb-3 text-xl font-black">
                    {bidang.nama}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {bidang.deskripsi}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2.5rem] bg-[#971A17] p-8 text-white sm:p-12 lg:flex-row lg:p-14">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-white/80">
              <Crown className="h-5 w-5" />
              <span className="text-xs font-extrabold uppercase tracking-widest">
                Satu Keluarga
              </span>
            </div>

            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Bersama, kita ciptakan dampak yang lebih besar.
            </h2>
            <p className="mt-4 leading-relaxed text-white/85">
              Punya pertanyaan atau ingin mengenal Kesantika lebih dekat?
              Mari mulai kolaborasi bersama.
            </p>
          </div>

          <a
            href="/kontak"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#101820] px-8 py-4 font-bold text-white transition-colors hover:bg-slate-800"
          >
            Hubungi Kami
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </main>
  );
}