"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  ClipboardList,
  Layers,
  Activity,
  Globe,
  ExternalLink,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import OverviewPanel from "@/components/admin/panels/OverviewPanel";
import TelemetrySidebar from "@/components/admin/TelemetrySidebar";
import { ActiveModule } from "@/components/admin/types";

const MODULE_ROUTES: Record<ActiveModule, string> = {
  all: "/admin",
  home: "/admin/home",
  identitas: "/admin/identitas",
  profil: "/admin/profil",
  fungsionaris: "/admin/fungsionaris",
  progja: "/admin/progja",
  kontak: "/admin/kontak",
  sosmed: "/admin/sosmed",
  feed: "/admin/feed",
};

export default function AdminOverviewPage() {
  const router = useRouter();
  const {
    data,
    sessionId,
    isDirty,
    totalStaffCount,
    lastActivityRef,
    setActiveDeptIndex,
  } = useAdmin();

  const statsCards = [
    {
      href: "/admin/fungsionaris",
      title: "Total Fungsionaris",
      value: totalStaffCount,
      subtitle: `${data.fungsionaris.divisi.length} Departemen`,
      summary: "Pengurus Aktif",
      icon: Users,
    },
    {
      href: "/admin/progja",
      title: "Program Kerja",
      value: data.programKerja.length,
      subtitle: "Agenda",
      summary: "Terdaftar di Sistem",
      icon: ClipboardList,
    },
    {
      href: "/admin/feed",
      title: "Feed Instagram",
      value: data.instagramPosts.length,
      subtitle: `@${data.schoolInfo.instagramUsername}`,
      summary: "Postingan Tersinkron",
      icon: Layers,
    },
    {
      href: "/admin",
      title: "Status Sinkronisasi",
      value: isDirty ? "Draft" : "Aktif",
      subtitle: "Supabase DB",
      summary: isDirty ? "Ada perubahan" : "Data mutakhir",
      icon: Activity,
    },
  ];

  return (
    <>
      {/* Hero Banner khusus Halaman Utama */}
      <div className="bg-[#BB9E5F] pt-8 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {data.schoolInfo.shortName} Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-white/85 mt-1">
              Ringkasan eksekutif, statistik performa konten, dan status sistem
              website.
            </p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="bg-white text-[#212b36] hover:bg-slate-100 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-md inline-flex items-center gap-2 shadow-xs transition-colors shrink-0"
          >
            <Globe className="w-4 h-4 text-[#BA9A58]" />
            <span>Lihat Web Publik</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#637381]" />
          </Link>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-12 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {statsCards.map((stat, i) => (
            <Link
              key={i}
              href={stat.href}
              className="bg-white rounded-lg p-5 shadow-xs border border-[#dfe3e8]/80 hover:border-[#BA9A58] transition-all block"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#637381]">
                  {stat.title}
                </span>
                <div className="w-10 h-10 rounded-md bg-[#e0dcfe] text-[#BA9A58] flex items-center justify-center shrink-0">
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3">
                <h3 className="text-2xl font-bold text-[#212b36]">
                  {stat.value}
                </h3>
                <p className="text-xs text-[#637381] mt-1">
                  <span className="font-semibold text-[#212b36]">
                    {stat.subtitle}
                  </span>{" "}
                  {stat.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <OverviewPanel
              data={data}
              onSelectModule={(mod) => router.push(MODULE_ROUTES[mod])}
              onSelectDept={(idx) => {
                setActiveDeptIndex(idx);
                router.push("/admin/fungsionaris");
              }}
            />
          </div>

          <TelemetrySidebar
            sessionId={sessionId}
            lastActivityRef={lastActivityRef}
            divisi={data.fungsionaris.divisi}
            totalStaffCount={totalStaffCount}
            onSelectDept={(idx) => {
              setActiveDeptIndex(idx);
              router.push("/admin/fungsionaris");
            }}
          />
        </div>
      </main>
    </>
  );
}
