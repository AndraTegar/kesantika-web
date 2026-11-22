"use client";

import { memo } from "react";
import { Phone } from "lucide-react";
import { SiteData } from "@/lib/site-data";
import { inputClass } from "../types";

interface KontakPanelProps {
  schoolInfo: SiteData["schoolInfo"];
  onUpdateField: (field: keyof SiteData["schoolInfo"], value: string) => void;
}

export default memo(function KontakPanel({
  schoolInfo,
  onUpdateField,
}: KontakPanelProps) {
  return (
    <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center gap-2.5">
        <Phone className="w-4 h-4 text-[#BA9A58]" />
        <h2 className="text-base font-bold text-[#212b36]">
          Informasi Kontak & Lokasi Sekretariat
        </h2>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Nomor Telepon / WhatsApp Humas
            </label>
            <input
              type="text"
              value={schoolInfo.phone}
              onChange={(e) => onUpdateField("phone", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Alamat Email Resmi
            </label>
            <input
              type="email"
              value={schoolInfo.email}
              onChange={(e) => onUpdateField("email", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
            Alamat Lengkap Sekretariat
          </label>
          <input
            type="text"
            value={schoolInfo.address}
            onChange={(e) => onUpdateField("address", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
});
