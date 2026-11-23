export type ActiveModule =
  | "all"
  | "home"
  | "identitas"
  | "profil"
  | "kontak"
  | "sosmed"
  | "feed"
  | "fungsionaris"
  | "progja";

import {
  Home,
  Building2,
  Users,
  BookOpen,
  ClipboardList,
  Phone,
  Share2,
  Layers,
  LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  href: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    href: "/admin/home",
    title: "Hero Beranda",
    desc: "Banner utama, tombol CTA & background home",
    icon: Home,
  },
  {
    href: "/admin/identitas",
    title: "Identitas Organisasi",
    desc: "Nama, singkatan & slogan hero",
    icon: Building2,
  },
  {
    href: "/admin/profil",
    title: "Halaman Profil",
    desc: "Sejarah, latar belakang, visi & misi",
    icon: BookOpen,
  },
  {
    href: "/admin/fungsionaris",
    title: "Data Fungsionaris",
    desc: "BPH, Sekretaris, Bendahara & 6 Divisi",
    icon: Users,
  },
  {
    href: "/admin/progja",
    title: "Program Kerja",
    desc: "Agenda kegiatan & detail program",
    icon: ClipboardList,
  },
  {
    href: "/admin/kontak",
    title: "Kontak & Alamat",
    desc: "WhatsApp, email & lokasi sekretariat",
    icon: Phone,
  },
  {
    href: "/admin/sosmed",
    title: "Akun Instagram",
    desc: "Username & tautan profil IG",
    icon: Share2,
  },
  {
    href: "/admin/feed",
    title: "Feed Postingan IG",
    desc: "Kelola galeri & kartu postingan",
    icon: Layers,
  },
];

export const IDLE_LIMIT_SECONDS = 15 * 60;

export const inputClass =
  "w-full bg-white border border-[#dfe3e8] focus:border-[#BA9A58] focus:ring-2 focus:ring-[#BA9A58]/15 rounded-md px-3 py-2 text-sm text-[#212b36] placeholder:text-[#919eab] outline-none transition-all";

export const smInputClass =
  "w-full bg-white border border-[#dfe3e8] focus:border-[#BA9A58] focus:ring-2 focus:ring-[#BA9A58]/15 rounded-md px-2.5 py-1.5 text-xs text-[#212b36] placeholder:text-[#919eab] outline-none transition-all";
