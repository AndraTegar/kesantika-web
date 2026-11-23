"use client";

import { memo } from "react";
import { Share2 } from "lucide-react";
import { SiteData } from "@/lib/site-data";
import { inputClass } from "../types";

interface SosmedPanelProps {
  schoolInfo: SiteData["schoolInfo"];
  onUpdateField: (field: keyof SiteData["schoolInfo"], value: string) => void;
}

export default memo(function SosmedPanel({
  schoolInfo,
  onUpdateField,
}: SosmedPanelProps) {
  return (
    <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center gap-2.5">
        <Share2 className="w-4 h-4 text-[#BA9A58]" />
        <h2 className="text-base font-bold text-[#212b36]">
          Konfigurasi Akun Media Sosial Resmi
        </h2>
      </div>

      <div className="p-6 space-y-5">
        {/* Instagram */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Username Instagram (Tanpa @)
            </label>
            <input
              type="text"
              value={schoolInfo.instagramUsername || ""}
              onChange={(e) =>
                onUpdateField("instagramUsername", e.target.value)
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              URL Profil Instagram Lengkap
            </label>
            <input
              type="url"
              value={schoolInfo.instagramUrl || ""}
              onChange={(e) => onUpdateField("instagramUrl", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {/* TikTok */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#dfe3e8]">
          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Username TikTok (Tanpa @)
            </label>
            <input
              type="text"
              placeholder="kesantika_unnes"
              value={schoolInfo.tiktokUsername || ""}
              onChange={(e) => onUpdateField("tiktokUsername", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              URL Profil TikTok Lengkap
            </label>
            <input
              type="url"
              placeholder="https://www.tiktok.com/@kesantika_unnes"
              value={schoolInfo.tiktokUrl || ""}
              onChange={(e) => onUpdateField("tiktokUrl", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </div>
  );
});
