"use client";

import { memo, useRef, useState } from "react";
import Link from "next/link";
import {
  Home,
  ExternalLink,
  Upload,
  Loader2,
  RotateCcw,
  ArrowUpRight,
  MousePointerClick,
} from "lucide-react";
import { HomeHeroData, SiteData } from "@/lib/site-data";
import { inputClass } from "../types";
import { showActionToast, showErrorAlert } from "../swal";
import { useAdmin } from "../AdminContext";

const MAX_FILE_SIZE = 500 * 1024; // 500 KB
const DEFAULT_HERO_BG = "/images/utama-background.jpeg";

interface HomeHeroPanelProps {
  homeHero: HomeHeroData;
  schoolInfo: SiteData["schoolInfo"];
  onChange: (updated: HomeHeroData) => void;
}

export default memo(function HomeHeroPanel({
  homeHero,
  schoolInfo,
  onChange,
}: HomeHeroPanelProps) {
  const { csrfToken } = useAdmin();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  function updateField<K extends keyof HomeHeroData>(
    field: K,
    value: HomeHeroData[K],
  ) {
    onChange({ ...homeHero, [field]: value });
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (
      !file.name.toLowerCase().endsWith(".jpg") ||
      file.type !== "image/jpeg"
    ) {
      await showErrorAlert(
        "Format File Tidak Valid",
        "Hanya file gambar berekstensi .jpg yang diperbolehkan.",
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      const sizeKb = Math.round(file.size / 1024);
      await showErrorAlert(
        "Ukuran File Terlalu Besar",
        `Ukuran file Anda ${sizeKb} KB. Batas maksimal yang diperbolehkan adalah 500 KB.`,
      );
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "hero-home");

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "X-CSRF-Token": csrfToken,
        },
        credentials: "same-origin",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || !result.url) {
        await showErrorAlert(
          "Gagal Mengunggah Gambar",
          result.error || "Terjadi kesalahan saat mengunggah gambar.",
        );
        return;
      }

      updateField("backgroundImage", result.url);
      showActionToast(
        "Background Hero Beranda berhasil diunggah! Jangan lupa simpan.",
      );
    } catch {
      await showErrorAlert(
        "Koneksi Gagal",
        "Tidak dapat terhubung ke server saat mengunggah gambar.",
      );
    } finally {
      setUploading(false);
    }
  }

  const previewTitle = homeHero.title || "Selamat Datang di";
  const previewHighlight = homeHero.highlight || schoolInfo.name;
  const previewSubtitle = homeHero.subtitle || schoolInfo.tagline;
  const previewBg = homeHero.backgroundImage || DEFAULT_HERO_BG;

  return (
    <div className="space-y-6">
      {/* BAGIAN 1: PREVIEW & BACKGROUND HERO */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Home className="w-4 h-4 text-[#BA9A58]" />
            <h2 className="text-base font-bold text-[#212b36]">
              Tampilan Hero Beranda (Preview)
            </h2>
          </div>
          <Link
            href="/"
            target="_blank"
            className="text-xs font-semibold text-[#BA9A58] hover:underline inline-flex items-center gap-1"
          >
            Lihat Beranda Publik
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>

        <div className="p-6 space-y-5">
          {/* Live Preview Banner Hero Home */}
          <div className="relative rounded-2xl overflow-hidden bg-[#101820] text-white p-6 sm:p-10 min-h-[240px] flex flex-col justify-center border border-[#dfe3e8]">
            {previewBg && (
              <img
                src={previewBg}
                alt="Preview Hero Beranda"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/80 to-[#101820]/40" />
            <div className="relative z-10 max-w-2xl space-y-3">
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-white/60">
                Live Preview Hero Beranda
              </span>
              <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {previewTitle}{" "}
                <span className="text-[#BB9E5F]">{previewHighlight}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl">
                {previewSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {homeHero.primaryBtnText && (
                  <span className="bg-[#971A17] text-white text-xs font-bold px-4 py-2 rounded-full inline-flex items-center gap-1.5">
                    {homeHero.primaryBtnText}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                )}
                {homeHero.secondaryBtnText && (
                  <span className="bg-white/15 border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full">
                    {homeHero.secondaryBtnText}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Tombol Upload Background */}
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,image/jpeg"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#BA9A58] hover:bg-[#9e8042] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Mengunggah...</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Background Hero (.jpg, maks 500 KB)</span>
                </>
              )}
            </button>

            {homeHero.backgroundImage !== DEFAULT_HERO_BG && (
              <button
                type="button"
                onClick={() => {
                  updateField("backgroundImage", DEFAULT_HERO_BG);
                  showActionToast(
                    "Background dikembalikan ke gambar bawaan",
                    "info",
                  );
                }}
                className="bg-[#f1f5f9] hover:bg-slate-200 text-[#637381] text-xs font-semibold px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Gambar Default</span>
              </button>
            )}
          </div>

          {/* Teks Judul & Subjudul */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#dfe3e8]">
            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Teks Awal Judul (Warna Putih)
              </label>
              <input
                type="text"
                placeholder="Contoh: Selamat Datang di"
                value={homeHero.title || ""}
                onChange={(e) => updateField("title", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Teks Sorotan (Warna Emas)
              </label>
              <input
                type="text"
                placeholder={`Default: ${schoolInfo.name}`}
                value={homeHero.highlight || ""}
                onChange={(e) => updateField("highlight", e.target.value)}
                className={inputClass}
              />
              <p className="text-[11px] text-[#637381] mt-1">
                Kosongkan jika ingin tetap mengikuti Nama Organisasi di
                Identitas.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Deskripsi / Subjudul Hero
            </label>
            <textarea
              rows={2}
              placeholder={`Default: ${schoolInfo.tagline}`}
              value={homeHero.subtitle || ""}
              onChange={(e) => updateField("subtitle", e.target.value)}
              className={inputClass}
            />
            <p className="text-[11px] text-[#637381] mt-1">
              Kosongkan jika ingin tetap mengikuti Tagline Organisasi.
            </p>
          </div>
        </div>
      </div>

      {/* BAGIAN 2: PENGATURAN TOMBOL CTA */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center gap-2.5">
          <MousePointerClick className="w-4 h-4 text-[#BA9A58]" />
          <h2 className="text-base font-bold text-[#212b36]">
            Tombol Aksi Beranda
          </h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Label Tombol Utama (Merah)
              </label>
              <input
                type="text"
                placeholder="Contoh: Daftar Sekarang"
                value={homeHero.primaryBtnText || ""}
                onChange={(e) => updateField("primaryBtnText", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Link Tujuan Tombol Utama
              </label>
              <input
                type="text"
                placeholder="Contoh: /kontak atau https://..."
                value={homeHero.primaryBtnUrl || ""}
                onChange={(e) => updateField("primaryBtnUrl", e.target.value)}
                className={`${inputClass} font-mono text-xs`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#dfe3e8]">
            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Label Tombol Kedua (Transparan)
              </label>
              <input
                type="text"
                placeholder="Contoh: Tentang Kami"
                value={homeHero.secondaryBtnText || ""}
                onChange={(e) =>
                  updateField("secondaryBtnText", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Link Tujuan Tombol Kedua
              </label>
              <input
                type="text"
                placeholder="Contoh: /profil"
                value={homeHero.secondaryBtnUrl || ""}
                onChange={(e) => updateField("secondaryBtnUrl", e.target.value)}
                className={`${inputClass} font-mono text-xs`}
              />
            </div>
          </div>
          <p className="text-[11px] text-[#637381]">
            Kosongkan label tombol jika ingin menyembunyikan tombol tersebut
            dari Hero Beranda.
          </p>
        </div>
      </div>
    </div>
  );
});
