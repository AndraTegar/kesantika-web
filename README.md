# Website Resmi Kesantika UNNES

Website profil organisasi dan sistem manajemen konten (_Content Management System_) untuk **Kesantika UNNES** (Universitas Negeri Semarang). Dibangun menggunakan **Next.js 16 (App Router & Turbopack)**, **Tailwind CSS**, dan **Supabase**, website ini memungkinkan pengurus memperbarui informasi organisasi, struktur fungsionaris, program kerja, hingga integrasi feed Instagram secara dinamis melalui dashboard admin tanpa mengubah kode secara manual.

![Next.js](https://img.shields.io/badge/Next.js-16.4.3-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Turbopack-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_&_Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

---

## Fitur Utama

### Halaman Publik

- **Beranda (`/`)**: Hero section dinamis dan integrasi **Auto-Sync Instagram Feed** (`@kesantika_unnes`) menggunakan Behold.so JSON Feed dengan ISR (_Incremental Static Regeneration_ setiap 30 menit) serta sistem data cadangan (_fallback_).
- **Profil (`/profil`)**: Tata letak editorial berisi latar belakang organisasi, kartu identitas, visi & misi, nilai budaya organisasi, dan pengurus inti.
- **Fungsionaris (`/fungsionaris`)**: Menampilkan struktur Badan Pengurus Harian (Ketua & Wakil Ketua Umum, Kesekretariatan, Kebendaharaan) serta 6 Departemen (Ekokraf, Medkraf, Minat & Bakat, Public Relation, Sosial Masyarakat, PSDM).
- **Program Kerja (`/progja` & `/progja/[slug]`)**: Daftar seluruh program kerja beserta halaman detail dinamis, dokumentasi kegiatan, dan navigasi antar-program.
- **Kontak (`/kontak`)**: Kartu saluran kontak cepat, formulir pesan yang terhubung otomatis ke WhatsApp Humas via Server Action, peta lokasi Google Maps UNNES Sekaran, dan FAQ.
- **Akses Cepat Admin**: Tautan **Portal Admin** di footer serta pintasan keyboard **`Ctrl + Shift + A`** dari halaman mana pun.

### Panel Admin & Keamanan (`/admin`)

- **Dashboard Bergaya cPanel**: Navigasi sidebar, pencarian modul cepat, indikator perubahan (_unsaved state_), dan panel statistik sistem.
- **Manajemen Konten Terpusat**: Edit Identitas Organisasi, Data Fungsionaris (BPH & 6 Divisi), Program Kerja, Kontak & Alamat, Akun Instagram, dan Feed cadangan secara langsung ke database Supabase.
- **Otentikasi AJAX & Per-Session CSRF**:
  - Sesi disimpan dalam _HttpOnly Cookie_ bertanda tangan kriptografi **HMAC-SHA256**.
  - Setiap sesi memiliki `Session ID` dan **CSRF Token** unik yang dirotasi saat login dan diverifikasi dengan `crypto.timingSafeEqual`.
- **Auto-Logout Idle 15 Menit**: Pemantau aktivitas pengguna (_mouse, keyboard, scroll, touch_) di sisi klien dengan _sliding session expiration_ di sisi server. Jika tidak ada aktivitas selama 15 menit, sesi otomatis terhapus dan dialihkan ke `/admin/login`.
- **Upload Media (Supabase Storage)**: Endpoint `/api/upload` yang dilindungi sesi & CSRF untuk mengunggah foto baru secara permanen ke cloud storage.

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
│   │   ├── layout.tsx              # Layout publik (Navbar & Footer)
│   │   ├── page.tsx                # Beranda + Auto-Sync Instagram
│   │   ├── profil/page.tsx         # Halaman Profil
│   │   ├── fungsionaris/page.tsx   # Halaman Fungsionaris & 6 Departemen
│   │   ├── progja/
│   │   │   ├── page.tsx            # Daftar Program Kerja
│   │   │   └── [slug]/page.tsx     # Detail Program Kerja
│   │   └── kontak/page.tsx         # Kontak, Form WA & Peta Lokasi
│   ├── admin/
│   │   ├── page.tsx                # Dashboard Admin (cPanel Style + Idle Timer)
│   │   └── login/page.tsx          # Halaman Login AJAX + CSRF
│   └── api/
│       ├── auth/route.ts           # Endpoint GET/POST/PATCH/DELETE Sesi & CSRF
│       └── upload/route.ts         # Endpoint Upload Foto ke Supabase Storage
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
└── .env.local                      # Variabel lingkungan (jangan di-commit ke Git)
```

---

## Panduan Instalasi Lokal

### 1. Clone Repositori & Instal Dependensi

```bash
git clone [https://github.com/AndraTegar/kesantika-web.git](https://github.com/AndraTegar/kesantika-web.git)
cd kesantika-web
npm install
```

### 2. Konfigurasi Variabel Lingkungan (`.env.local`)

Buat file `.env.local` di direktori utama proyek (sejajar dengan `package.json`), lalu isi dengan kredensial proyek Supabase Anda:

```env
NEXT_PUBLIC_SUPABASE_URL="[https://your-project-id.supabase.co](https://your-project-id.supabase.co)"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-secret-or-service-role-key"

# Kredensial Login Admin
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="ganti-dengan-password-kuat"

# Kunci rahasia tanda tangan sesi & CSRF (gunakan string acak panjang)
CSRF_SECRET_KEY="ganti-dengan-kunci-acak-minimal-32-karakter"
```

> **Catatan Keamanan:** Jangan pernah mengunggah file `.env.local` atau `SUPABASE_SERVICE_ROLE_KEY` ke repositori publik GitHub.

### 3. Setup Database & Storage di Supabase

1. Buka **SQL Editor** di dashboard proyek Supabase Anda, lalu jalankan query berikut untuk membuat tabel `site_settings` dan data awal:

```sql
CREATE TABLE IF NOT EXISTS site_settings (
  id INT PRIMARY KEY DEFAULT 1,
  content JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO site_settings (id, content)
VALUES (
  1,
  '{
    "schoolInfo": {
      "name": "Kesantika UNNES",
      "shortName": "Kesantika",
      "tagline": "Wadah Pengembangan Potensi, Karakter, dan Kolaborasi Mahasiswa Universitas Negeri Semarang",
      "address": "Kampus Sekaran, Universitas Negeri Semarang (UNNES), Gunungpati, Semarang",
      "phone": "+62 812-3456-7890",
      "email": "kesantika@mail.unnes.ac.id",
      "instagramUsername": "kesantika_unnes",
      "instagramUrl": "[https://www.instagram.com/kesantika_unnes/](https://www.instagram.com/kesantika_unnes/)"
    },
    "instagramPosts": []
  }'::jsonb
)
ON CONFLICT (id) DO NOTHING;
```

2. _(Opsional — untuk fitur Upload Foto dari Admin)_ Buka menu **Storage** di Supabase, buat bucket baru bernama **`media`**, dan aktifkan opsi **Public bucket**.

### 4. Setup Auto-Sync Instagram (Behold.so)

1. Buat JSON Feed gratis di [behold.so](https://behold.so/) yang terhubung ke akun Instagram Creator/Business organisasi.
2. Tempelkan Feed URL pada variabel `BEHOLD_FEED_URL` di dalam `app/(public)/page.tsx`.

### 5. Jalankan Server Pengembangan

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat website publik, atau [http://localhost:3000/admin](http://localhost:3000/admin) untuk masuk ke portal admin.

---

## Deployment ke Vercel

1. Push repositori proyek ke GitHub. Pastikan seluruh aset di `public/images/` ikut ter-commit dan penulisan huruf besar/kecil (_case-sensitive_) pada nama file serta ekstensi (`.jpg` vs `.JPG`) sesuai dengan data di kode/database.
2. Import repositori di dashboard [Vercel](https://vercel.com/).
3. Masuk ke **Settings → Environment Variables** di Vercel, lalu tambahkan seluruh variabel dari `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
   - `CSRF_SECRET_KEY`
4. Klik **Deploy**.

---

## Lisensi

Proyek ini dikembangkan untuk kebutuhan internal dan publikasi **Kesantika UNNES**. Silakan sesuaikan dan kembangkan lebih lanjut untuk keperluan kepengurusan periode berikutnya.
