"use client";

import { memo, useRef, useState } from "react";
import Link from "next/link";
import {
  Users,
  ExternalLink,
  Plus,
  Trash2,
  Upload,
  Loader2,
  ImageIcon,
  X,
} from "lucide-react";
import { SiteData, Person } from "@/lib/site-data";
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
    // Reset value input agar file yang sama tetap bisa dipilih ulang jika perlu
    e.target.value = "";
    if (!file) return;

    // 1. Validasi ekstensi .jpg di sisi klien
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

      const result = await res.json();

      if (!res.ok || !result.url) {
        await showErrorAlert(
          "Gagal Mengunggah Foto",
          result.error || "Terjadi kesalahan saat mengunggah foto.",
        );
        return;
      }

      onChange(result.url);
      showActionToast("Foto berhasil diunggah! Jangan lupa klik Simpan.");
    } catch {
      await showErrorAlert(
        "Koneksi Gagal",
        "Tidak dapat terhubung ke server saat mengunggah foto.",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex items-center gap-2.5 pt-1">
      {/* Preview Thumbnail */}
      <div className="w-10 h-10 rounded-md bg-slate-100 border border-[#dfe3e8] overflow-hidden flex items-center justify-center shrink-0">
        {value ? (
          <img
            src={value}
            alt="Preview"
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

      {/* Tombol Upload & Info */}
      <div className="flex-1 min-w-0 flex items-center gap-1.5">
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex-1 bg-white hover:bg-slate-50 border border-[#dfe3e8] hover:border-[#BA9A58] disabled:opacity-50 text-[#212b36] text-[11px] font-semibold px-2.5 py-1.5 rounded-md inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer truncate"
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
                {value ? "Ganti Foto (.jpg)" : "Upload Foto (.jpg, max 500KB)"}
              </span>
            </>
          )}
        </button>

        {value && !uploading && (
          <button
            type="button"
            title="Hapus foto"
            onClick={() => onChange("")}
            className="p-1.5 rounded-md border border-[#dfe3e8] bg-white text-slate-400 hover:text-red-600 hover:border-red-200 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

interface FungsionarisPanelProps {
  fungsionaris: SiteData["fungsionaris"];
  activeDeptIndex: number;
  setActiveDeptIndex: (idx: number) => void;
  onChange: (updated: SiteData["fungsionaris"]) => void;
}

export default memo(function FungsionarisPanel({
  fungsionaris,
  activeDeptIndex,
  setActiveDeptIndex,
  onChange,
}: FungsionarisPanelProps) {
  const { csrfToken } = useAdmin();

  function updatePersonList(
    group: "bph" | "sekretaris" | "bendahara",
    index: number,
    field: keyof Person,
    value: string,
  ) {
    const list = [...fungsionaris[group]];
    list[index] = { ...list[index], [field]: value };
    onChange({ ...fungsionaris, [group]: list });
  }

  function addPersonToList(
    group: "bph" | "sekretaris" | "bendahara",
    defaultRole: string,
  ) {
    onChange({
      ...fungsionaris,
      [group]: [
        ...fungsionaris[group],
        {
          nama: "Nama Pengurus",
          jabatan: defaultRole,
          inisial: "A",
          foto: "",
        },
      ],
    });
    showActionToast(`${defaultRole} baru ditambahkan. Jangan lupa simpan!`);
  }

  async function removePersonFromList(
    group: "bph" | "sekretaris" | "bendahara",
    index: number,
  ) {
    const targetName = fungsionaris[group][index]?.nama || "Pengurus ini";
    const confirmed = await confirmDelete(targetName);
    if (!confirmed) return;

    onChange({
      ...fungsionaris,
      [group]: fungsionaris[group].filter((_, i) => i !== index),
    });
    showActionToast(`${targetName} dihapus dari daftar`, "info");
  }

  function updateDeptInfo(
    deptIdx: number,
    field: "nama" | "deskripsi" | "warna",
    value: string,
  ) {
    const divisi = [...fungsionaris.divisi];
    divisi[deptIdx] = { ...divisi[deptIdx], [field]: value };
    onChange({ ...fungsionaris, divisi });
  }

  function updateDeptLeader(
    deptIdx: number,
    leaderType: "kadep" | "wakadep",
    field: keyof Person,
    value: string,
  ) {
    const divisi = [...fungsionaris.divisi];
    divisi[deptIdx] = {
      ...divisi[deptIdx],
      [leaderType]: { ...divisi[deptIdx][leaderType], [field]: value },
    };
    onChange({ ...fungsionaris, divisi });
  }

  function updateDeptStaff(
    deptIdx: number,
    staffIdx: number,
    field: keyof Person,
    value: string,
  ) {
    const divisi = [...fungsionaris.divisi];
    const staf = [...divisi[deptIdx].staf];
    staf[staffIdx] = { ...staf[staffIdx], [field]: value };
    divisi[deptIdx] = { ...divisi[deptIdx], staf };
    onChange({ ...fungsionaris, divisi });
  }

  function addDeptStaff(deptIdx: number) {
    const divisi = [...fungsionaris.divisi];
    divisi[deptIdx] = {
      ...divisi[deptIdx],
      staf: [
        ...divisi[deptIdx].staf,
        {
          nama: "Nama Staff Baru",
          jabatan: "Staff Departemen",
          inisial: "S",
          foto: "",
        },
      ],
    };
    onChange({ ...fungsionaris, divisi });
    showActionToast(`Staff baru ditambahkan ke ${divisi[deptIdx].nama}`);
  }

  async function removeDeptStaff(deptIdx: number, staffIdx: number) {
    const targetName =
      fungsionaris.divisi[deptIdx]?.staf[staffIdx]?.nama || "Staff ini";
    const confirmed = await confirmDelete(targetName);
    if (!confirmed) return;

    const divisi = [...fungsionaris.divisi];
    divisi[deptIdx] = {
      ...divisi[deptIdx],
      staf: divisi[deptIdx].staf.filter((_, i) => i !== staffIdx),
    };
    onChange({ ...fungsionaris, divisi });
    showActionToast(`${targetName} dihapus dari departemen`, "info");
  }

  const currentDept = fungsionaris.divisi[activeDeptIndex];

  return (
    <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-[#dfe3e8] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Users className="w-4 h-4 text-[#BA9A58]" />
          <h2 className="text-base font-bold text-[#212b36]">
            Manajemen Fungsionaris & Departemen
          </h2>
        </div>
        <Link
          href="/fungsionaris"
          target="_blank"
          className="text-xs font-semibold text-[#BA9A58] hover:underline inline-flex items-center gap-1"
        >
          Lihat Halaman Fungsionaris
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      <div className="p-6 space-y-8">
        {/* A. BPH INTI */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#637381]">
              A. Pimpinan Organisasi (Ketua & Wakil Ketua Umum)
            </h3>
            <button
              type="button"
              onClick={() => addPersonToList("bph", "Pengurus Inti")}
              className="text-xs font-semibold bg-[#BA9A58] hover:bg-[#9e8042] text-white px-3 py-1.5 rounded-md inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah BPH
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fungsionaris.bph.map((person, idx) => (
              <div
                key={idx}
                className="bg-[#f8fafc] p-4 rounded-lg border border-[#dfe3e8] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#BA9A58]">
                    {person.jabatan}
                  </span>
                  <button
                    type="button"
                    onClick={() => removePersonFromList("bph", idx)}
                    className="text-red-600 hover:text-red-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    placeholder="Nama Lengkap"
                    value={person.nama}
                    onChange={(e) =>
                      updatePersonList("bph", idx, "nama", e.target.value)
                    }
                    className={`${smInputClass} sm:col-span-2`}
                  />
                  <input
                    type="text"
                    placeholder="Inisial"
                    value={person.inisial}
                    onChange={(e) =>
                      updatePersonList("bph", idx, "inisial", e.target.value)
                    }
                    className={smInputClass}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Jabatan"
                  value={person.jabatan}
                  onChange={(e) =>
                    updatePersonList("bph", idx, "jabatan", e.target.value)
                  }
                  className={smInputClass}
                />
                <PhotoUploadField
                  value={person.foto || ""}
                  folder="ph"
                  csrfToken={csrfToken}
                  onChange={(url) => updatePersonList("bph", idx, "foto", url)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* B. SEKRETARIS & BENDAHARA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#dfe3e8]">
          {/* Sekretaris */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#637381]">
                B. Kesekretariatan ({fungsionaris.sekretaris.length})
              </h3>
              <button
                type="button"
                onClick={() => addPersonToList("sekretaris", "Sekretaris")}
                className="text-xs font-semibold bg-[#BA9A58] hover:bg-[#9e8042] text-white px-2.5 py-1 rounded-md inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3" /> Tambah
              </button>
            </div>
            {fungsionaris.sekretaris.map((sec, idx) => (
              <div
                key={idx}
                className="bg-[#f8fafc] p-3.5 rounded-lg border border-[#dfe3e8] space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-bold text-[#BA9A58]">
                    {sec.jabatan}
                  </span>
                  <button
                    type="button"
                    onClick={() => removePersonFromList("sekretaris", idx)}
                    className="text-red-600 text-[11px] font-semibold cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={sec.nama}
                    placeholder="Nama"
                    onChange={(e) =>
                      updatePersonList(
                        "sekretaris",
                        idx,
                        "nama",
                        e.target.value,
                      )
                    }
                    className={`col-span-2 ${smInputClass}`}
                  />
                  <input
                    type="text"
                    value={sec.inisial}
                    placeholder="Inisial"
                    onChange={(e) =>
                      updatePersonList(
                        "sekretaris",
                        idx,
                        "inisial",
                        e.target.value,
                      )
                    }
                    className={smInputClass}
                  />
                </div>
                <input
                  type="text"
                  value={sec.jabatan}
                  placeholder="Jabatan"
                  onChange={(e) =>
                    updatePersonList(
                      "sekretaris",
                      idx,
                      "jabatan",
                      e.target.value,
                    )
                  }
                  className={smInputClass}
                />
                <PhotoUploadField
                  value={sec.foto || ""}
                  folder="sekretaris"
                  csrfToken={csrfToken}
                  onChange={(url) =>
                    updatePersonList("sekretaris", idx, "foto", url)
                  }
                />
              </div>
            ))}
          </div>

          {/* Bendahara */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#637381]">
                C. Kebendaharaan ({fungsionaris.bendahara.length})
              </h3>
              <button
                type="button"
                onClick={() => addPersonToList("bendahara", "Bendahara")}
                className="text-xs font-semibold bg-[#BA9A58] hover:bg-[#9e8042] text-white px-2.5 py-1 rounded-md inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3" /> Tambah
              </button>
            </div>
            {fungsionaris.bendahara.map((ben, idx) => (
              <div
                key={idx}
                className="bg-[#f8fafc] p-3.5 rounded-lg border border-[#dfe3e8] space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-bold text-[#BA9A58]">
                    {ben.jabatan}
                  </span>
                  <button
                    type="button"
                    onClick={() => removePersonFromList("bendahara", idx)}
                    className="text-red-600 text-[11px] font-semibold cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={ben.nama}
                    placeholder="Nama"
                    onChange={(e) =>
                      updatePersonList("bendahara", idx, "nama", e.target.value)
                    }
                    className={`col-span-2 ${smInputClass}`}
                  />
                  <input
                    type="text"
                    value={ben.inisial}
                    placeholder="Inisial"
                    onChange={(e) =>
                      updatePersonList(
                        "bendahara",
                        idx,
                        "inisial",
                        e.target.value,
                      )
                    }
                    className={smInputClass}
                  />
                </div>
                <input
                  type="text"
                  value={ben.jabatan}
                  placeholder="Jabatan"
                  onChange={(e) =>
                    updatePersonList(
                      "bendahara",
                      idx,
                      "jabatan",
                      e.target.value,
                    )
                  }
                  className={smInputClass}
                />
                <PhotoUploadField
                  value={ben.foto || ""}
                  folder="bendahara"
                  csrfToken={csrfToken}
                  onChange={(url) =>
                    updatePersonList("bendahara", idx, "foto", url)
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* D. 6 DEPARTEMEN / DIVISI */}
        <div className="pt-6 border-t border-[#dfe3e8] space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#637381]">
            D. Pengaturan Departemen / Divisi (Pilih Tab Departemen)
          </h3>

          <div className="flex flex-wrap gap-2">
            {fungsionaris.divisi.map((dept, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveDeptIndex(idx)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  activeDeptIndex === idx
                    ? "bg-[#BA9A58] text-white shadow-2xs"
                    : "bg-[#f1f5f9] text-[#637381] hover:text-[#212b36]"
                }`}
              >
                0{idx + 1}. {dept.nama} ({dept.staf.length} Staff)
              </button>
            ))}
          </div>

          {currentDept && (
            <div className="bg-[#f8fafc] p-5 rounded-lg border border-[#dfe3e8] space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                    Nama Departemen
                  </label>
                  <input
                    type="text"
                    value={currentDept.nama}
                    onChange={(e) =>
                      updateDeptInfo(activeDeptIndex, "nama", e.target.value)
                    }
                    className={smInputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                    Deskripsi Singkat Departemen
                  </label>
                  <input
                    type="text"
                    value={currentDept.deskripsi}
                    onChange={(e) =>
                      updateDeptInfo(
                        activeDeptIndex,
                        "deskripsi",
                        e.target.value,
                      )
                    }
                    className={smInputClass}
                  />
                </div>
              </div>

              {/* Kadep & Wakadep */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(["kadep", "wakadep"] as const).map((roleKey) => {
                  const leader = currentDept[roleKey];
                  return (
                    <div
                      key={roleKey}
                      className="bg-white p-3.5 rounded-lg border border-[#dfe3e8] space-y-2"
                    >
                      <span className="text-[11px] font-bold uppercase text-[#BA9A58]">
                        {roleKey === "kadep"
                          ? "Kepala Departemen"
                          : "Wakil Kepala Departemen"}
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={leader.nama}
                          placeholder="Nama"
                          onChange={(e) =>
                            updateDeptLeader(
                              activeDeptIndex,
                              roleKey,
                              "nama",
                              e.target.value,
                            )
                          }
                          className={`col-span-2 ${smInputClass}`}
                        />
                        <input
                          type="text"
                          value={leader.inisial}
                          placeholder="Inisial"
                          onChange={(e) =>
                            updateDeptLeader(
                              activeDeptIndex,
                              roleKey,
                              "inisial",
                              e.target.value,
                            )
                          }
                          className={smInputClass}
                        />
                      </div>
                      <PhotoUploadField
                        value={leader.foto || ""}
                        folder={currentDept.nama}
                        csrfToken={csrfToken}
                        onChange={(url) =>
                          updateDeptLeader(
                            activeDeptIndex,
                            roleKey,
                            "foto",
                            url,
                          )
                        }
                      />
                    </div>
                  );
                })}
              </div>

              {/* Daftar Staff */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#212b36]">
                    Daftar Staff {currentDept.nama} ({currentDept.staf.length}{" "}
                    Orang)
                  </span>
                  <button
                    type="button"
                    onClick={() => addDeptStaff(activeDeptIndex)}
                    className="bg-[#BA9A58] hover:bg-[#9e8042] text-white text-xs font-semibold px-3 py-1.5 rounded-md inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Staff
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentDept.staf.map((staf, sIdx) => (
                    <div
                      key={sIdx}
                      className="bg-white p-3 rounded-lg border border-[#dfe3e8] space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-semibold text-[#637381]">
                          Staff #{sIdx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeDeptStaff(activeDeptIndex, sIdx)}
                          className="text-red-600 text-[11px] font-semibold cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={staf.nama}
                          placeholder="Nama Staff"
                          onChange={(e) =>
                            updateDeptStaff(
                              activeDeptIndex,
                              sIdx,
                              "nama",
                              e.target.value,
                            )
                          }
                          className={`col-span-2 ${smInputClass}`}
                        />
                        <input
                          type="text"
                          value={staf.inisial}
                          placeholder="Inisial"
                          onChange={(e) =>
                            updateDeptStaff(
                              activeDeptIndex,
                              sIdx,
                              "inisial",
                              e.target.value,
                            )
                          }
                          className={smInputClass}
                        />
                      </div>
                      <input
                        type="text"
                        value={staf.jabatan}
                        placeholder="Jabatan"
                        onChange={(e) =>
                          updateDeptStaff(
                            activeDeptIndex,
                            sIdx,
                            "jabatan",
                            e.target.value,
                          )
                        }
                        className={smInputClass}
                      />
                      <PhotoUploadField
                        value={staf.foto || ""}
                        folder={currentDept.nama}
                        csrfToken={csrfToken}
                        onChange={(url) =>
                          updateDeptStaff(activeDeptIndex, sIdx, "foto", url)
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
