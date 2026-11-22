"use client";

import { memo } from "react";
import { Building2 } from "lucide-react";
import { SiteData } from "@/lib/site-data";
import { inputClass } from "../types";

interface IdentitasPanelProps {
  schoolInfo: SiteData["schoolInfo"];
  onUpdateField: (field: keyof SiteData["schoolInfo"], value: string) => void;
}

export default memo(function IdentitasPanel({
  schoolInfo,
  onUpdateField,
}: IdentitasPanelProps) {
  return (
    <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Building2 className="w-4 h-4 text-[#BA9A58]" />
          <h2 className="text-base font-bold text-[#212b36]">
            Identitas Utama & Branding Organisasi
          </h2>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Nama Lengkap Organisasi (Judul Hero)
            </label>
            <input
              type="text"
              value={schoolInfo.name}
              onChange={(e) => onUpdateField("name", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Nama Singkat (Logo Navbar & Judul Profil)
            </label>
            <input
              type="text"
              value={schoolInfo.shortName}
              onChange={(e) => onUpdateField("shortName", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
            Tagline / Slogan Utama
          </label>
          <textarea
            rows={2}
            value={schoolInfo.tagline}
            onChange={(e) => onUpdateField("tagline", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
});
