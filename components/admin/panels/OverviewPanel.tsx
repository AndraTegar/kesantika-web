"use client";

import { memo, useMemo } from "react";
import {
  Building2,
  Users,
  ClipboardList,
  Layers,
  Phone,
  Mail,
  MapPin,
  Instagram,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import { SiteData } from "@/lib/site-data";
import { ActiveModule } from "../types";

interface OverviewPanelProps {
  data: SiteData;
  onSelectModule: (mod: ActiveModule) => void;
  onSelectDept: (deptIdx: number) => void;
}

export default memo(function OverviewPanel({
  data,
  onSelectModule,
  onSelectDept,
}: OverviewPanelProps) {
  // Kalkulasi metrik performa & kelengkapan data website
  const metrics = useMemo(() => {
    const allPeople = [
      ...data.fungsionaris.bph,
      ...data.fungsionaris.sekretaris,
      ...data.fungsionaris.bendahara,
      ...data.fungsionaris.divisi.flatMap((d) => [
        d.kadep,
        d.wakadep,
        ...d.staf,
      ]),
    ];

    const totalStaff = allPeople.length;
    const staffWithPhoto = allPeople.filter(
      (p) => p.foto && p.foto.trim() !== "",
    ).length;
    const staffPhotoRate =
      totalStaff > 0 ? Math.round((staffWithPhoto / totalStaff) * 100) : 0;

    const totalProgja = data.programKerja.length;
    const progjaWithPhoto = data.programKerja.filter(
      (p) => p.foto && p.foto.trim() !== "",
    ).length;
    const progjaPhotoRate =
      totalProgja > 0 ? Math.round((progjaWithPhoto / totalProgja) * 100) : 0;

    const schoolFields = Object.values(data.schoolInfo);
    const filledSchoolFields = schoolFields.filter(
      (v) => v && v.trim() !== "",
    ).length;
    const identityRate = Math.round(
      (filledSchoolFields / schoolFields.length) * 100,
    );

    const overallHealth = Math.round(
      (identityRate + staffPhotoRate + progjaPhotoRate) / 3,
    );

    return {
      totalStaff,
      staffWithPhoto,
      staffPhotoRate,
      totalProgja,
      progjaWithPhoto,
      progjaPhotoRate,
      identityRate,
      overallHealth,
    };
  }, [data]);

  return (
    <div className="space-y-6">
      {/* 1. PERFORMA & SKOR KELENGKAPAN KONTEN WEBSITE */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <TrendingUp className="w-4 h-4 text-[#BA9A58]" />
            <h2 className="text-base font-bold text-[#212b36]">
              Statistik Data Website
            </h2>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Metrik 1: Profil & Identitas */}
          <div className="bg-[#f8fafc] p-4 rounded-lg border border-[#dfe3e8] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#637381]">
                Kelengkapan Identitas
              </span>
              <span className="font-bold text-[#212b36]">
                {metrics.identityRate}%
              </span>
            </div>
            <div className="w-full h-2 bg-[#dfe3e8] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#BA9A58] rounded-full transition-all duration-300"
                style={{ width: `${metrics.identityRate}%` }}
              />
            </div>
            <p className="text-[11px] text-[#637381]">
              Profil organisasi, kontak resmi, dan tautan sosial media.
            </p>
          </div>

          {/* Metrik 2: Foto Fungsionaris */}
          <div className="bg-[#f8fafc] p-4 rounded-lg border border-[#dfe3e8] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#637381]">
                Foto Profil Pengurus
              </span>
              <span className="font-bold text-[#212b36]">
                {metrics.staffPhotoRate}%
              </span>
            </div>
            <div className="w-full h-2 bg-[#dfe3e8] rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${metrics.staffPhotoRate}%` }}
              />
            </div>
            <p className="text-[11px] text-[#637381]">
              {metrics.staffWithPhoto} dari {metrics.totalStaff} pengurus telah
              memiliki foto profil.
            </p>
          </div>

          {/* Metrik 3: Dokumentasi Progja */}
          <div className="bg-[#f8fafc] p-4 rounded-lg border border-[#dfe3e8] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#637381]">
                Visual Program Kerja
              </span>
              <span className="font-bold text-[#212b36]">
                {metrics.progjaPhotoRate}%
              </span>
            </div>
            <div className="w-full h-2 bg-[#dfe3e8] rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${metrics.progjaPhotoRate}%` }}
              />
            </div>
            <p className="text-[11px] text-[#637381]">
              {metrics.progjaWithPhoto} dari {metrics.totalProgja} program
              memiliki foto dokumentasi.
            </p>
          </div>
        </div>
      </div>

      {/* 2. GAMBARAN UMUM IDENTITAS & KONTAK WEBSITE */}
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-4 h-4 text-[#BA9A58]" />
            <h2 className="text-base font-bold text-[#212b36]">
              Gambaran Umum Identitas & Kontak Website
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectModule("identitas")}
            className="text-xs font-semibold text-[#BA9A58] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Kelola Identitas
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="bg-[#f8fafc] p-4 rounded-lg border border-[#dfe3e8]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#BA9A58]">
              {data.schoolInfo.shortName}
            </span>
            <h3 className="text-lg font-bold text-[#212b36] mt-0.5">
              {data.schoolInfo.name}
            </h3>
            <p className="text-xs text-[#637381] mt-1.5 leading-relaxed">
              &ldquo;{data.schoolInfo.tagline}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-start gap-3 p-3.5 rounded-lg border border-[#dfe3e8]">
              <Phone className="w-4 h-4 text-[#BA9A58] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#637381]">
                  Telepon / WhatsApp
                </p>
                <p className="font-bold text-[#212b36] mt-0.5">
                  {data.schoolInfo.phone || "-"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg border border-[#dfe3e8]">
              <Mail className="w-4 h-4 text-[#BA9A58] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#637381]">Email Resmi</p>
                <p className="font-bold text-[#212b36] mt-0.5 break-all">
                  {data.schoolInfo.email || "-"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg border border-[#dfe3e8]">
              <Instagram className="w-4 h-4 text-[#BA9A58] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#637381]">Instagram Resmi</p>
                <p className="font-bold text-[#212b36] mt-0.5">
                  @{data.schoolInfo.instagramUsername}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg border border-[#dfe3e8]">
              <MapPin className="w-4 h-4 text-[#BA9A58] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#637381]">
                  Lokasi Sekretariat
                </p>
                <p className="font-bold text-[#212b36] mt-0.5 line-clamp-2">
                  {data.schoolInfo.address || "-"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. STATISTIK KOMPOSISI PENGURUS & IKHTISAR PROGJA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Komposisi Fungsionaris */}
        <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#BA9A58]" />
              <h3 className="text-sm font-bold text-[#212b36]">
                Proporsi Anggota Divisi
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectModule("fungsionaris")}
              className="text-xs font-semibold text-[#BA9A58] hover:underline cursor-pointer"
            >
              Detail
            </button>
          </div>

          <div className="p-6 space-y-4 flex-1">
            <div className="grid grid-cols-3 gap-2 text-center pb-3 border-b border-[#dfe3e8]">
              <div className="bg-[#f8fafc] p-2.5 rounded-md border border-[#dfe3e8]">
                <p className="text-lg font-bold text-[#212b36]">
                  {data.fungsionaris.bph.length}
                </p>
                <p className="text-[11px] text-[#637381] font-medium">
                  BPH Inti
                </p>
              </div>
              <div className="bg-[#f8fafc] p-2.5 rounded-md border border-[#dfe3e8]">
                <p className="text-lg font-bold text-[#212b36]">
                  {data.fungsionaris.sekretaris.length}
                </p>
                <p className="text-[11px] text-[#637381] font-medium">
                  Sekretaris
                </p>
              </div>
              <div className="bg-[#f8fafc] p-2.5 rounded-md border border-[#dfe3e8]">
                <p className="text-lg font-bold text-[#212b36]">
                  {data.fungsionaris.bendahara.length}
                </p>
                <p className="text-[11px] text-[#637381] font-medium">
                  Bendahara
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {data.fungsionaris.divisi.map((dept, idx) => {
                const count = dept.staf.length + 2;
                const percentage =
                  metrics.totalStaff > 0
                    ? Math.round((count / metrics.totalStaff) * 100)
                    : 0;
                return (
                  <div
                    key={idx}
                    onClick={() => onSelectDept(idx)}
                    className="space-y-1 cursor-pointer group"
                  >
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-[#212b36] group-hover:text-[#BA9A58] transition-colors">
                        {dept.nama}
                      </span>
                      <span className="text-[#637381] font-medium">
                        {count} pengurus ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#f1f5f9] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#BA9A58] rounded-full"
                        style={{ width: `${Math.min(percentage * 3, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ikhtisar Program Kerja & Feed */}
        <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-[#BA9A58]" />
              <h3 className="text-sm font-bold text-[#212b36]">
                Daftar Program Kerja Aktif
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectModule("progja")}
              className="text-xs font-semibold text-[#BA9A58] hover:underline cursor-pointer"
            >
              Kelola ({data.programKerja.length})
            </button>
          </div>

          <div className="divide-y divide-[#dfe3e8] flex-1">
            {data.programKerja.slice(0, 5).map((prog, idx) => (
              <div
                key={idx}
                className="px-6 py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#212b36] truncate">
                    {prog.nomor}. {prog.nama}
                  </p>
                  <p className="text-[11px] text-[#637381] truncate">
                    {prog.bidang} • {prog.tanggal}
                  </p>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#f1f5f9] text-[#637381] shrink-0">
                  {prog.kategori}
                </span>
              </div>
            ))}
          </div>

          <div className="px-6 py-3 bg-[#f8fafc] border-t border-[#dfe3e8] flex items-center justify-between text-xs">
            <span className="text-[#637381] inline-flex items-center gap-1.5 font-medium">
              <Layers className="w-3.5 h-3.5 text-[#BA9A58]" />
              Feed IG Tersinkron: {data.instagramPosts.length} Postingan
            </span>
            <button
              type="button"
              onClick={() => onSelectModule("feed")}
              className="font-semibold text-[#BA9A58] hover:underline cursor-pointer"
            >
              Lihat Feed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
