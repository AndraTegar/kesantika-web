import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getSiteData } from "@/lib/site-data";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  ArrowUpRight,
  MessageSquare,
  HelpCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi pengurus Kesantika UNNES untuk informasi pendaftaran, kemitraan, media partner, dan kolaborasi kegiatan.",
};

// Komponen SVG Ikon Instagram
function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// ==========================================
// DATA KONTAK (Ubah sesuai data asli organisasi)
// ==========================================

const KONTAK_DATA = {
  whatsappNumber: "6281234567890", // Gunakan awalan 62 tanpa tanda + atau spasi
  whatsappDisplay: "+62 812-3456-7890 (Humas)",
  email: "kesantika@mail.unnes.ac.id",
  instagramUsername: "@kesantika_unnes",
  instagramUrl: "https://www.instagram.com/kesantika_unnes/",
  alamatLengkap:
    "Kampus Sekaran, Universitas Negeri Semarang (UNNES), Kec. Gunungpati, Kota Semarang, Jawa Tengah 50229",
  jamOperasional: "Senin – Jumat, 08.00 – 16.00 WIB",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.636647338275!2d110.3901570758775!3d-7.051913669104894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708b3a1e3a1529%3A0x4027a76e352e4a0!2sUniversitas%20Negeri%20Semarang%20(UNNES)!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid",
};

const FAQ_LIST = [
  {
    tanya: "Bagaimana cara mengajukan kerja sama atau Media Partner?",
    jawab:
      "Anda dapat menghubungi nomor WhatsApp Humas kami atau mengisi formulir di halaman ini dengan memilih kategori 'Kemitraan & Media Partner' untuk mendapatkan syarat dan ketentuan (SOP) publikasi.",
  },
  {
    tanya: "Kapan pendaftaran anggota baru (Open Recruitment) dibuka?",
    jawab:
      "Pendaftaran anggota baru umumnya dibuka setiap awal tahun ajaran baru. Informasi jadwal dan persyaratan lengkap akan diumumkan melalui akun Instagram resmi @kesantika_unnes.",
  },
  {
    tanya: "Apakah organisasi luar dapat melakukan kunjungan (Studi Banding)?",
    jawab:
      "Sangat terbuka. Silakan kirimkan surat permohonan kunjungan resmi melalui email kami minimal 2 minggu sebelum tanggal rencana kegiatan.",
  },
];

// Server Action untuk mengarahkan isi formulir langsung ke WhatsApp Admin
async function kirimPesanKeWhatsApp(formData: FormData) {
  "use server";

  const nama = (formData.get("nama") as string) || "";
  const instansi = (formData.get("instansi") as string) || "";
  const keperluan = (formData.get("keperluan") as string) || "";
  const pesan = (formData.get("pesan") as string) || "";

  const teksWhatsApp = `Halo Admin ${SCHOOL_INFO.shortName}, perkenalkan:\n\n*Nama:* ${nama}\n*Instansi/Email:* ${instansi}\n*Keperluan:* ${keperluan}\n\n*Pesan:*\n${pesan}`;

  const url = `https://wa.me/${KONTAK_DATA.whatsappNumber}?text=${encodeURIComponent(
    teksWhatsApp
  )}`;

  redirect(url);
}

// ==========================================
// KOMPONEN UTAMA HALAMAN KONTAK
// ==========================================

export default async function KontakPage() {
  const siteData = await getSiteData();
  const SCHOOL_INFO = siteData.schoolInfo;

  return (
    <div className="bg-white text-[#101820]">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#101820] text-white py-28 lg:py-36 overflow-hidden">
        <Image
          src="/images/utama-background.jpg"
          alt="Background Kontak Kesantika"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/80 to-[#101820]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#BB9E5F] bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full mb-5">
               Layanan Informasi & Humas
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
              Hubungi <span className="text-[#BB9E5F]">Kami</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">
              Punya pertanyaan seputar pendaftaran, undangan kegiatan, atau
              tawaran kolaborasi? Tim Humas {SCHOOL_INFO.shortName} siap
              membantu Anda.
            </p>
          </div>
        </div>
      </section>

      {/* 2. KARTU SALURAN KONTAK CEPAT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Kartu WhatsApp */}
          <a
            href={`https://wa.me/${KONTAK_DATA.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#F4F6F8] hover:bg-[#101820] hover:text-white rounded-3xl p-7 transition-all duration-300 flex flex-col justify-between border border-slate-200/80"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#971A17] group-hover:bg-[#971A17] group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                <Phone className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#BB9E5F] transition-colors" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#971A17] group-hover:text-[#BB9E5F] mb-1">
                Narahubung WhatsApp
              </p>
              <h3 className="text-base font-black mb-1">
                {KONTAK_DATA.whatsappDisplay}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-300">
                Respon cepat pada jam operasional
              </p>
            </div>
          </a>

          {/* Kartu Email */}
          <a
            href={`mailto:${KONTAK_DATA.email}`}
            className="group bg-[#F4F6F8] hover:bg-[#101820] hover:text-white rounded-3xl p-7 transition-all duration-300 flex flex-col justify-between border border-slate-200/80"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#971A17] group-hover:bg-[#971A17] group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                <Mail className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#BB9E5F] transition-colors" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#971A17] group-hover:text-[#BB9E5F] mb-1">
                Surat Elektronik
              </p>
              <h3 className="text-base font-black mb-1 break-all">
                {KONTAK_DATA.email}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-300">
                Untuk surat resmi & proposal
              </p>
            </div>
          </a>

          {/* Kartu Instagram */}
          <a
            href={KONTAK_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#F4F6F8] hover:bg-[#101820] hover:text-white rounded-3xl p-7 transition-all duration-300 flex flex-col justify-between border border-slate-200/80"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#971A17] group-hover:bg-[#971A17] group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#BB9E5F] transition-colors" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#971A17] group-hover:text-[#BB9E5F] mb-1">
                Instagram Resmi
              </p>
              <h3 className="text-base font-black mb-1">
                {KONTAK_DATA.instagramUsername}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-300">
                DM & update kegiatan terbaru
              </p>
            </div>
          </a>

          {/* Kartu Jam Operasional */}
          <div className="bg-[#F4F6F8] rounded-3xl p-7 flex flex-col justify-between border border-slate-200/80">
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#971A17] flex items-center justify-center shadow-2xs">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#971A17] mb-1">
                Jam Pelayanan
              </p>
              <h3 className="text-base font-black mb-1">
                {KONTAK_DATA.jamOperasional}
              </h3>
              <p className="text-xs text-slate-500">
                Kesekretariatan & Humas
              </p>
            </div>
          </div>
        </div>

        {/* 3. FORMULIR PESAN & PETA LOKASI */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Kolom Kiri: Formulir Kirim Pesan */}
          <div className="lg:col-span-7 bg-[#F4F6F8] rounded-3xl p-8 sm:p-12 border border-slate-200/80">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#971A17] bg-[#971A17]/10 px-3.5 py-1.5 rounded-full mb-4">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Formulir Pesan Langsung</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-3">
              Kirimkan Pesan Anda
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mb-8">
              Isi formulir di bawah ini. Pesan Anda akan diformat secara
              otomatis dan diteruskan langsung ke WhatsApp Humas kami.
            </p>

            <form action={kirimPesanKeWhatsApp} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="nama"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[#101820] mb-2"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="nama"
                    name="nama"
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    className="w-full bg-white border border-slate-200 focus:border-[#971A17] rounded-2xl px-4 py-3.5 text-sm font-medium outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="instansi"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[#101820] mb-2"
                  >
                    Asal Instansi / Email *
                  </label>
                  <input
                    id="instansi"
                    name="instansi"
                    type="text"
                    required
                    placeholder="Contoh: BEM Fakultas / email@anda.com"
                    className="w-full bg-white border border-slate-200 focus:border-[#971A17] rounded-2xl px-4 py-3.5 text-sm font-medium outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="keperluan"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#101820] mb-2"
                >
                  Topik Keperluan *
                </label>
                <select
                  id="keperluan"
                  name="keperluan"
                  required
                  className="w-full bg-white border border-slate-200 focus:border-[#971A17] rounded-2xl px-4 py-3.5 text-sm font-medium outline-none transition-colors"
                >
                  <option value="Kemitraan & Media Partner">
                    Kemitraan & Media Partner
                  </option>
                  <option value="Informasi Pendaftaran Anggota">
                    Informasi Pendaftaran Anggota
                  </option>
                  <option value="Undangan Kegiatan / Delegasi">
                    Undangan Kegiatan / Delegasi
                  </option>
                  <option value="Studi Banding / Kunjungan">
                    Studi Banding / Kunjungan
                  </option>
                  <option value="Pertanyaan Umum Lainnya">
                    Pertanyaan Umum Lainnya
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="pesan"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#101820] mb-2"
                >
                  Isi Pesan *
                </label>
                <textarea
                  id="pesan"
                  name="pesan"
                  rows={4}
                  required
                  placeholder="Tuliskan detail pesan, pertanyaan, atau rencana kolaborasi Anda..."
                  className="w-full bg-white border border-slate-200 focus:border-[#971A17] rounded-2xl px-4 py-3.5 text-sm font-medium outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-[#971A17] hover:bg-[#7a1512] text-white font-bold px-8 py-4 rounded-full transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
                Kirim Pesan Sekarang
              </button>
            </form>
          </div>

          {/* Kolom Kanan: Info Alamat & Peta Google Maps */}
          <div className="lg:col-span-5 bg-[#101820] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#971A17] flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-white" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-[#BB9E5F]">
                Lokasi Sekretariat
              </span>
              <h3 className="text-2xl font-black mt-2 mb-3">
                {SCHOOL_INFO.name}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-8">
                {KONTAK_DATA.alamatLengkap}
              </p>
            </div>

            {/* Peta Google Maps */}
            <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/15 bg-slate-800">
              <iframe
                title="Peta Lokasi UNNES Sekaran"
                src={KONTAK_DATA.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href="https://maps.google.com/?q=Universitas+Negeri+Semarang"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#BB9E5F] hover:underline"
            >
              Buka di Aplikasi Google Maps
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4. PERTANYAAN UMUM (FAQ SINGKAT) */}
        <div className="mt-24">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#971A17] bg-[#971A17]/10 px-3.5 py-1.5 rounded-full mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Tanya Jawab</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FAQ_LIST.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F4F6F8] rounded-3xl p-8 border border-slate-200/80 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-extrabold text-[#971A17] bg-white px-3 py-1 rounded-full mb-4 shadow-2xs">
                    FAQ 0{idx + 1}
                  </span>
                  <h3 className="text-lg font-black text-[#101820] mb-3 leading-snug">
                    {item.tanya}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.jawab}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}