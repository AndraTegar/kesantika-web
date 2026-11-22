"use client";

import Link from "next/link";
import { Save, ChevronRight, Phone, Mail, MapPin } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import KontakPanel from "@/components/admin/panels/KontakPanel";

export default function KontakPage() {
  const { data, updateSchoolField, handleSave, status } = useAdmin();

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
              Kontak & Alamat
            </span>
          </nav>
          <h1 className="text-xl font-bold text-[#212b36]">
            Informasi Kontak & Lokasi Sekretariat
          </h1>
          <p className="text-xs text-[#637381] mt-1">
            Perbarui nomor WhatsApp Humas, email resmi, dan alamat sekretariat
            yang tampil pada halaman Kontak & Footer.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleSave()}
          disabled={status.type === "saving"}
          className="bg-[#BA9A58] hover:bg-[#503acc] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-md inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          {status.type === "saving" ? "Menyimpan..." : "Simpan Kontak"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <KontakPanel
            schoolInfo={data.schoolInfo}
            onUpdateField={updateSchoolField}
          />
        </div>

        <div className="lg:col-span-5 bg-white rounded-lg border border-[#dfe3e8] shadow-xs p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#212b36] border-b border-[#dfe3e8] pb-3">
            Preview Kartu Kontak Publik
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-[#f8fafc] border border-[#dfe3e8]">
              <Phone className="w-4 h-4 text-[#BA9A58] shrink-0" />
              <div>
                <p className="text-[#637381]">WhatsApp / Telepon</p>
                <p className="font-bold text-[#212b36]">
                  {data.schoolInfo.phone || "-"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-[#f8fafc] border border-[#dfe3e8]">
              <Mail className="w-4 h-4 text-[#BA9A58] shrink-0" />
              <div>
                <p className="text-[#637381]">Email Resmi</p>
                <p className="font-bold text-[#212b36]">
                  {data.schoolInfo.email || "-"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-[#f8fafc] border border-[#dfe3e8]">
              <MapPin className="w-4 h-4 text-[#BA9A58] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#637381]">Alamat Sekretariat</p>
                <p className="font-bold text-[#212b36]">
                  {data.schoolInfo.address || "-"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
