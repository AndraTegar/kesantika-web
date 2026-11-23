"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { PROGRAM_KERJA } from "@/lib/progja";
import { getSession, validateCsrfToken } from "@/lib/auth";

export interface Person {
  nama: string;
  jabatan: string;
  inisial: string;
  foto?: string;
  warna?: string;
}

export interface Department {
  nama: string;
  deskripsi: string;
  warna: string;
  kadep: Person;
  wakadep: Person;
  staf: Person[];
}

export interface FungsionarisData {
  bph: Person[];
  sekretaris: Person[];
  bendahara: Person[];
  divisi: Department[];
}

export interface ProgramKerjaItem {
  nomor: string;
  nama: string;
  slug: string;
  kategori: string;
  deskripsi: string;
  bidang: string;
  tanggal: string;
  foto?: string;
  warna: string;
}

export interface ProfilData {
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroImage: string;
  nama: string;
  tahunBerdiri: string;
  institusi: string;
  lokasi: string;
  paragrafUtama: string;
  paragrafLanjutan: string[];
  visi: string;
  misi: string[];
}

export interface HomeHeroData {
  title: string;
  highlight: string;
  subtitle: string;
  backgroundImage: string;
  primaryBtnText: string;
  primaryBtnUrl: string;
  secondaryBtnText: string;
  secondaryBtnUrl: string;
}

export interface SiteData {
  schoolInfo: {
    name: string;
    shortName: string;
    tagline: string;
    address: string;
    phone: string;
    email: string;
    instagramUsername: string;
    instagramUrl: string;
    tiktokUsername: string;
    tiktokUrl: string;
    operatingHours: string;
    googleMapsEmbed: string;
    googleMapsUrl: string;
  };
  homeHero: HomeHeroData;
  profil: ProfilData;
  instagramPosts: {
    id: string;
    imageUrl: string;
    caption: string;
    date: string;
    likes: string;
    comments: string;
    postUrl: string;
    tag: string;
  }[];
  fungsionaris: FungsionarisData;
  programKerja: ProgramKerjaItem[];
}

const DEFAULT_HOME_HERO: HomeHeroData = {
  title: "Selamat Datang di",
  highlight: "",
  subtitle: "",
  backgroundImage: "/images/utama-background.jpeg",
  primaryBtnText: "Daftar Sekarang",
  primaryBtnUrl: "/ppdb",
  secondaryBtnText: "Tentang Kami",
  secondaryBtnUrl: "/profil",
};

const DEFAULT_PROFIL: ProfilData = {
  heroTitle: "Tentang",
  heroHighlight: "Kesantika",
  heroSubtitle:
    "Wadah pengembangan potensi akademik, kepemimpinan, dan kontribusi sosial mahasiswa Universitas Negeri Semarang.",
  heroImage: "/images/utama-background.jpeg",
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
  misi: [
    "Menyelenggarakan kegiatan pengembangan diri dan keilmuan yang berkelanjutan bagi seluruh anggota.",
    "Membangun budaya organisasi yang kekeluargaan, profesional, dan kolaboratif.",
    "Memperluas jejaring kemitraan strategis baik di dalam maupun di luar lingkungan kampus UNNES.",
    "Mengadakan program pengabdian yang memberikan kontribusi nyata bagi masyarakat sekitar.",
  ],
};
// Data Default Fungsionaris (Digunakan otomatis jika di Supabase belum ada datanya)
const DEFAULT_FUNGSIONARIS: FungsionarisData = {
  bph: [
    {
      nama: "Najwa Sakinah",
      jabatan: "Ketua Umum",
      inisial: "N",
      warna: "bg-[#971A17]",
      foto: "/images/PH/Najwa.JPG",
    },
    {
      nama: "Farkhan Kurniawan",
      jabatan: "Wakil Ketua Umum",
      inisial: "F",
      warna: "bg-[#00AED6]",
      foto: "/images/PH/Farkhan.JPG",
    },
  ],
  sekretaris: [
    {
      nama: "Nafisah Khoirotuzzulfa",
      jabatan: "Sekretaris 1",
      inisial: "S",
      foto: "/images/PH/Sasha.jpg",
    },
    {
      nama: "Dwi Nihlatuzzarina",
      jabatan: "Sekretaris 2",
      inisial: "A",
      foto: "/images/PH/Arina.jpg",
    },
    {
      nama: "Aisyah Rahma N.",
      jabatan: "Sekretaris 3",
      inisial: "L",
      foto: "/images/PH/Lala.jpg",
    },
  ],
  bendahara: [
    {
      nama: "Livia Ayu Febriana",
      jabatan: "Bendahara 1",
      inisial: "L",
      foto: "/images/PH/Livia.jpg",
    },
    {
      nama: "Ikkhil Ghina Nabila",
      jabatan: "Bendahara 2",
      inisial: "A",
      foto: "/images/PH/Ghina.jpg",
    },
    {
      nama: "Habibatun Nisa",
      jabatan: "Bendahara 3",
      inisial: "H",
      foto: "/images/PH/Habiba.jpg",
    },
  ],
  divisi: [
    {
      nama: "Ekokraf",
      deskripsi: "Berperan untuk penjualan dan pembelian.",
      warna: "bg-[#971A17]",
      kadep: {
        nama: "Muhaammad Umdatus Salik",
        jabatan: "Kepala Departemen",
        inisial: "S",
        foto: "/images/Ekokraf/Salik.jpg",
      },
      wakadep: {
        nama: "Fitria Maulida",
        jabatan: "Wakil Kepala Departemen",
        inisial: "F",
        foto: "/images/Ekokraf/Fitra.jpg",
      },
      staf: [
        {
          nama: "Khasanah Nurul Hajizah",
          jabatan: "Staff Ahli Departemen",
          inisial: "N",
          foto: "/images/Ekokraf/Nurul.jpg",
        },
        {
          nama: "Fatikha Annisaushabra",
          jabatan: "Staff Departemen",
          inisial: "N",
          foto: "/images/Ekokraf/Fatikha.jpg",
        },
        {
          nama: "Ayes Tsuraya Fairuzia",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/Ekokraf/Ayes.JPG",
        },
        {
          nama: "Muhammad Rizqi Dinihari",
          jabatan: "Staff Departemen",
          inisial: "R",
          foto: "/images/Ekokraf/Dinihari.jpg",
        },
        {
          nama: "M. Firdaus Nuzula",
          jabatan: "Staff Departemen",
          inisial: "I",
          foto: "/images/Ekokraf/Iyus.jpg",
        },
        {
          nama: "Muhammad Rofiul Antoni",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/Ekokraf/Anton.jpg",
        },
      ],
    },
    {
      nama: "Medkraf",
      deskripsi: "Menangani untuk menyebarkan informasi di media sosial.",
      warna: "bg-[#00AED6]",
      kadep: {
        nama: "Ananda Savitri",
        jabatan: "Kepala Departemen",
        inisial: "A",
        foto: "/images/Medkraf/Ananda.JPG",
      },
      wakadep: {
        nama: "Ayu Kurnia",
        jabatan: "Wakil Kepala Departemen",
        inisial: "N",
        foto: "/images/Medkraf/Nia.jpg",
      },
      staf: [
        {
          nama: "Ananda Aulya Firdaus",
          jabatan: "Staff Departemen",
          inisial: "F",
          foto: "/images/Medkraf/Nanda.jpg",
        },
        {
          nama: "M. Nayif Musthofa",
          jabatan: "Staff Departemen",
          inisial: "N",
          foto: "/images/Medkraf/Nayif.JPG",
        },
        {
          nama: "Bagas Surya Adi Pratama",
          jabatan: "Staff Departemen",
          inisial: "B",
          foto: "/images/Medkraf/Bagas.JPG",
        },
        {
          nama: "Muh. Isa Madani",
          jabatan: "Staff Departemen",
          inisial: "I",
          foto: "/images/Medkraf/Isa.JPG",
        },
        {
          nama: "Syafiq Evan Al Hakeem",
          jabatan: "Staff Departemen",
          inisial: "E",
          foto: "/images/Medkraf/Evan.jpg",
        },
      ],
    },
    {
      nama: "Minat & Bakat",
      deskripsi:
        "Mewadahi minat dan bakat fungsio dan masyarakat untuk dikembangkan",
      warna: "bg-[#93328E]",
      kadep: {
        nama: "Diva Maulana Farid",
        jabatan: "Kepala Departemen",
        inisial: "D",
        foto: "/images/Mikat/Diva.jpeg",
      },
      wakadep: {
        nama: "Muhammad Miftah Abdullah",
        jabatan: "Wakil Kepala Departemen",
        inisial: "A",
        foto: "/images/Mikat/Abdul.jpeg",
      },
      staf: [
        {
          nama: "Sidqon Lutfi Andaffa",
          jabatan: "Staff Departemen",
          inisial: "L",
          foto: "/images/Mikat/Lutfi.jpeg",
        },
        {
          nama: "Moh. Rifqi Hibatullah",
          jabatan: "Staff Departemen",
          inisial: "I",
          foto: "/images/Mikat/Ibat.jpeg",
        },
        {
          nama: "M. Ridwan",
          jabatan: "Staff Departemen",
          inisial: "R",
          foto: "/images/Mikat/Ridwan.jpeg",
        },
        {
          nama: "Azriel Badiaraja Purba",
          jabatan: "Staff Departemen",
          inisial: "R",
          foto: "/images/Mikat/Raja.jpeg",
        },
        {
          nama: "Alif Fathi Thilal",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/Mikat/Alif.jpeg",
        },
        {
          nama: "M. Reyhan Fillah Ar Rasyid",
          jabatan: "Staff Departemen",
          inisial: "R",
          foto: "/images/Mikat/Rehan.jpeg",
        },
      ],
    },
    {
      nama: "Public Relation",
      deskripsi: "Menjalin hubungan eksternal organisasi.",
      warna: "bg-[#FF8000]",
      kadep: {
        nama: "Naila Manzila",
        jabatan: "Kepala Departemen",
        inisial: "N",
        foto: "/images/PR/Manzila.jpg",
      },
      wakadep: {
        nama: "Adinda Dwi Rahma",
        jabatan: "Wakil Kepala Departemen",
        inisial: "D",
        foto: "/images/PR/Adinda.jpg",
      },
      staf: [
        {
          nama: "Haryatmo Dwi Setiaji",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/PR/Setiaji.jpg",
        },
        {
          nama: "Kalila Syifa'",
          jabatan: "Staff Departemen",
          inisial: "L",
          foto: "/images/PR/Kalila.jpg",
        },
        {
          nama: "Hasna Kamila",
          jabatan: "Staff Departemen",
          inisial: "K",
          foto: "/images/PR/Kala.jpg",
        },
        {
          nama: "Arnika Syauqiya Yulieta",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/PR/Arnika.JPG",
        },
        {
          nama: "Aqilah Nadiroh",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/PR/Aqilah.jpg",
        },
      ],
    },
    {
      nama: "Sosial Masyarakat",
      deskripsi: "Menangani pengabdian ke masyarakat.",
      warna: "bg-[#971A17]",
      kadep: {
        nama: "Nadhifatul Asyifa'",
        jabatan: "Kepala Departemen",
        inisial: "N",
        foto: "/images/SOSMAS/Nadhifa.jpg",
      },
      wakadep: {
        nama: "Zulfa Ida Eliza",
        jabatan: "Wakil Kepala Departemen",
        inisial: "Z",
        foto: "/images/SOSMAS/Eliz.JPG",
      },
      staf: [
        {
          nama: "Muh. Noval Adib",
          jabatan: "Staff Departemen",
          inisial: "N",
          foto: "/images/SOSMAS/Adib.jpg",
        },
        {
          nama: "Mei Diana Rizkiwati",
          jabatan: "Staff Departemen",
          inisial: "M",
          foto: "/images/SOSMAS/Mei.jpg",
        },
        {
          nama: "Eldisya Dwita Ulfatina",
          jabatan: "Staff Departemen",
          inisial: "E",
          foto: "/images/SOSMAS/Eldys.jpg",
        },
        {
          nama: "Alya Qothrun Nada",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/SOSMAS/Alya.jpg",
        },
        {
          nama: "Nur Aini Azzahra",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/SOSMAS/Azza.jpg",
        },
      ],
    },
    {
      nama: "PSDM",
      deskripsi: "Mengembangkan dan memberdayakan masyarakat.",
      warna: "bg-[#00AED6]",
      kadep: {
        nama: "Muhammad Satriyo Nugroho",
        jabatan: "Kepala Departemen",
        inisial: "S",
        foto: "/images/PSDM/Satrio.jpeg",
      },
      wakadep: {
        nama: "Amanda Attalia",
        jabatan: "Wakil Kepala Departemen",
        inisial: "A",
        foto: "/images/PSDM/Amanda.jpeg",
      },
      staf: [
        {
          nama: "Mayash Stefany",
          jabatan: "Staff Departemen",
          inisial: "M",
          foto: "/images/PSDM/Mayash.jpeg",
        },
        {
          nama: "Aulia Fadhilah Azzahrah",
          jabatan: "Staff Departemen",
          inisial: "D",
          foto: "/images/PSDM/Dila.JPG",
        },
        {
          nama: "Faizatin Naily",
          jabatan: "Staff Departemen",
          inisial: "N",
          foto: "/images/PSDM/Naily.jpg",
        },
        {
          nama: "Muhammad Naufal Hanif",
          jabatan: "Staff Departemen",
          inisial: "H",
          foto: "/images/PSDM/Hanif.jpg",
        },
        {
          nama: "Eka Prima Aji",
          jabatan: "Staff Departemen",
          inisial: "A",
          foto: "/images/PSDM/Aji.jpg",
        },
      ],
    },
  ],
};

const DEFAULT_CONTACT_EXTRAS = {
  tiktokUsername: "kesantika_unnes",
  tiktokUrl: "https://www.tiktok.com/@kesantika_unnes",
  operatingHours: "Senin – Jumat, 08.00 – 16.00 WIB",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.636647338275!2d110.3901570758775!3d-7.051913669104894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708b3a1e3a1529%3A0x4027a76e352e4a0!2sUniversitas%20Negeri%20Semarang%20(UNNES)!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid",
  googleMapsUrl: "https://maps.google.com/?q=Universitas+Negeri+Semarang",
};

function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(supabaseUrl, supabaseKey);
}

// 1. Fungsi mengambil data dari Supabase + pengaman data default
export async function getSiteData(): Promise<SiteData> {
  "use cache";

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("site_settings")
    .select("content")
    .eq("id", 1)
    .single();

  if (error || !data) {
    throw new Error("Gagal mengambil data dari Supabase: " + error?.message);
  }

  const raw = data.content || {};

  return {
    schoolInfo: {
      ...DEFAULT_CONTACT_EXTRAS,
      ...(raw.schoolInfo || {}),
    },
    homeHero: {
      ...DEFAULT_HOME_HERO,
      ...(raw.homeHero || {}),
    },
    profil: {
      ...DEFAULT_PROFIL,
      ...(raw.profil || {}),
    },
    instagramPosts: raw.instagramPosts || [],
    fungsionaris: raw.fungsionaris || DEFAULT_FUNGSIONARIS,
    programKerja: raw.programKerja || (PROGRAM_KERJA as ProgramKerjaItem[]),
  };
}

// 2. Fungsi menyimpan perubahan dari halaman /admin ke Supabase (Dilindungi Sesi + CSRF)
export async function updateSiteData(
  newData: SiteData,
  csrfTokenInput: string,
): Promise<{ success: boolean; message: string }> {
  const session = await getSession();

  if (!session || !session.auth) {
    return {
      success: false,
      message: "Sesi berakhir! Silakan login kembali.",
    };
  }

  if (!validateCsrfToken(session, csrfTokenInput)) {
    return {
      success: false,
      message:
        "Keamanan CSRF menolak permintaan ini (Token CSRF tidak cocok dengan sesi aktif).",
    };
  }

  try {
    const supabase = getSupabaseAdmin();

    const { error } = await supabase
      .from("site_settings")
      .update({
        content: newData,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1);

    if (error) {
      return {
        success: false,
        message: "Gagal menyimpan ke Supabase: " + error.message,
      };
    }

    revalidatePath("/", "layout");

    return {
      success: true,
      message: "Berhasil! Seluruh perubahan telah tersimpan aman di Supabase.",
    };
  } catch {
    return {
      success: false,
      message: "Terjadi kesalahan koneksi ke server database.",
    };
  }
}
