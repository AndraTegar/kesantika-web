import Link from "next/link";
import { ArrowRight, BookOpen, Users, Trophy, Building2 } from "lucide-react";
import { SCHOOL_INFO, DUMMY_BERITA } from "@/lib/constants";

export default function HomePage() {
  const stats = [
    { label: "Siswa Aktif", value: "1.200+", icon: Users },
    { label: "Guru Tersertifikasi", value: "85+", icon: BookOpen },
    { label: "Ekstrakurikuler", value: "24", icon: Trophy },
    { label: "Akreditasi Nasional", value: "A (Unggul)", icon: Building2 },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-block bg-blue-700/60 border border-blue-400/30 text-blue-100 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
            Pendaftaran Siswa Baru (PPDB) Telah Dibuka
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-6">
            Selamat Datang di {SCHOOL_INFO.name}
          </h1>
          <p className="text-lg text-blue-100 mb-8">{SCHOOL_INFO.tagline}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/ppdb"
              className="bg-white text-blue-900 hover:bg-blue-50 font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Daftar PPDB Sekarang
            </Link>
            <Link
              href="/profil"
              className="border border-white/40 hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Kenali Sekolah Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Statistik Singkat */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 p-2">
              <div className="p-3 bg-blue-50 text-blue-700 rounded-xl">
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Berita & Pengumuman Terbaru */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Berita & Agenda Terbaru</h2>
            <p className="text-sm text-slate-500">Kabar kegiatan dan prestasi terbaru dari lingkungan sekolah</p>
          </div>
          <Link
            href="/berita"
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 flex items-center gap-1"
          >
            Lihat Semua <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DUMMY_BERITA.map((berita) => (
            <article
              key={berita.id}
              className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow"
            >
              <span className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md mb-3">
                {berita.category}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                <Link href={`/berita/${berita.slug}`} className="hover:text-blue-700">
                  {berita.title}
                </Link>
              </h3>
              <p className="text-sm text-slate-600 mb-4">{berita.excerpt}</p>
              <span className="text-xs text-slate-400">{berita.publishedAt}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}