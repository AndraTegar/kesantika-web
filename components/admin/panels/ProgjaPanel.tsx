"use client";

import { memo, useRef, useState } from "react";
import Link from "next/link";
import {
  ClipboardList,
  Plus,
  ExternalLink,
  Trash2,
  Upload,
  Loader2,
  ImageIcon,
  X,
} from "lucide-react";
import { ProgramKerjaItem } from "@/lib/site-data";
import { smInputClass } from "../types";
import { showActionToast, showErrorAlert, confirmDelete } from "../swal";
import { useAdmin } from "../AdminContext";

const MAX_FILE_SIZE = 500 * 1024; // 500 KB

interface PhotoUploadFieldProps {
  value: string;
  folder: string;
  csrfToken: string;
  onChange: (newUrl: string) => void;
}

function PhotoUploadField({
  value,
  folder,
  csrfToken,
  onChange,
}: PhotoUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    // 1. Validasi ekstensi .jpg & MIME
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

    // 2. Validasi ukuran maksimal 500 KB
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
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "X-CSRF-Token": csrfToken,
        },
        credentials: "same-origin",
        body: formData,
      });

      const rawText = await res.text();
      let result: { url?: string; error?: string } = {};

      try {
        result = JSON.parse(rawText);
      } catch {
        console.error("Respons server bukan JSON:", res.status, rawText);
        await showErrorAlert(
          `Error Server (${res.status})`,
          res.status === 404
            ? "Endpoint /api/upload tidak ditemukan. Cek file app/api/upload/route.ts."
            : "Server mengembalikan error HTML. Periksa terminal Next.js untuk detailnya.",
        );
        return;
      }

      if (!res.ok || !result.url) {
        await showErrorAlert(
          "Gagal Mengunggah Foto",
          result.error || `Gagal mengunggah dengan status ${res.status}.`,
        );
        return;
      }

      onChange(result.url);
      showActionToast(
        "Foto dokumentasi berhasil diunggah! Jangan lupa simpan.",
      );
    } catch (err) {
      console.error("Upload error:", err);
      await showErrorAlert(
        "Koneksi Gagal",
        err instanceof Error
          ? err.message
          : "Tidak dapat terhubung ke server saat mengunggah foto.",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      {/* Thumbnail Preview */}
      <div className="w-16 h-11 rounded-md bg-slate-100 border border-[#dfe3e8] overflow-hidden flex items-center justify-center shrink-0">
        {value ? (
          <img
            src={value}
            alt="Preview Dokumentasi"
            className="w-full h-full object-cover"
          />
        ) : (
          <ImageIcon className="w-4 h-4 text-slate-400" />
        )}
      </div>

      {/* Input File Tersembunyi */}
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,image/jpeg"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Tombol Upload & Hapus */}
      <div className="flex-1 min-w-0 flex items-center gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="bg-white hover:bg-slate-50 border border-[#dfe3e8] hover:border-[#BA9A58] disabled:opacity-50 text-[#212b36] text-xs font-semibold px-3 py-2 rounded-md inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer truncate"
        >
          {uploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 text-[#BA9A58] animate-spin shrink-0" />
              <span>Mengunggah...</span>
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5 text-[#BA9A58] shrink-0" />
              <span className="truncate">
                {value
                  ? "Ganti Foto Dokumentasi (.jpg)"
                  : "Upload Foto Dokumentasi (.jpg, maks 500 KB)"}
              </span>
            </>
          )}
        </button>

        {value && !uploading && (
          <button
            type="button"
            title="Hapus foto dokumentasi"
            onClick={() => onChange("")}
            className="p-2 rounded-md border border-[#dfe3e8] bg-white text-slate-400 hover:text-red-600 hover:border-red-200 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

interface ProgjaPanelProps {
  programKerja: ProgramKerjaItem[];
  onChange: (updated: ProgramKerjaItem[]) => void;
  onFocusModule: () => void;
}

export default memo(function ProgjaPanel({
  programKerja,
  onChange,
  onFocusModule,
}: ProgjaPanelProps) {
  const { csrfToken } = useAdmin();

  function updateProgja(
    index: number,
    field: keyof ProgramKerjaItem,
    value: string,
  ) {
    const updated = [...programKerja];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  }

  function addProgja() {
    onFocusModule();
    const nextNum = String(programKerja.length + 1).padStart(2, "0");
    onChange([
      ...programKerja,
      {
        nomor: nextNum,
        nama: "Program Kerja Baru",
        slug: `program-baru-${Date.now()}`,
        kategori: "Kegiatan",
        bidang: "Seluruh Fungsionaris",
        tanggal: "Segera Hadir",
        warna: "bg-[#971A17]",
        foto: "",
        deskripsi: "Tuliskan deskripsi lengkap program kerja di sini...",
      },
    ]);
    showActionToast(`Program Kerja #${nextNum} berhasil ditambahkan!`);
  }

  async function removeProgja(index: number) {
    const targetName = programKerja[index]?.nama || "Program Kerja ini";
    const confirmed = await confirmDelete(targetName);
    if (!confirmed) return;

    onChange(programKerja.filter((_, i) => i !== index));
    showActionToast(`Program "${targetName}" dihapus`, "info");
  }

  return (
    <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ClipboardList className="w-4 h-4 text-[#BA9A58]" />
          <h2 className="text-base font-bold text-[#212b36]">
            Manajemen Program Kerja ({programKerja.length} Program)
          </h2>
        </div>

        <button
          type="button"
          onClick={addProgja}
          className="bg-[#BA9A58] hover:bg-[#9e8042] text-white text-xs font-semibold px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Tambah Program
        </button>
      </div>

      <div className="p-6 space-y-4">
        {programKerja.map((prog, idx) => (
          <div
            key={idx}
            className="bg-[#f8fafc] rounded-lg p-4 sm:p-5 border border-[#dfe3e8] space-y-3"
          >
            <div className="flex items-center justify-between border-b border-[#dfe3e8] pb-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-[#BA9A58]">
                  Program #{prog.nomor} — {prog.nama}
                </span>
                <Link
                  href={`/progja/${prog.slug}`}
                  target="_blank"
                  className="text-[11px] font-semibold text-[#637381] hover:text-[#BA9A58] inline-flex items-center gap-1"
                >
                  (/progja/{prog.slug}) <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <button
                type="button"
                onClick={() => removeProgja(idx)}
                className="text-red-600 hover:text-red-800 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Nomor
                </label>
                <input
                  type="text"
                  value={prog.nomor}
                  onChange={(e) => updateProgja(idx, "nomor", e.target.value)}
                  className={smInputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Nama Program Kerja
                </label>
                <input
                  type="text"
                  value={prog.nama}
                  onChange={(e) => updateProgja(idx, "nama", e.target.value)}
                  className={smInputClass}
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Slug URL (Tanpa Spasi)
                </label>
                <input
                  type="text"
                  value={prog.slug}
                  onChange={(e) => updateProgja(idx, "slug", e.target.value)}
                  className={`${smInputClass} font-mono`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Kategori
                </label>
                <input
                  type="text"
                  value={prog.kategori}
                  onChange={(e) =>
                    updateProgja(idx, "kategori", e.target.value)
                  }
                  className={smInputClass}
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Bidang Penanggung Jawab
                </label>
                <input
                  type="text"
                  value={prog.bidang}
                  onChange={(e) => updateProgja(idx, "bidang", e.target.value)}
                  className={smInputClass}
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Waktu Pelaksanaan
                </label>
                <input
                  type="text"
                  value={prog.tanggal}
                  onChange={(e) => updateProgja(idx, "tanggal", e.target.value)}
                  className={smInputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#637381] mb-1.5">
                Foto Dokumentasi Program Kerja
              </label>
              <PhotoUploadField
                value={prog.foto || ""}
                folder="progja"
                csrfToken={csrfToken}
                onChange={(url) => updateProgja(idx, "foto", url)}
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                Deskripsi Program Kerja
              </label>
              <textarea
                rows={2}
                value={prog.deskripsi}
                onChange={(e) => updateProgja(idx, "deskripsi", e.target.value)}
                className={smInputClass}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
