"use client";

import { memo, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Target,
  Plus,
  Trash2,
  ExternalLink,
  ListChecks,
  ImageIcon,
  Upload,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { ProfilData } from "@/lib/site-data";
import { inputClass, smInputClass } from "../types";
import { showActionToast, showErrorAlert, confirmDelete } from "../swal";
import { useAdmin } from "../AdminContext";

const MAX_FILE_SIZE = 500 * 1024; // 500 KB
const DEFAULT_HERO_IMAGE = "/images/utama-background.jpeg";

interface ProfilPanelProps {
  profil: ProfilData;
  onChange: (updated: ProfilData) => void;
}

export default memo(function ProfilPanel({
  profil,
  onChange,
}: ProfilPanelProps) {
  const { csrfToken } = useAdmin();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingHero, setUploadingHero] = useState(false);

  function updateField<K extends keyof ProfilData>(
    field: K,
    value: ProfilData[K],
  ) {
    onChange({ ...profil, [field]: value });
  }

  // --- HANDLER UPLOAD BACKGROUND HERO (.jpg, maks 500 KB) ---
  async function handleHeroImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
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

    setUploadingHero(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "hero-profil");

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
          result.error || "Terjadi kesalahan saat mengunggah gambar hero.",
        );
        return;
      }

      updateField("heroImage", result.url);
      showActionToast(
        "Gambar hero berhasil diunggah! Jangan lupa klik Simpan.",
      );
    } catch {
      await showErrorAlert(
        "Koneksi Gagal",
        "Tidak dapat terhubung ke server saat mengunggah gambar.",
      );
    } finally {
      setUploadingHero(false);
    }
  }

  // --- HANDLER PARAGRAF LANJUTAN ---
  function updateParagraf(index: number, value: string) {
    const updated = [...profil.paragrafLanjutan];
    updated[index] = value;
    updateField("paragrafLanjutan", updated);
  }

  function addParagraf() {
    updateField("paragrafLanjutan", [
      ...profil.paragrafLanjutan,
      "Tuliskan paragraf lanjutan mengenai perjalanan atau kegiatan organisasi di sini...",
    ]);
    showActionToast("Paragraf baru ditambahkan!");
  }

  async function removeParagraf(index: number) {
    const confirmed = await confirmDelete(`Paragraf Lanjutan #${index + 1}`);
    if (!confirmed) return;

    updateField(
      "paragrafLanjutan",
      profil.paragrafLanjutan.filter((_, i) => i !== index),
    );
    showActionToast(`Paragraf #${index + 1} dihapus`, "info");
  }

  // --- HANDLER DAFTAR MISI ---
  function updateMisi(index: number, value: string) {
    const updated = [...profil.misi];
    updated[index] = value;
    updateField("misi", updated);
  }

  function addMisi() {
    updateField("misi", [...profil.misi, "Tuliskan poin misi baru..."]);
    showActionToast("Poin misi baru ditambahkan!");
  }

  async function removeMisi(index: number) {
    const confirmed = await confirmDelete(`Poin Misi #${index + 1}`);
    if (!confirmed) return;

    updateField(
      "misi",
      profil.misi.filter((_, i) => i !== index),
    );
    showActionToast(`Misi #${index + 1} dihapus`, "info");
  }

  return (
    <div className="space-y-6">
      {/* BAGIAN 0: PENGATURAN HERO SECTION PROFIL */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ImageIcon className="w-4 h-4 text-[#BA9A58]" />
            <h2 className="text-base font-bold text-[#212b36]">
              Tampilan Hero Halaman Profil
            </h2>
          </div>
          <Link
            href="/profil"
            target="_blank"
            className="text-xs font-semibold text-[#BA9A58] hover:underline inline-flex items-center gap-1"
          >
            Lihat Halaman Profil
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>

        <div className="p-6 space-y-5">
          {/* Live Preview Banner Hero */}
          <div className="relative rounded-xl overflow-hidden bg-[#101820] text-white p-6 sm:p-8 min-h-[180px] flex flex-col justify-center border border-[#dfe3e8]">
            {profil.heroImage && (
              <img
                src={profil.heroImage}
                alt="Preview Hero Profil"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/80 to-[#101820]/40" />
            <div className="relative z-10 max-w-xl space-y-2">
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-white/60">
                Live Preview Hero
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                {profil.heroTitle || "Tentang"}{" "}
                <span className="text-[#BB9E5F]">
                  {profil.heroHighlight || profil.nama}
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-2">
                {profil.heroSubtitle || "Deskripsi hero akan tampil di sini."}
              </p>
            </div>
          </div>

          {/* Upload Gambar Latar Belakang */}
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,image/jpeg"
              onChange={handleHeroImageUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploadingHero}
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#BA9A58] hover:bg-[#9e8042] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {uploadingHero ? (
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

            {profil.heroImage !== DEFAULT_HERO_IMAGE && (
              <button
                type="button"
                onClick={() => {
                  updateField("heroImage", DEFAULT_HERO_IMAGE);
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

          {/* Input Teks Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Judul Utama
              </label>
              <input
                type="text"
                placeholder="Contoh: Tentang"
                value={profil.heroTitle || ""}
                onChange={(e) => updateField("heroTitle", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Teks Sorotan
              </label>
              <input
                type="text"
                placeholder="Kosongkan untuk mengikuti Nama Singkat"
                value={profil.heroHighlight || ""}
                onChange={(e) => updateField("heroHighlight", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Deskripsi Singkat
            </label>
            <textarea
              rows={2}
              placeholder="Kosongkan untuk mengikuti Tagline Organisasi"
              value={profil.heroSubtitle || ""}
              onChange={(e) => updateField("heroSubtitle", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* BAGIAN 1: KARTU IDENTITAS SINGKAT & LATAR BELAKANG */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center gap-2.5">
          <BookOpen className="w-4 h-4 text-[#BA9A58]" />
          <h2 className="text-base font-bold text-[#212b36]">
            Informasi Umum & Latar Belakang Profil
          </h2>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Nama di Halaman Profil
              </label>
              <input
                type="text"
                value={profil.nama}
                onChange={(e) => updateField("nama", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Tahun Berdiri
              </label>
              <input
                type="text"
                value={profil.tahunBerdiri}
                onChange={(e) => updateField("tahunBerdiri", e.target.value)}
                placeholder="Contoh: 2018"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Naungan Institusi
              </label>
              <input
                type="text"
                value={profil.institusi}
                onChange={(e) => updateField("institusi", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
                Lokasi
              </label>
              <input
                type="text"
                value={profil.lokasi}
                onChange={(e) => updateField("lokasi", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#dfe3e8]">
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Paragraf Utama
            </label>
            <textarea
              rows={3}
              value={profil.paragrafUtama}
              onChange={(e) => updateField("paragrafUtama", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Paragraf Lanjutan Dinamis */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#212b36]">
                Paragraf Lanjutan ({profil.paragrafLanjutan.length})
              </label>
              <button
                type="button"
                onClick={addParagraf}
                className="bg-[#BA9A58] hover:bg-[#9e8042] text-white text-xs font-semibold px-3 py-1.5 rounded-md inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Paragraf
              </button>
            </div>

            {profil.paragrafLanjutan.map((paragraf, idx) => (
              <div
                key={idx}
                className="bg-[#f8fafc] p-3.5 rounded-lg border border-[#dfe3e8] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#BA9A58]">
                    Paragraf #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeParagraf(idx)}
                    className="text-red-600 hover:text-red-800 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={paragraf}
                  onChange={(e) => updateParagraf(idx, e.target.value)}
                  className={smInputClass}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BAGIAN 2: VISI & MISI ORGANISASI */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center gap-2.5">
          <Target className="w-4 h-4 text-[#BA9A58]" />
          <h2 className="text-base font-bold text-[#212b36]">
            Visi & Misi Organisasi
          </h2>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Visi Organisasi
            </label>
            <textarea
              rows={3}
              value={profil.visi}
              onChange={(e) => updateField("visi", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="pt-4 border-t border-[#dfe3e8] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-[#BA9A58]" />
                <span className="text-xs font-bold text-[#212b36]">
                  Daftar Misi ({profil.misi.length} Poin)
                </span>
              </div>
              <button
                type="button"
                onClick={addMisi}
                className="bg-[#BA9A58] hover:bg-[#9e8042] text-white text-xs font-semibold px-3 py-1.5 rounded-md inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Misi
              </button>
            </div>

            <div className="space-y-3">
              {profil.misi.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#f8fafc] p-3.5 rounded-lg border border-[#dfe3e8] flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#f7f1e3] text-[#BA9A58] text-xs font-bold flex items-center justify-center shrink-0 mt-1">
                    {idx + 1}
                  </span>
                  <textarea
                    rows={2}
                    value={item}
                    onChange={(e) => updateMisi(idx, e.target.value)}
                    className={`flex-1 ${smInputClass}`}
                  />
                  <button
                    type="button"
                    onClick={() => removeMisi(idx)}
                    title="Hapus misi"
                    className="text-red-500 hover:text-red-700 p-1.5 rounded-md hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
