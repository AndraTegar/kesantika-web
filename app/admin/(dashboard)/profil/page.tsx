"use client";

import Link from "next/link";
import { Save, ChevronRight, Users } from "lucide-react";
import { getSiteData } from "@/lib/site-data";
import { useAdmin } from "@/components/admin/AdminContext";
import ProfilPanel from "@/components/admin/panels/ProfilPanel";

export default function AdminProfilPage() {
  const { data, updateProfil, handleSave, status } = useAdmin();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Halaman */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1.5 text-xs text-[#637381] mb-1.5">
            <Link href="/admin" className="hover:text-[#624bff]">
              Dashboard
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-[#212b36]">Halaman Profil</span>
          </nav>
          <h1 className="text-xl font-bold text-[#212b36]">
            Kelola Profil, Sejarah, Visi & Misi
          </h1>
          <p className="text-xs text-[#637381] mt-1">
            Perbarui narasi latar belakang, identitas institusi, tahun berdiri,
            visi, dan daftar misi organisasi.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleSave()}
          disabled={status.type === "saving"}
          className="bg-[#624bff] hover:bg-[#503acc] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-md inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          {status.type === "saving" ? "Menyimpan..." : "Simpan Profil"}
        </button>
      </div>

      {/* Info Sinkronisasi Pengurus Inti */}
      <div className="bg-[#e0dcfe]/40 border border-[#624bff]/20 rounded-lg px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-[#212b36]">
          <Users className="w-4 h-4 text-[#624bff] shrink-0" />
          <span>
            Bagian <strong>Pengurus Inti</strong> pada halaman Profil otomatis
            disinkronkan dari data <strong>BPH, Sekretaris & Bendahara</strong>{" "}
            agar Anda tidak perlu input data pengurus dua kali.
          </span>
        </div>
        <Link
          href="/admin/fungsionaris"
          className="font-bold text-[#624bff] hover:underline shrink-0"
        >
          Kelola Fungsionaris &rarr;
        </Link>
      </div>

      <ProfilPanel profil={data.profil} onChange={updateProfil} />
    </main>
  );
}
