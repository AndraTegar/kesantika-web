# Website Resmi Kesantika UNNES

Website profil organisasi dan sistem manajemen konten (_Content Management System_) untuk **Kesantika UNNES** (Universitas Negeri Semarang). Dibangun menggunakan **Next.js**, **Tailwind CSS**, dan **Supabase**, website ini memungkinkan pengurus memperbarui informasi organisasi, struktur fungsionaris, program kerja, hingga integrasi feed Instagram secara dinamis melalui dashboard admin tanpa mengubah kode secara manual.

![Next.js](https://img.shields.io/badge/Next.js-16.4.3-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Turbopack-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_&_Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

---

## Fitur Utama

### Halaman Publik

- **Beranda (`/`)**: Hero section dinamis dan integrasi **Auto-Sync Instagram Feed** (`@kesantika_unnes`) menggunakan Behold.so dengan ISR (_Incremental Static Regeneration_ setiap 30 menit) serta sistem data cadangan (_fallback_).
- **Profil (`/profil`)**: Tata letak editorial berisi latar belakang organisasi, kartu identitas, visi & misi, nilai budaya organisasi, dan pengurus inti.
- **Fungsionaris (`/fungsionaris`)**: Menampilkan struktur Badan Pengurus Harian (Ketua & Wakil Ketua Umum, Kesekretariatan, Kebendaharaan) serta 6 Departemen (Ekokraf, Medkraf, Minat & Bakat, Public Relation, Sosial Masyarakat, PSDM).
- **Program Kerja (`/progja` & `/progja/[slug]`)**: Daftar seluruh program kerja beserta halaman detail dinamis, dokumentasi kegiatan, dan navigasi antar-program.
- **Kontak (`/kontak`)**: Kartu saluran kontak cepat, formulir pesan yang terhubung otomatis ke WhatsApp Humas via Server Action, peta lokasi Google Maps UNNES Sekaran, dan FAQ.
- **Akses Cepat Admin**: Tautan **Portal Admin** di footer serta pintasan keyboard **`Ctrl + Shift + A`** dari halaman mana pun.

### Panel Admin & Keamanan (`/admin`)

- **Dashboard**: Navigasi sidebar, pencarian modul cepat, indikator perubahan (_unsaved state_), dan panel statistik sistem.
- **Manajemen Konten Terpusat**: Edit Identitas Organisasi, Data Fungsionaris (BPH & 6 Divisi), Program Kerja, Kontak & Alamat, Akun Instagram, dan Feed cadangan secara langsung ke database Supabase.
- **Otentikasi AJAX & Per-Session CSRF**:
  - Sesi disimpan dalam _HttpOnly Cookie_ bertanda tangan kriptografi **HMAC-SHA256**.
  - Setiap sesi memiliki `Session ID` dan **CSRF Token** unik yang dirotasi saat login dan diverifikasi dengan `crypto.timingSafeEqual`.
- **Auto-Logout Idle 15 Menit**: Pemantau aktivitas pengguna (_mouse, keyboard, scroll, touch_) di sisi klien dengan _sliding session expiration_ di sisi server. Jika tidak ada aktivitas selama 15 menit, sesi otomatis terhapus dan dialihkan ke `/admin/login`.
- **Upload Media**: Endpoint `/api/upload` yang dilindungi sesi & CSRF untuk mengunggah foto baru secara permanen ke cloud storage.

---

## Tech Stack

| Kategori                   | Teknologi                                                             |
| :------------------------- | :-------------------------------------------------------------------- |
| **Framework**              | Next.js 16.4.3 (App Router, Server Actions, `"use cache"`, Turbopack) |
| **Bahasa**                 | TypeScript                                                            |
| **Styling & Ikon**         | Tailwind CSS, `lucide-react`                                          |
| **Database & Storage**     | Supabase (PostgreSQL JSONB & Supabase Storage)                        |
| **Integrasi Media Sosial** | Behold.so JSON Feed                                                   |
| **Deployment**             | Vercel                                                                |

---

## Struktur Direktori

```text
├── app/
│   ├── (public)/
│   │   ├── layout.tsx              # Layout Halaman
│   │   ├── page.tsx                # Beranda + Auto-Sync Instagram
│   │   ├── profil/page.tsx         # Halaman Profil
│   │   ├── fungsionaris/page.tsx   # Halaman Fungsionaris & 6 Departemen
│   │   ├── progja/
│   │   │   ├── page.tsx            # Daftar Program Kerja
│   │   │   └── [slug]/page.tsx     # Detail Program Kerja
│   │   └── kontak/page.tsx         # Kontak, Form WA & Peta Lokasi
│   ├── admin/
│   │   ├── page.tsx                # Dashboard Admin
│   │   └── login/page.tsx          # Halaman Login AJAX + CSRF
│   └── api/
│       ├── auth/route.ts           # Endpoint GET/POST/PATCH/DELETE Sesi & CSRF
│       └── upload/route.ts         # Endpoint Upload Foto
├── components/
│   └── layout/
│       ├── Navbar.tsx              # Navigasi dinamis + shortcut Ctrl+Shift+A
│       ├── Footer.tsx              # Footer dinamis + tombol Portal Admin
│       └── progja/
│           └── ProgramNavigation.tsx
├── lib/
│   ├── auth.ts                     # HMAC-SHA256 Session & CSRF Engine
│   ├── site-data.ts                # Server Actions baca/tulis data Supabase
│   ├── constants.ts                # Navigasi & konstanta fallback
│   └── progja.ts                   # Data default Program Kerja
├── public/
│   └── images/                     # Aset foto statis (Hero, Logo, PH, Divisi, Progja)
├── next.config.ts                  # Konfigurasi Turbopack, Cache & Remote Image Patterns
└── .env.local                      # Variabel lingkungan
```

---

## Lisensi

Proyek ini dikembangkan untuk kebutuhan internal dan publikasi **Kesantika UNNES**. Silakan sesuaikan dan kembangkan lebih lanjut untuk keperluan kepengurusan periode berikutnya.
