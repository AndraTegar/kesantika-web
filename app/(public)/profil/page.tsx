import type { Metadata } from "next";
import Link from "next/link";
import {
  Target,
  Compass,
  Award,
  Users,
  BookOpen,
  Sparkles,
  ArrowUpRight,
  Check,
  MapPin,
  Calendar,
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
  tagline: "Satu wadah, sejuta kolaborasi untuk berdampak nyata.",
  subTagline:
    "Kami bergerak bersama mengembangkan potensi akademik, kepemimpinan, dan kontribusi sosial mahasiswa di lingkungan Universitas Negeri Semarang.",
  tahunBerdiri: "2018",
  lokasi: "Kampus UNNES Sekaran, Gunungpati, Semarang",
  sejarahSingkat: [
    "Berawal dari inisiatif mahasiswa yang ingin menciptakan ruang bertumbuh yang inklusif, Kesantika UNNES hadir sebagai ekosistem pengembangan diri dan keilmuan di Universitas Negeri Semarang.",
    "Layaknya sebuah gerakan kolaboratif, kami terus berinovasi menghadirkan program kerja yang relevan dengan kebutuhan zaman—mulai dari peningkatan kapasitas anggota hingga pengabdian masyarakat.",
  ],
  visi: "Menjadi organisasi mahasiswa yang unggul, inklusif, dan adaptif dalam mencetak generasi berintegritas tinggi serta berdampak nyata bagi kampus dan masyarakat.",
};

// Kartu warna-warni khas bagian "Skala Kami" di website Gojek
const SKALA_KAMI = [
  {
    angka: "2018",
    judul: "Tahun Berdiri",
    deskripsi: "Konsisten bertumbuh dan mencetak kader terbaik di lingkungan UNNES.",
    bgClass: "bg-[#971A17] text-white", // Hijau Gojek
    badgeClass: "bg-black/20 text-white",
    icon: Calendar,
  },
  {
    angka: "150+",
    judul: "Anggota & Alumni",
    deskripsi: "Jejaring mahasiswa lintas angkatan yang saling mendukung dan berkolaborasi.",
    bgClass: "bg-[#00AED6] text-white", // Biru Gojek
    badgeClass: "bg-black/20 text-white",
    icon: Users,
  },
  {
    angka: "25+",
    judul: "Program & Aksi",
    deskripsi: "Kegiatan pelatihan, seminar, riset, dan pengabdian masyarakat setiap periode.",
    bgClass: "bg-[#93328E] text-white", // Ungu Gojek
    badgeClass: "bg-black/20 text-white",
    icon: Sparkles,
  },
  {
    angka: "4 Pilar",
    judul: "Budaya Kerja",
    deskripsi: "Integritas, Kolaborasi, Inovasi, dan Edukasi dalam setiap langkah organisasi.",
    bgClass: "bg-[#FF8000] text-white", // Oranye Gojek
    badgeClass: "bg-black/20 text-white",
    icon: Award,
  },
];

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
    accent: "group-hover:bg-[#971A17] group-hover:text-white",
  },
  {
    title: "Kolaborasi",
    desc: "Mengutamakan kerja sama tim dan sinergi lintas bidang untuk tujuan bersama.",
    icon: Users,
    accent: "group-hover:bg-[#00AED6] group-hover:text-white",
  },
  {
    title: "Inovasi",
    desc: "Terbuka terhadap gagasan baru dan adaptif menghadapi perubahan zaman.",
    icon: Sparkles,
    accent: "group-hover:bg-[#93328E] group-hover:text-white",
  },
  {
    title: "Edukasi",
    desc: "Menjadikan setiap program kerja sebagai ruang belajar dan bertumbuh.",
    icon: BookOpen,
    accent: "group-hover:bg-[#FF8000] group-hover:text-white",
  },
];

const STRUKTUR_PENGURUS = [
  {
    nama: "Ahmad Fauzan",
    jabatan: "Ketua Umum",
    bidang: "Badan Pengurus Harian",
    inisial: "AF",
    warna: "bg-[#971A17]",
  },
  {
    nama: "Siti Rahmawati",
    jabatan: "Wakil Ketua",
    jabatanSingkat: "BPH",
    bidang: "Badan Pengurus Harian",
    inisial: "SR",
    warna: "bg-[#00AED6]",
  },
  {
    nama: "Nadia Putri",
    jabatan: "Sekretaris Umum",
    bidang: "Administrasi & Kesekretariatan",
    inisial: "NP",
    warna: "bg-[#93328E]",
  },
  {
    nama: "Bima Pratama",
    jabatan: "Bendahara Umum",
    bidang: "Keuangan & Kemitraan",
    inisial: "BP",
    warna: "bg-[#FF8000]",
  },
  {
    nama: "Dimas Aditya",
    jabatan: "Kepala Divisi PSDM",
    bidang: "Pengembangan Sumber Daya",
    inisial: "DA",
    warna: "bg-[#971A17]",
  },
  {
    nama: "Aulia Zahra",
    jabatan: "Kepala Divisi Humas",
    bidang: "Hubungan Masyarakat & Media",
    inisial: "AZ",
    warna: "bg-[#00AED6]",
  },
];

// ==========================================
// KOMPONEN UTAMA (GAYA VISUAL GOJEK)
// ==========================================

export default function ProfilPage() {
  return (
    <div className="bg-[#101820] text-[#101820] overflow-hidden">
      {/* 1. HERO SECTION (Hitam Pekat Khas Gojek + Aksen Hijau) */}
      <section className="relative pt-20 pb-32 lg:pt-28 lg:pb-40 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white">
        {/* Efek Cahaya Hijau di Latar Belakang */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#971A17]/25 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2 rounded-full mb-8">
            <span className="w-2.5 h-2.5 rounded-full bg-[#971A17] animate-pulse" />
            <span className="text-xs sm:text-sm font-bold tracking-wide uppercase text-white">
              Kenali {PROFIL_DATA.nama}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
            {PROFIL_DATA.tagline}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed mb-10">
            {PROFIL_DATA.subTagline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#skala-kami"
              className="bg-[#971A17] hover:bg-[#008f10] text-white font-bold px-8 py-4 rounded-full transition-all inline-flex items-center gap-2 shadow-lg shadow-[#971A17]/25"
            >
              Jelajahi Profil Kami
              <ArrowUpRight className="w-5 h-5" />
            </a>
            <div className="flex items-center gap-2 text-sm text-slate-300 px-4 py-2">
              <MapPin className="w-4 h-4 text-[#971A17]" />
              <span>{PROFIL_DATA.lokasi}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTAINER PUTIH MELENGKUNG (Ciri Khas Transisi Halaman Gojek) */}
      <div
        id="skala-kami"
        className="bg-white rounded-t-[2.5rem] sm:rounded-t-[4rem] pt-16 sm:pt-24 pb-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header Skala & Perjalanan */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17] bg-[#971A17]/10 px-4 py-1.5 rounded-full">
                Skala & Jejak Kami
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4">
                Bertumbuh bersama, <br className="hidden sm:block" />
                berdampak lebih luas.
              </h2>
            </div>
            <p className="text-slate-600 max-w-md text-base">
              Angka dan pencapaian yang menggambarkan semangat kolaborasi keluarga besar{" "}
              {PROFIL_DATA.nama}.
            </p>
          </div>

          {/* 4 Kartu Warna-Warni Khas Gojek */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKALA_KAMI.map((item) => (
              <div
                key={item.judul}
                className={`${item.bgClass} rounded-[2rem] p-8 flex flex-col justify-between min-h-[290px] hover:-translate-y-2 transition-transform duration-300 shadow-sm`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`${item.badgeClass} text-xs font-bold px-3.5 py-1.5 rounded-full backdrop-blur-sm`}
                  >
                    {item.judul}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="mt-10">
                  <p className="text-4xl sm:text-5xl font-black tracking-tight mb-3">
                    {item.angka}
                  </p>
                  <p className="text-sm leading-relaxed text-white/90 font-medium">
                    {item.deskripsi}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 3. CERITA / SEJARAH SINGKAT (Bento Box Kontras) */}
          <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-[#F4F6F8] rounded-[2.5rem] p-8 sm:p-12 flex flex-col justify-center">
              <span className="inline-block w-fit text-xs font-extrabold uppercase tracking-widest text-[#101820] bg-white px-4 py-1.5 rounded-full mb-4 shadow-xs">
                Cerita Awal Kami
              </span>
              <h3 className="text-2xl sm:text-4xl font-black tracking-tight mb-6">
                Dari gagasan mahasiswa menjadi gerakan bersama.
              </h3>
              <div className="space-y-4 text-slate-600 leading-relaxed text-base sm:text-lg">
                {PROFIL_DATA.sejarahSingkat.map((paragraf, idx) => (
                  <p key={idx}>{paragraf}</p>
                ))}
              </div>
            </div>

            {/* Kartu Samping Hitam Pekat */}
            <div className="lg:col-span-5 bg-[#101820] text-white rounded-[2.5rem] p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#971A17]/30 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#971A17] flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#971A17]">
                  Visi Utama Kami
                </span>
                <p className="text-xl sm:text-2xl font-bold leading-snug mt-3">
                  &ldquo;{PROFIL_DATA.visi}&rdquo;
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Komitmen Jangka Panjang</span>
                <span className="text-white font-bold">{PROFIL_DATA.nama}</span>
              </div>
            </div>
          </div>

          {/* 4. MISI ORGANISASI (Gaya Pill List Khas Gojek) */}
          <div className="mt-24 bg-[#101820] text-white rounded-[2.5rem] sm:rounded-[3.5rem] p-8 sm:p-14 lg:p-16">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17] bg-[#971A17]/15 px-4 py-1.5 rounded-full">
                Misi & Langkah Nyata
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4">
                Cara kami mewujudkan visi tersebut.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {MISI_LIST.map((misi, index) => (
                <div
                  key={index}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-[2rem] p-6 sm:p-8 flex items-start gap-5 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#971A17] text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#971A17] uppercase tracking-wider">
                      Misi 0{index + 1}
                    </span>
                    <p className="text-base sm:text-lg text-slate-100 font-medium leading-relaxed mt-1">
                      {misi}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. NILAI & BUDAYA ORGANISASI */}
          <div className="mt-24">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17] bg-[#971A17]/10 px-4 py-1.5 rounded-full">
                DNA Organisasi
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4">
                Nilai yang kami pegang.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {NILAI_UTAMA.map((item) => (
                <div
                  key={item.title}
                  className="group bg-[#F4F6F8] hover:bg-[#101820] hover:text-white rounded-[2rem] p-8 transition-all duration-300 flex flex-col justify-between"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-white text-[#101820] flex items-center justify-center mb-8 transition-colors shadow-xs ${item.accent}`}
                  >
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. STRUKTUR PENGURUS INTI */}
          <div className="mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#971A17] bg-[#971A17]/10 px-4 py-1.5 rounded-full">
                  Tim Penggerak
                </span>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4">
                  Pengurus Inti {PROFIL_DATA.nama}
                </h2>
              </div>
              <p className="text-slate-600 text-sm sm:text-base max-w-md">
                Orang-orang di balik layar yang memastikan setiap program berjalan berdampak.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {STRUKTUR_PENGURUS.map((pengurus) => (
                <div
                  key={pengurus.nama}
                  className="bg-[#F4F6F8] hover:bg-white border-2 border-transparent hover:border-[#101820] rounded-[2rem] p-6 flex items-center gap-5 transition-all duration-200"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl ${pengurus.warna} text-white font-black text-xl flex items-center justify-center shrink-0 shadow-sm`}
                  >
                    {pengurus.inisial}
                  </div>
                  <div>
                    <span className="inline-block text-xs font-extrabold text-[#101820] bg-white px-3 py-1 rounded-full mb-1.5 shadow-2xs">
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

          {/* 7. CTA BANNER BAWAH KHAS GOJEK */}
          <div className="mt-24 bg-[#971A17] text-white rounded-[2.5rem] sm:rounded-[3.5rem] p-8 sm:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Siap berkolaborasi bersama {PROFIL_DATA.nama}?
              </h2>
              <p className="text-white/90 text-base sm:text-lg font-medium">
                Hubungi tim kami untuk kemitraan kegiatan, informasi kepengurusan, atau program kerja terbaru.
              </p>
            </div>
            <Link
              href="/kontak"
              className="bg-[#101820] hover:bg-slate-900 text-white font-bold px-8 py-4 rounded-full inline-flex items-center gap-2 shrink-0 transition-transform hover:scale-105"
            >
              Hubungi Kami Sekarang
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}