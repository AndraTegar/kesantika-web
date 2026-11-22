"use client";

import Link from "next/link";
import { Save, ChevronRight, Sparkles } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import IdentitasPanel from "@/components/admin/panels/IdentitasPanel";

export default function IdentitasPage() {
  const { data, updateSchoolField, handleSave, status } = useAdmin();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Halaman Khusus */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1.5 text-xs text-[#637381] mb-1.5">
            <Link href="/admin" className="hover:text-[#BA9A58]">
              Dashboard
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-[#212b36]">
              Identitas Organisasi
            </span>
          </nav>
          <h1 className="text-xl font-bold text-[#212b36]">
            Identitas & Branding Organisasi
          </h1>
          <p className="text-xs text-[#637381] mt-1">
            Atur nama resmi, singkatan logo navbar, dan slogan utama yang tampil
            di halaman depan website.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleSave()}
          disabled={status.type === "saving"}
          className="bg-[#BA9A58] hover:bg-[#503acc] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-md inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          {status.type === "saving" ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </div>

      {/* Layout 2 Kolom: Editor di Kiri & Live Preview di Kanan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <IdentitasPanel
            schoolInfo={data.schoolInfo}
            onUpdateField={updateSchoolField}
          />
        </div>

        <div className="lg:col-span-5 bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#BA9A58]" />
            <h3 className="text-sm font-bold text-[#212b36]">
              Live Preview Tampilan Hero
            </h3>
          </div>
          <div className="p-6">
            <div className="rounded-xl bg-gradient-to-br from-[#971A17] to-[#68100e] p-6 text-white space-y-3 shadow-sm">
              <span className="inline-block px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wider uppercase">
                {data.schoolInfo.shortName || "SINGKATAN"}
              </span>
              <h2 className="text-lg font-extrabold leading-snug">
                {data.schoolInfo.name || "Nama Lengkap Organisasi"}
              </h2>
              <p className="text-xs text-white/80 leading-relaxed">
                {data.schoolInfo.tagline ||
                  "Tagline organisasi akan tampil di sini."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
