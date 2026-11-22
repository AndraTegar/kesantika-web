"use client";

import { memo } from "react";
import Link from "next/link";
import {
  BookOpen,
  Target,
  Plus,
  Trash2,
  ExternalLink,
  ListChecks,
} from "lucide-react";
import { ProfilData } from "@/lib/site-data";
import { inputClass, smInputClass } from "../types";
import { showActionToast, confirmDelete } from "../swal";

interface ProfilPanelProps {
  profil: ProfilData;
  onChange: (updated: ProfilData) => void;
}

export default memo(function ProfilPanel({
  profil,
  onChange,
}: ProfilPanelProps) {
  function updateField<K extends keyof ProfilData>(
    field: K,
    value: ProfilData[K],
  ) {
    onChange({ ...profil, [field]: value });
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
      {/* BAGIAN 1: KARTU IDENTITAS SINGKAT & LATAR BELAKANG */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-[#624bff]" />
            <h2 className="text-base font-bold text-[#212b36]">
              Informasi Umum & Latar Belakang Profil
            </h2>
          </div>
          <Link
            href="/profil"
            target="_blank"
            className="text-xs font-semibold text-[#624bff] hover:underline inline-flex items-center gap-1"
          >
            Lihat Halaman Profil
            <ExternalLink className="w-3 h-3" />
          </Link>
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
                Lokasi Sekretariat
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
              Paragraf Utama (Pembuka Latar Belakang)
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
                Paragraf Penjelas / Lanjutan ({profil.paragrafLanjutan.length})
              </label>
              <button
                type="button"
                onClick={addParagraf}
                className="bg-[#624bff] hover:bg-[#503acc] text-white text-xs font-semibold px-3 py-1.5 rounded-md inline-flex items-center gap-1 transition-colors cursor-pointer"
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
                  <span className="text-[11px] font-bold text-[#624bff]">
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
          <Target className="w-4 h-4 text-[#624bff]" />
          <h2 className="text-base font-bold text-[#212b36]">
            Visi & Misi Organisasi
          </h2>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-xs font-semibold text-[#212b36] mb-1.5">
              Visi Utama Organisasi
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
                <ListChecks className="w-4 h-4 text-[#624bff]" />
                <span className="text-xs font-bold text-[#212b36]">
                  Daftar Misi ({profil.misi.length} Poin)
                </span>
              </div>
              <button
                type="button"
                onClick={addMisi}
                className="bg-[#624bff] hover:bg-[#503acc] text-white text-xs font-semibold px-3 py-1.5 rounded-md inline-flex items-center gap-1 transition-colors cursor-pointer"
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
                  <span className="w-6 h-6 rounded-full bg-[#e0dcfe] text-[#624bff] text-xs font-bold flex items-center justify-center shrink-0 mt-1">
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
