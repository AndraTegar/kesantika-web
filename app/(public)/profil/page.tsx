import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getSiteData } from "@/lib/site-data";
import {
  Target,
  Award,
  Users,
  BookOpen,
  Sparkles,
  ArrowUpRight,
  Check,
  MapPin,
  Calendar,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Profil",
  description:
    "Mengenal lebih dekat sejarah, visi, misi, dan struktur organisasi Kesantika UNNES.",
};

// ==========================================
// DATA PROFIL (Mudah diubah sesuai kebutuhan)
// ==========================================

const PROFIL_DATA = {
  nama: "Kesantika UNNES",
  tahunBerdiri: "2018",
  institusi: "Universitas Negeri Semarang",
  lokasi: "Kampus UNNES Sekaran, Gunungpati, Semarang",
  paragrafUtama:
    "Kesantika UNNES merupakan organisasi mahasiswa di lingkungan Universitas Negeri Semarang yang hadir sebagai wadah pengembangan potensi akademik, kepemimpinan, serta kepekaan sosial secara berkelanjutan.",
  paragrafLanjutan: [
    "Berawal dari inisiatif mahasiswa yang ingin menciptakan ruang bertumbuh yang inklusif dan terarah, Kesantika UNNES terus berkembang menjadi ekosistem pembelajaran di luar kelas yang mendorong anggotanya untuk berpikir kritis, berkolaborasi, dan berkarya.",
    "Melalui berbagai program kerja yang terstruktur—mulai dari peningkatan kapasitas keilmuan anggota, diskusi strategis, hingga pengabdian kepada masyarakat—kami berkomitmen mencetak generasi mahasiswa yang berintegritas tinggi dan siap memberikan kontribusi nyata.",
  ],
  visi: "Menjadi organisasi mahasiswa yang unggul, inklusif, dan adaptif dalam mencetak generasi berintegritas tinggi serta berdampak nyata bagi kampus dan masyarakat.",
};

const MISI_LIST = [
  "Menyelenggarakan kegiatan pengembangan diri dan keilmuan yang berkelanjutan bagi seluruh anggota.",
  "Membangun budaya organisasi yang kekeluargaan, profesional, dan kolaboratif.",
  "Memperluas jejaring kemitraan strategis baik di dalam maupun di luar lingkungan kampus UNNES.",
  "Mengadakan program pengabdian yang memberikan kontribusi nyata bagi masyarakat sekitar.",
];

const NILAI_UTAMA = [
  {
    title: "Integritas",
    desc: "Menjunjung tinggi kejujuran, tanggung jawab, dan etika dalam setiap langkah.",
    icon: Award,
  },
  {
    title: "Kolaborasi",
    desc: "Mengutamakan kerja sama tim dan sinergi lintas bidang untuk tujuan bersama.",
    icon: Users,
  },
  {
    title: "Inovasi",
    desc: "Terbuka terhadap gagasan baru dan adaptif menghadapi perubahan zaman.",
    icon: Sparkles,
  },
  {
    title: "Edukasi",
    desc: "Menjadikan setiap program kerja sebagai ruang belajar dan bertumbuh.",
    icon: BookOpen,
  },
];

const STRUKTUR_PENGURUS = [
  {
    nama: "Ahmad Fauzan",
    jabatan: "Ketua Umum",
    bidang: "Badan Pengurus Harian",
    inisial: "AF",
  },
  {
    nama: "Siti Rahmawati",
    jabatan: "Wakil Ketua",
    bidang: "Badan Pengurus Harian",
    inisial: "SR",
  },
  {
    nama: "Nadia Putri",
    jabatan: "Sekretaris Umum",
    bidang: "Administrasi & Kesekretariatan",
    inisial: "NP",
  },
  {
    nama: "Bima Pratama",
    jabatan: "Bendahara Umum",
    bidang: "Keuangan & Kemitraan",
    inisial: "BP",
  },
  {
    nama: "Dimas Aditya",
    jabatan: "Kepala Divisi PSDM",
    bidang: "Pengembangan Sumber Daya",
    inisial: "DA",
  },
  {
    nama: "Aulia Zahra",
    jabatan: "Kepala Divisi Humas",
    bidang: "Hubungan Masyarakat & Media",
    inisial: "AZ",
  },
];

// ==========================================
// KOMPONEN UTAMA
// ==========================================
export default function ProfilPage() 
  // Pada app/(public)/profil/page.tsx
export default async function ProfilPage() {
  const siteData = await getSiteData();
  const SCHOOL_INFO = siteData.schoolInfo;

  return (
    <div className="bg-white text-[#101820]">
      {/* 1. HERO SECTION DENGAN BACKGROUND GAMBAR */}
      <section className="relative bg-[#101820] text-white py-28 lg:py-40 overflow-hidden">
        <Image
          src="/images/utama-background.jpeg"
          alt="Background Kesantika"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/80 to-[#101820]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
              Tentang{" "}
              <span className="text-[#BB9E5F]">{SCHOOL_INFO.shortName}</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed">
              {SCHOOL_INFO.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* 2. KONTEN UTAMA */}
      <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* SEKSI PARAGRAF PROFIL & LATAR BELAKANG (Profesional & Editorial) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-slate-200">
            {/* Kolom Kiri: Judul & Paragraf Narasi */}
            <div className="lg:col-span-8">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#101820] mb-8">
                Latar Belakang & Perjalanan {PROFIL_DATA.nama}
              </h2>

              {/* Paragraf Pembuka (Ukuran sedikit lebih tegas) */}
              <p className="text-lg sm:text-xl text-[#101820] font-medium leading-relaxed mb-6">
                {PROFIL_DATA.paragrafUtama}
              </p>

              {/* Paragraf Penjelas */}
              <div className="space-y-5 text-slate-600 leading-relaxed text-base sm:text-lg">
                {PROFIL_DATA.paragrafLanjutan.map((paragraf, idx) => (
                  <p key={idx}>{paragraf}</p>
                ))}
              </div>
            </div>

            {/* Kolom Kanan: Kartu Identitas Singkat */}
            <div className="lg:col-span-4 bg-[#F4F6F8] rounded-3xl p-8 border border-slate-200/80 space-y-6">
              <h3 className="text-lg font-black text-[#101820] border-b border-slate-200 pb-4">
                Identitas Organisasi
              </h3>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white text-[#971A17] flex items-center justify-center shrink-0 shadow-2xs">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Naungan Institusi
                  </p>
                  <p className="text-sm font-bold text-[#101820] mt-0.5">
                    {PROFIL_DATA.institusi}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white text-[#971A17] flex items-center justify-center shrink-0 shadow-2xs">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Tahun Berdiri
                  </p>
                  <p className="text-sm font-bold text-[#101820] mt-0.5">
                    Sejak {PROFIL_DATA.tahunBerdiri}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white text-[#971A17] flex items-center justify-center shrink-0 shadow-2xs">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Lokasi Sekretariat
                  </p>
                  <p className="text-sm font-bold text-[#101820] mt-0.5 leading-snug">
                    {PROFIL_DATA.lokasi}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. VISI & MISI ORGANISASI */}
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Kartu Visi */}
            <div className="lg:col-span-5 bg-[#101820] text-white rounded-3xl p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#971A17]/30 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#971A17] flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#BB9E5F]">
                  Visi Utama Kami
                </span>
                <p className="text-xl sm:text-2xl font-bold leading-relaxed mt-3">
                  &ldquo;{PROFIL_DATA.visi}&rdquo;
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Arah & Komitmen</span>
                <span className="text-[#BB9E5F] font-bold">{PROFIL_DATA.nama}</span>
              </div>
            </div>

            {/* Daftar Misi */}
            <div className="lg:col-span-7 bg-[#F4F6F8] rounded-3xl p-8 sm:p-12 flex flex-col justify-center">
              <span className="inline-block w-fit text-xs font-extrabold uppercase tracking-widest text-[#971A17] bg-[#971A17]/10 px-4 py-1.5 rounded-full mb-3">
                Misi & Langkah Nyata
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">
                Cara kami mewujudkan visi tersebut.
              </h3>

              <div className="space-y-4">
                {MISI_LIST.map((misi, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-5 border border-slate-200/80 flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#971A17] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                    <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                      {misi}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5. STRUKTUR PENGURUS INTI */}
          <div className="mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17] bg-[#971A17]/10 px-4 py-1.5 rounded-full">
                  Tim Penggerak
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-4">
                  Pengurus Inti {PROFIL_DATA.nama}
                </h2>
              </div>
              <p className="text-slate-600 text-sm sm:text-base max-w-md">
                Jajaran pengurus yang memastikan setiap program kerja berjalan selaras dan berdampak.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {STRUKTUR_PENGURUS.map((pengurus) => (
                <div
                  key={pengurus.nama}
                  className="bg-[#F4F6F8] hover:bg-white border border-slate-200/80 hover:border-[#101820] rounded-3xl p-6 flex items-center gap-5 transition-all duration-200"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#101820] text-[#BB9E5F] font-black text-xl flex items-center justify-center shrink-0">
                    {pengurus.inisial}
                  </div>
                  <div>
                    <span className="inline-block text-xs font-extrabold text-[#971A17] bg-[#971A17]/10 px-3 py-1 rounded-full mb-1.5">
                      {pengurus.jabatan}
                    </span>
                    <h3 className="text-lg font-black text-[#101820]">
                      {pengurus.nama}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      {pengurus.bidang}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}