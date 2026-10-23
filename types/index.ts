export interface NavItem {
  label: string;
  href: string;
}

export interface Berita {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: "Prestasi" | "Pengumuman" | "Kegiatan";
  publishedAt: string;
  imageUrl: string;
}

export interface Guru {
  id: string;
  name: string;
  role: string;
  subject: string;
  photoUrl: string;
}