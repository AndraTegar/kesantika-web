"use client";

import { memo } from "react";
import Link from "next/link";
import { ClipboardList, Plus, ExternalLink, Trash2 } from "lucide-react";
import { ProgramKerjaItem } from "@/lib/site-data";
import { smInputClass } from "../types";
import { showActionToast, confirmDelete } from "../swal";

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
          className="bg-[#BA9A58] hover:bg-[#503acc] text-white text-xs font-semibold px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer"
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
                  Nomor (01, 02...)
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

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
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

              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Path Foto Dokumentasi
                </label>
                <input
                  type="text"
                  placeholder="/images/progja/..."
                  value={prog.foto || ""}
                  onChange={(e) => updateProgja(idx, "foto", e.target.value)}
                  className={smInputClass}
                />
              </div>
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
