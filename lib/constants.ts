import { NavItem, Berita } from "@/types";

export const SCHOOL_INFO = {
  name: "Keluarga Santri Batik Pekalongan",
  shortName: "Kesantika",
  tagline: "Penyefong prabowo",
  address: "Jl. Pendidikan No. 45, Kota Bandung, Jawa Barat 40115",
  phone: "(022) 1234-5678",
  email: "info@sman1harapan.sch.id",
};

export const NAV_LINKS: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Fungsionaris", href: "/profil" },
  { label: "Profil", href: "/profil" },
  { label: "Program Kerja", href: "/program-kerja" },
  { label: "Kontak", href: "/kontak" },
];

export const DUMMY_BERITA: Berita[] = [
  {
    id: "1",
    title: "Tim Robotik Sekolah Raih Medali Emas Tingkat Nasional",
    slug: "tim-robotik-raih-medali-emas-nasional",
    excerpt: "Delegasi siswa kelas XI berhasil mengungguli 120 sekolah dalam ajang kompetisi sains dan teknologi nasional.",
    content: "Isi lengkap artikel mengenai kemenangan tim robotik sekolah...",
    category: "Prestasi",
    publishedAt: "2026-10-15",
    imageUrl: "/images/news-1.jpg",
  },
  {
    id: "2",
    title: "Jadwal Pelaksanaan Penerimaan Peserta Didik Baru (PPDB)",
    slug: "jadwal-pelaksanaan-ppdb",
    excerpt: "Informasi lengkap mengenai syarat pendaftaran, jalur prestasi, zonasi, dan jadwal seleksi tahun ajaran baru.",
    content: "Isi lengkap pengumuman jadwal PPDB tahun ajaran baru...",
    category: "Pengumuman",
    publishedAt: "2026-10-20",
    imageUrl: "/images/news-2.jpg",
  },
];