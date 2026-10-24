import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Users,
  Trophy,
  Building2,
} from "lucide-react";
import { SCHOOL_INFO, DUMMY_BERITA } from "@/lib/constants";

export default function HomePage() {
  // Statistik dengan 4 warna khas kartu Gojek
  const stats = [
    {
      label: "Siswa Aktif",
      value: "1.200+",
      desc: "Generasi muda aktif yang siap berkarya dan berprestasi.",
      icon: Users,
      bg: "bg-[#00AA13]", // Hijau Gojek
    },
    {
      label: "Guru Tersertifikasi",
      value: "85+",
      desc: "Tenaga pendidik profesional, berpengalaman, dan berdedikasi.",
      icon: BookOpen,
      bg: "bg-[#00AED6]", // Biru Gojek
    },
    {
      label: "Ekstrakurikuler",
      value: "24",
      desc: "Wadah pengembangan minat, bakat, kepemimpinan, dan kreativitas.",
      icon: Trophy,
      bg: "bg-[#93328E]", // Ungu Gojek
    },
    {
      label: "Akreditasi Nasional",
      value: "A (Unggul)",
      desc: "Standar mutu pendidikan terbaik yang diakui secara nasional.",
      icon: Building2,
      bg: "bg-[#FF8000]", // Oranye Gojek
    },
  ];

  return (
    <div className="bg-white text-[#101820]">
      {/* 1. HERO SECTION DENGAN BACKGROUND GAMBAR */}
      <section className="relative bg-[#101820] text-white py-28 lg:py-40 overflow-hidden">
        {/* Gambar Background */}
        <Image
          src="/images/utama-background.jpg" // Pastikan nama file sesuai dengan yang ada di public/images/
          alt="Background Sekolah"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlay Gradasi Gelap Khas Gojek (Agar Teks Tetap Terbaca Jelas) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/80 to-[#101820]/40" />

        {/* Konten Teks Hero (Diberi relative z-10 agar berada di atas gambar) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
              Selamat Datang di{" "}
              <span className="text-[#00AA13]">{SCHOOL_INFO.name}</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed mb-10">
              {SCHOOL_INFO.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/ppdb"
                className="bg-[#00AA13] hover:bg-[#008f10] text-white font-bold px-8 py-4 rounded-full transition-colors inline-flex items-center gap-2 shadow-lg"
              >
                Daftar PPDB Sekarang
                <ArrowUpRight className="w-5 h-5" />
              </Link>
              <Link
                href="/profil"
                className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-full transition-colors"
              >
                Kenali Sekolah Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATISTIK SEKOLAH (4 Kartu Warna Khas Gojek) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00AA13]">
              Skala & Kualitas Kami
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
              Bertumbuh bersama dalam prestasi.
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-sm sm:text-base">
            Komitmen kami dalam menghadirkan ekosistem belajar yang unggul dan
            mendukung potensi setiap siswa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`${stat.bg} text-white rounded-3xl p-8 flex flex-col justify-between min-h-[260px] hover:-translate-y-1.5 transition-transform duration-300`}
            >
              <div className="flex items-center justify-between">
                <span className="bg-black/20 text-xs font-bold px-3.5 py-1.5 rounded-full">
                  {stat.label}
                </span>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-10">
                <p className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-white/90 font-medium leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BERITA & AGENDA TERBARU */}
      <section className="bg-[#F4F6F8] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#00AA13]">
                Kabar Terkini
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
                Berita & Agenda Terbaru
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Kabar kegiatan dan prestasi terbaru dari lingkungan sekolah
              </p>
            </div>

            <Link
              href="/berita"
              className="bg-[#101820] hover:bg-slate-800 text-white text-sm font-bold px-6 py-3.5 rounded-full inline-flex items-center gap-2 w-fit transition-colors"
            >
              Lihat Semua Berita
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DUMMY_BERITA.map((berita) => (
              <article
                key={berita.id}
                className="group bg-white rounded-3xl p-8 flex flex-col justify-between border border-slate-200/80 hover:border-[#101820] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="inline-block text-xs font-extrabold text-[#00AA13] bg-[#00AA13]/10 px-3.5 py-1.5 rounded-full">
                      {berita.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {berita.publishedAt}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#101820] mb-3 group-hover:text-[#00AA13] transition-colors">
                    <Link href={`/berita/${berita.slug}`}>{berita.title}</Link>
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                    {berita.excerpt}
                  </p>
                </div>

                <Link
                  href={`/berita/${berita.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#101820] group-hover:text-[#00AA13] transition-colors"
                >
                  Baca Selengkapnya
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA BANNER BAWAH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-[#00AA13] text-white rounded-3xl p-8 sm:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Siap menjadi bagian dari {SCHOOL_INFO.shortName}?
            </h2>
            <p className="text-white/90 text-base sm:text-lg font-medium">
              Dapatkan informasi lengkap mengenai jalur pendaftaran, jadwal
              seleksi, dan persyaratan PPDB tahun ini.
            </p>
          </div>
          <Link
            href="/ppdb"
            className="bg-[#101820] hover:bg-slate-900 text-white font-bold px-8 py-4 rounded-full inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            Info PPDB Lengkap
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}