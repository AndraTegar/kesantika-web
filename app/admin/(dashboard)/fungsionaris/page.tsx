"use client";

import Link from "next/link";
import { Save, ChevronRight } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import FungsionarisPanel from "@/components/admin/panels/FungsionarisPanel";

export default function FungsionarisPage() {
  const {
    data,
    activeDeptIndex,
    setActiveDeptIndex,
    updateFungsionaris,
    totalStaffCount,
    handleSave,
    status,
  } = useAdmin();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white rounded-lg border border-[#dfe3e8] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1.5 text-xs text-[#637381] mb-1.5">
            <Link href="/admin" className="hover:text-[#BA9A58]">
              Dashboard
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-[#212b36]">
              Data Fungsionaris
            </span>
          </nav>
          <h1 className="text-xl font-bold text-[#212b36]">
            Struktur Fungsionaris & Departemen ({totalStaffCount} Pengurus)
          </h1>
          <p className="text-xs text-[#637381] mt-1">
            Kelola data BPH Inti, Sekretaris, Bendahara, serta Kepala dan Staff
            pada setiap departemen.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleSave()}
          disabled={status.type === "saving"}
          className="bg-[#BA9A58] hover:bg-[#503acc] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-md inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          {status.type === "saving" ? "Menyimpan..." : "Simpan Fungsionaris"}
        </button>
      </div>

      {/* Ringkasan Cepat Jumlah per Kategori */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-[#dfe3e8] shadow-xs">
          <p className="text-xs text-[#637381] font-medium">Pimpinan (BPH)</p>
          <p className="text-xl font-bold text-[#212b36] mt-1">
            {data.fungsionaris.bph.length} Orang
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-[#dfe3e8] shadow-xs">
          <p className="text-xs text-[#637381] font-medium">Kesekretariatan</p>
          <p className="text-xl font-bold text-[#212b36] mt-1">
            {data.fungsionaris.sekretaris.length} Orang
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-[#dfe3e8] shadow-xs">
          <p className="text-xs text-[#637381] font-medium">Kebendaharaan</p>
          <p className="text-xl font-bold text-[#212b36] mt-1">
            {data.fungsionaris.bendahara.length} Orang
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-[#dfe3e8] shadow-xs">
          <p className="text-xs text-[#637381] font-medium">Total Departemen</p>
          <p className="text-xl font-bold text-[#BA9A58] mt-1">
            {data.fungsionaris.divisi.length} Divisi
          </p>
        </div>
      </div>

      <FungsionarisPanel
        fungsionaris={data.fungsionaris}
        activeDeptIndex={activeDeptIndex}
        setActiveDeptIndex={setActiveDeptIndex}
        onChange={updateFungsionaris}
      />
    </main>
  );
}
