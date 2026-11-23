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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi pengurus Kesantika UNNES untuk informasi pendaftaran, kemitraan, media partner, dan kolaborasi kegiatan.",
};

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

function TikTokIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

// Konversi format nomor telepon admin (misal "+62 812-3456-7890 (Humas)") ke "6281234567890"
function formatWhatsAppNumber(rawPhone: string): string {
  const withoutNotes = rawPhone.replace(/\(.*?\)/g, "");
  const digits = withoutNotes.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return "62" + digits.slice(1);
  }
  return digits;
}

// Pastikan username selalu tampil dengan satu simbol "@"
function formatHandle(username: string): string {
  const clean = username.trim().replace(/^@+/, "");
  return clean ? `@${clean}` : "-";
}

// Server Action: mengambil nomor WA & nama organisasi terbaru dari Supabase
async function kirimPesanKeWhatsApp(formData: FormData) {
  "use server";

  const { schoolInfo } = await getSiteData();
  const waNumber = formatWhatsAppNumber(schoolInfo.phone || "");

  const nama = (formData.get("nama") as string) || "";
  const instansi = (formData.get("instansi") as string) || "";
  const keperluan = (formData.get("keperluan") as string) || "";
  const pesan = (formData.get("pesan") as string) || "";

  const teksWhatsApp = `Halo Admin ${schoolInfo.shortName}, perkenalkan:\n\n*Nama:* ${nama}\n*Instansi/Email:* ${instansi}\n*Keperluan:* ${keperluan}\n\n*Pesan:*\n${pesan}`;

  const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    teksWhatsApp,
  )}`;

  redirect(url);
}

export default async function KontakPage() {
  const siteData = await getSiteData();
  const SCHOOL_INFO = siteData.schoolInfo;
  const waNumber = formatWhatsAppNumber(SCHOOL_INFO.phone || "");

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
            href={`https://wa.me/${waNumber}`}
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
                {SCHOOL_INFO.phone || "-"}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-300">
                Respon cepat pada jam operasional
              </p>
            </div>
          </a>

          {/* Kartu Email */}
          <a
            href={`mailto:${SCHOOL_INFO.email}`}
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
                Email Resmi
              </p>
              <h3 className="text-base font-black mb-1 break-all">
                {SCHOOL_INFO.email || "-"}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-300">
                Untuk surat resmi & proposal
              </p>
            </div>
          </a>

          {/* Kartu Instagram */}
          <a
            href={SCHOOL_INFO.instagramUrl || "#"}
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
                {formatHandle(SCHOOL_INFO.instagramUsername || "")}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-300">
                DM & update kegiatan terbaru
              </p>
            </div>
          </a>

          {/* Kartu TikTok */}
          <a
            href={SCHOOL_INFO.tiktokUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#F4F6F8] hover:bg-[#101820] hover:text-white rounded-3xl p-7 transition-all duration-300 flex flex-col justify-between border border-slate-200/80"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#971A17] group-hover:bg-[#971A17] group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                <TikTokIcon className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#BB9E5F] transition-colors" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#971A17] group-hover:text-[#BB9E5F] mb-1">
                TikTok Resmi
              </p>
              <h3 className="text-base font-black mb-1">
                {formatHandle(SCHOOL_INFO.tiktokUsername || "")}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-300">
                Video singkat & keseruan kegiatan
              </p>
            </div>
          </a>
        </div>

        {/* 3. FORMULIR PESAN & PETA LOKASI */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Kolom Kiri: Formulir Kirim Pesan */}
          <div className="lg:col-span-7 bg-[#F4F6F8] rounded-3xl p-8 sm:p-12 border border-slate-200/80">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-3">
              Kirim Pesan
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
                Kirim Pesan
              </button>
            </form>
          </div>

          {/* Kolom Kanan: Info Alamat, Jam Operasional & Peta Google Maps */}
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
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {SCHOOL_INFO.address}
              </p>

              {SCHOOL_INFO.operatingHours && (
                <div className="inline-flex items-center gap-2 text-xs text-slate-300 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl mb-6">
                  <Clock className="w-3.5 h-3.5 text-[#BB9E5F] shrink-0" />
                  <span>{SCHOOL_INFO.operatingHours}</span>
                </div>
              )}
            </div>

            {/* Peta Google Maps */}
            <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/15 bg-slate-800">
              <iframe
                title={`Peta Lokasi ${SCHOOL_INFO.shortName}`}
                src={SCHOOL_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={SCHOOL_INFO.googleMapsUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#BB9E5F] hover:underline"
            >
              Buka di Aplikasi Google Maps
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
