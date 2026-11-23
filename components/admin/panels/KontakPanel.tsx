"use client";

import { memo } from "react";
import { Phone } from "lucide-react";
import { SiteData } from "@/lib/site-data";
import { inputClass } from "../types";

interface KontakPanelProps {
  schoolInfo: SiteData["schoolInfo"];
  onUpdateField: (field: keyof SiteData["schoolInfo"], value: string) => void;
}

function extractMapsEmbedSrc(input: string): string {
  const match = input.trim().match(/src=["']([^"']+)["']/i);
  return match ? match[1] : input;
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
          Informasi Kontak, Jam Operasional & Lokasi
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
              placeholder="+62 812-3456-7890 (Humas)"
              value={schoolInfo.phone || ""}
              onChange={(e) => onUpdateField("phone", e.target.value)}
              className={inputClass}
            />
            <p className="text-[11px] text-[#637381] mt-1">
              Otomatis dikonversi ke tautan <code>wa.me</code> untuk tombol &
              formulir pesan.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Alamat Email Resmi
            </label>
            <input
              type="email"
              value={schoolInfo.email || ""}
              onChange={(e) => onUpdateField("email", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Jam Operasional Humas
            </label>
            <input
              type="text"
              placeholder="Senin – Jumat, 08.00 – 16.00 WIB"
              value={schoolInfo.operatingHours || ""}
              onChange={(e) => onUpdateField("operatingHours", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Link Buka Google Maps
            </label>
            <input
              type="url"
              placeholder="https://maps.google.com/?q=..."
              value={schoolInfo.googleMapsUrl || ""}
              onChange={(e) => onUpdateField("googleMapsUrl", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
            Alamat Lengkap Sekretariat
          </label>
          <textarea
            rows={2}
            value={schoolInfo.address || ""}
            onChange={(e) => onUpdateField("address", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
            URL Embed Peta Google Maps
          </label>
          <input
            type="text"
            placeholder="Tempel URL embed atau kode <iframe> dari Google Maps"
            value={schoolInfo.googleMapsEmbed || ""}
            onChange={(e) =>
              onUpdateField(
                "googleMapsEmbed",
                extractMapsEmbedSrc(e.target.value),
              )
            }
            className={`${inputClass} font-mono text-xs`}
          />
          <p className="text-[11px] text-[#637381] mt-1">
            Tips: Di Google Maps klik Bagikan &rarr; Sematkan peta &rarr; Salin
            HTML, lalu tempel langsung di sini.
          </p>
        </div>
      </div>
    </div>
  );
});
