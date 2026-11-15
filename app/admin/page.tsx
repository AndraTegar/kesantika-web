"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getSiteData,
  updateSiteData,
  SiteData,
  Person,
  ProgramKerjaItem,
} from "@/lib/site-data";
import {
  Save,
  ExternalLink,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Search,
  Building2,
  Phone,
  Share2,
  Layers,
  Database,
  Server,
  ShieldCheck,
  LayoutGrid,
  ChevronDown,
  ChevronRight,
  RefreshCw,
  Sliders,
  Globe,
  FileText,
  Users,
  ClipboardList,
  LogOut,
  Clock,
} from "lucide-react";

type ActiveModule =
  | "all"
  | "identitas"
  | "kontak"
  | "sosmed"
  | "feed"
  | "fungsionaris"
  | "progja";

// Batas waktu tidak ada aktivitas: 15 Menit (900 detik)
const IDLE_LIMIT_SECONDS = 15 * 60;

export default function AdminDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<SiteData | null>(null);
  const [csrfToken, setCsrfToken] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [authChecked, setAuthChecked] = useState(false);
  const [remainingSeconds, setRemainingSeconds] =
    useState<number>(IDLE_LIMIT_SECONDS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModule, setActiveModule] = useState<ActiveModule>("all");
  const [activeDeptIndex, setActiveDeptIndex] = useState<number>(0);
  const [isDirty, setIsDirty] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({});
  const [status, setStatus] = useState<{
    type: "idle" | "saving" | "success" | "error";
    msg: string;
  }>({
    type: "idle",
    msg: "",
  });

  const lastActivityRef = useRef<number>(Date.now());
  const lastServerPingRef = useRef<number>(Date.now());
  const isLoggingOutRef = useRef<boolean>(false);

  // Fungsi Logout (Manual maupun Otomatis saat Idle 15 Menit)
  const performLogout = useCallback(
    async (isIdleTimeout = false) => {
      if (isLoggingOutRef.current) return;
      isLoggingOutRef.current = true;

      try {
        await fetch("/api/auth", {
          method: "DELETE",
          headers: { "X-CSRF-Token": csrfToken },
          credentials: "same-origin",
        });
      } catch {
        // Abaikan error jaringan saat logout
      }

      router.replace(
        isIdleTimeout ? "/admin/login?timeout=1" : "/admin/login"
      );
    },
    [csrfToken, router]
  );

  // 1. Verifikasi sesi saat halaman dibuka
  useEffect(() => {
    async function verifySessionAndLoad() {
      try {
        const authRes = await fetch("/api/auth", {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
        });
        const authData = await authRes.json();

        if (!authData.authenticated) {
          router.replace("/admin/login");
          return;
        }

        setCsrfToken(authData.csrfToken);
        setSessionId(authData.sessionId);
        setAuthChecked(true);
        lastActivityRef.current = Date.now();

        const siteRes = await getSiteData();
        setData(siteRes);
      } catch {
        router.replace("/admin/login");
      }
    }

    verifySessionAndLoad();
  }, [router]);

  // 2. Pantau aktivitas pengguna & jalankan hitung mundur 15 menit
  useEffect(() => {
    if (!authChecked || !csrfToken) return;

    function handleUserActivity() {
      const now = Date.now();
      lastActivityRef.current = now;

      // Kirim sinyal perpanjangan sesi ke server maksimal setiap 2 menit sekali saat user aktif
      if (now - lastServerPingRef.current > 2 * 60 * 1000) {
        lastServerPingRef.current = now;
        fetch("/api/auth", {
          method: "PATCH",
          headers: { "X-CSRF-Token": csrfToken },
          credentials: "same-origin",
        }).catch(() => {});
      }
    }

    const activityEvents = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    activityEvents.forEach((event) =>
      window.addEventListener(event, handleUserActivity, { passive: true })
    );

    // Interval pengecekan setiap 1 detik
    const timer = setInterval(() => {
      const elapsedSeconds = Math.floor(
        (Date.now() - lastActivityRef.current) / 1000
      );
      const timeLeft = Math.max(IDLE_LIMIT_SECONDS - elapsedSeconds, 0);
      setRemainingSeconds(timeLeft);

      if (timeLeft <= 0) {
        clearInterval(timer);
        performLogout(true);
      }
    }, 1000);

    return () => {
      activityEvents.forEach((event) =>
        window.removeEventListener(event, handleUserActivity)
      );
      clearInterval(timer);
    };
  }, [authChecked, csrfToken, performLogout]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!data || !csrfToken) return;

    lastActivityRef.current = Date.now();
    setStatus({
      type: "saving",
      msg: "Memvalidasi CSRF & menyinkronkan ke Supabase...",
    });
    const res = await updateSiteData(data, csrfToken);

    if (res.success) {
      setIsDirty(false);
      setStatus({ type: "success", msg: res.message });
    } else {
      setStatus({ type: "error", msg: res.message });
    }
  }

  // Format detik menjadi MM:SS untuk indikator Idle Timer
  const minutesLeft = String(Math.floor(remainingSeconds / 60)).padStart(
    2,
    "0"
  );
  const secondsLeft = String(remainingSeconds % 60).padStart(2, "0");

  if (!authChecked || !data) {
    return (
      <div className="min-h-screen bg-[#101820] text-white flex flex-col items-center justify-center gap-3">
        <RefreshCw className="w-7 h-7 text-[#BB9E5F] animate-spin" />
        <span className="text-sm font-bold tracking-wider uppercase text-slate-300">
          Memverifikasi Sesi & Memuat cPanel Kesantika...
        </span>
      </div>
    );
  }

  function toggleSection(key: string) {
    setCollapsedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function updateSchoolField(
    field: keyof SiteData["schoolInfo"],
    value: string
  ) {
    if (!data) return;
    setIsDirty(true);
    setData({
      ...data,
      schoolInfo: { ...data.schoolInfo, [field]: value },
    });
  }

  // --- HANDLER INSTAGRAM POSTS ---
  function handlePostChange(index: number, field: string, value: string) {
    if (!data) return;
    setIsDirty(true);
    const updatedPosts = [...data.instagramPosts];
    updatedPosts[index] = { ...updatedPosts[index], [field]: value };
    setData({ ...data, instagramPosts: updatedPosts });
  }

  function addInstagramPost() {
    if (!data) return;
    setIsDirty(true);
    setActiveModule("feed");
    setData({
      ...data,
      instagramPosts: [
        ...data.instagramPosts,
        {
          id: Date.now().toString(),
          imageUrl: "/images/ig-post-1.jpg",
          caption: "Tulis caption postingan baru...",
          date: "Baru saja",
          likes: "0",
          comments: "0",
          postUrl: "https://www.instagram.com/kesantika_unnes/",
          tag: "Kegiatan",
        },
      ],
    });
  }

  function removeInstagramPost(index: number) {
    if (!data) return;
    setIsDirty(true);
    const updated = data.instagramPosts.filter((_, i) => i !== index);
    setData({ ...data, instagramPosts: updated });
  }

  // --- HANDLER FUNGSIONARIS ---
  function updatePersonList(
    group: "bph" | "sekretaris" | "bendahara",
    index: number,
    field: keyof Person,
    value: string
  ) {
    if (!data) return;
    setIsDirty(true);
    const list = [...data.fungsionaris[group]];
    list[index] = { ...list[index], [field]: value };
    setData({
      ...data,
      fungsionaris: { ...data.fungsionaris, [group]: list },
    });
  }

  function addPersonToList(
    group: "bph" | "sekretaris" | "bendahara",
    defaultRole: string
  ) {
    if (!data) return;
    setIsDirty(true);
    setData({
      ...data,
      fungsionaris: {
        ...data.fungsionaris,
        [group]: [
          ...data.fungsionaris[group],
          {
            nama: "Nama Pengurus",
            jabatan: defaultRole,
            inisial: "A",
            foto: "",
          },
        ],
      },
    });
  }

  function removePersonFromList(
    group: "bph" | "sekretaris" | "bendahara",
    index: number
  ) {
    if (!data) return;
    setIsDirty(true);
    setData({
      ...data,
      fungsionaris: {
        ...data.fungsionaris,
        [group]: data.fungsionaris[group].filter((_, i) => i !== index),
      },
    });
  }

  function updateDeptInfo(
    deptIdx: number,
    field: "nama" | "deskripsi" | "warna",
    value: string
  ) {
    if (!data) return;
    setIsDirty(true);
    const divisi = [...data.fungsionaris.divisi];
    divisi[deptIdx] = { ...divisi[deptIdx], [field]: value };
    setData({
      ...data,
      fungsionaris: { ...data.fungsionaris, divisi },
    });
  }

  function updateDeptLeader(
    deptIdx: number,
    leaderType: "kadep" | "wakadep",
    field: keyof Person,
    value: string
  ) {
    if (!data) return;
    setIsDirty(true);
    const divisi = [...data.fungsionaris.divisi];
    divisi[deptIdx] = {
      ...divisi[deptIdx],
      [leaderType]: { ...divisi[deptIdx][leaderType], [field]: value },
    };
    setData({
      ...data,
      fungsionaris: { ...data.fungsionaris, divisi },
    });
  }

  function updateDeptStaff(
    deptIdx: number,
    staffIdx: number,
    field: keyof Person,
    value: string
  ) {
    if (!data) return;
    setIsDirty(true);
    const divisi = [...data.fungsionaris.divisi];
    const staf = [...divisi[deptIdx].staf];
    staf[staffIdx] = { ...staf[staffIdx], [field]: value };
    divisi[deptIdx] = { ...divisi[deptIdx], staf };
    setData({
      ...data,
      fungsionaris: { ...data.fungsionaris, divisi },
    });
  }

  function addDeptStaff(deptIdx: number) {
    if (!data) return;
    setIsDirty(true);
    const divisi = [...data.fungsionaris.divisi];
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
    setData({
      ...data,
      fungsionaris: { ...data.fungsionaris, divisi },
    });
  }

  function removeDeptStaff(deptIdx: number, staffIdx: number) {
    if (!data) return;
    setIsDirty(true);
    const divisi = [...data.fungsionaris.divisi];
    divisi[deptIdx] = {
      ...divisi[deptIdx],
      staf: divisi[deptIdx].staf.filter((_, i) => i !== staffIdx),
    };
    setData({
      ...data,
      fungsionaris: { ...data.fungsionaris, divisi },
    });
  }

  // --- HANDLER PROGRAM KERJA ---
  function updateProgja(
    index: number,
    field: keyof ProgramKerjaItem,
    value: string
  ) {
    if (!data) return;
    setIsDirty(true);
    const updated = [...data.programKerja];
    updated[index] = { ...updated[index], [field]: value };
    setData({ ...data, programKerja: updated });
  }

  function addProgja() {
    if (!data) return;
    setIsDirty(true);
    setActiveModule("progja");
    const nextNum = String(data.programKerja.length + 1).padStart(2, "0");
    setData({
      ...data,
      programKerja: [
        ...data.programKerja,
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
      ],
    });
  }

  function removeProgja(index: number) {
    if (!data) return;
    setIsDirty(true);
    setData({
      ...data,
      programKerja: data.programKerja.filter((_, i) => i !== index),
    });
  }

  const totalStaffCount =
    data.fungsionaris.bph.length +
    data.fungsionaris.sekretaris.length +
    data.fungsionaris.bendahara.length +
    data.fungsionaris.divisi.reduce((acc, d) => acc + 2 + d.staf.length, 0);

  const CPANEL_MODULES = [
    {
      id: "identitas" as ActiveModule,
      title: "Identitas Organisasi",
      desc: "Nama, singkatan & slogan hero",
      icon: Building2,
      color: "text-[#971A17] bg-[#971A17]/10",
    },
    {
      id: "fungsionaris" as ActiveModule,
      title: "Data Fungsionaris",
      desc: `BPH, 6 Divisi (${totalStaffCount} Pengurus)`,
      icon: Users,
      color: "text-emerald-700 bg-emerald-50",
    },
    {
      id: "progja" as ActiveModule,
      title: "Program Kerja",
      desc: `Kelola ${data.programKerja.length} kegiatan & detail`,
      icon: ClipboardList,
      color: "text-indigo-700 bg-indigo-50",
    },
    {
      id: "kontak" as ActiveModule,
      title: "Kontak & Alamat",
      desc: "WhatsApp, email & sekretariat",
      icon: Phone,
      color: "text-blue-700 bg-blue-50",
    },
    {
      id: "sosmed" as ActiveModule,
      title: "Akun Instagram",
      desc: "Username & tautan profil IG",
      icon: Share2,
      color: "text-purple-700 bg-purple-50",
    },
    {
      id: "feed" as ActiveModule,
      title: "Feed Postingan IG",
      desc: `Kelola ${data.instagramPosts.length} kartu postingan`,
      icon: Layers,
      color: "text-amber-700 bg-amber-50",
    },
  ].filter(
    (m) =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#EAEEF3] text-[#101820] flex flex-col">
      {/* 1. TOP BAR KHAS CPANEL */}
      <header className="bg-[#101820] text-white h-16 px-4 lg:px-8 flex items-center justify-between border-b border-white/10 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#971A17] flex items-center justify-center font-black text-lg text-white shadow-inner">
              cP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black tracking-tight text-base">
                  {data.schoolInfo.shortName} Panel
                </span>
                <span className="text-[10px] font-bold bg-[#BB9E5F]/20 text-[#BB9E5F] border border-[#BB9E5F]/40 px-2 py-0.5 rounded">
                  v16.4
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                System Control & Content Management
              </p>
            </div>
          </div>
        </div>

        {/* Pencarian Cepat Modul */}
        <div className="hidden md:flex items-center bg-white/10 border border-white/15 rounded-lg px-3 py-1.5 w-72 focus-within:border-[#BB9E5F]">
          <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Cari modul pengaturan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-white placeholder:text-slate-400 outline-none w-full"
          />
        </div>

        {/* Status Idle Timer & Pintasan Web Publik */}
        <div className="flex items-center gap-2.5">
          {/* Indikator Hitung Mundur Auto-Logout 15 Menit */}
          <span
            title="Otomatis logout jika tidak ada aktivitas selama 15 menit"
            className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1 rounded-full border ${
              remainingSeconds <= 120
                ? "bg-red-500/20 text-red-300 border-red-400/30 animate-pulse"
                : "bg-white/10 text-slate-200 border-white/15"
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-[#BB9E5F]" />
            <span>
              {minutesLeft}:{secondsLeft}
            </span>
          </span>

          <span
            className={`hidden lg:inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
              isDirty
                ? "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                : "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isDirty ? "bg-amber-400 animate-ping" : "bg-emerald-400"
              }`}
            />
            {isDirty ? "Belum Disimpan" : "Tersinkronisasi"}
          </span>

          <Link
            href="/"
            target="_blank"
            className="bg-white/10 hover:bg-[#971A17] text-white text-xs font-bold px-3.5 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Lihat Web</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </header>

      {/* 2. BODY UTAMA */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto">
        {/* SIDEBAR KIRI */}
        <aside className="w-full lg:w-64 bg-[#18222D] text-slate-300 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="p-4">
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 px-3 mb-2">
              Menu Navigasi
            </p>
            <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
              <button
                type="button"
                onClick={() => setActiveModule("all")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                  activeModule === "all"
                    ? "bg-[#971A17] text-white"
                    : "hover:bg-white/5 text-slate-300"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Semua Modul (Tools)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModule("identitas")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                  activeModule === "identitas"
                    ? "bg-[#971A17] text-white"
                    : "hover:bg-white/5 text-slate-300"
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Identitas Utama</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModule("fungsionaris")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                  activeModule === "fungsionaris"
                    ? "bg-[#971A17] text-white"
                    : "hover:bg-white/5 text-slate-300"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Fungsionaris & Divisi</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModule("progja")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                  activeModule === "progja"
                    ? "bg-[#971A17] text-white"
                    : "hover:bg-white/5 text-slate-300"
                }`}
              >
                <ClipboardList className="w-4 h-4" />
                <span>Program Kerja</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModule("kontak")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                  activeModule === "kontak"
                    ? "bg-[#971A17] text-white"
                    : "hover:bg-white/5 text-slate-300"
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>Kontak & Alamat</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModule("sosmed")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                  activeModule === "sosmed"
                    ? "bg-[#971A17] text-white"
                    : "hover:bg-white/5 text-slate-300"
                }`}
              >
                <Share2 className="w-4 h-4" />
                <span>Integrasi Instagram</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModule("feed")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                  activeModule === "feed"
                    ? "bg-[#971A17] text-white"
                    : "hover:bg-white/5 text-slate-300"
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Feed Postingan IG</span>
              </button>
            </nav>

            {/* Pintasan Halaman Publik */}
            <div className="hidden lg:block mt-8 pt-6 border-t border-white/10">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 px-3 mb-2">
                Pintasan Halaman Publik
              </p>
              <div className="space-y-1 text-xs">
                <Link
                  href="/"
                  target="_blank"
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300"
                >
                  <span>Beranda</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </Link>
                <Link
                  href="/profil"
                  target="_blank"
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300"
                >
                  <span>Profil</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </Link>
                <Link
                  href="/fungsionaris"
                  target="_blank"
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300"
                >
                  <span>Fungsionaris</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </Link>
                <Link
                  href="/progja"
                  target="_blank"
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300"
                >
                  <span>Program Kerja</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </Link>
                <Link
                  href="/kontak"
                  target="_blank"
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300"
                >
                  <span>Kontak</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* AREA TENGAH */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Notifikasi Status Simpan */}
          {status.type !== "idle" && (
            <div
              className={`p-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between border shadow-xs ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-900 border-emerald-300"
                  : status.type === "error"
                  ? "bg-red-50 text-red-900 border-red-300"
                  : "bg-blue-50 text-blue-900 border-blue-200"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {status.type === "error" ? (
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                <span>{status.msg}</span>
              </div>
              <button
                type="button"
                onClick={() => setStatus({ type: "idle", msg: "" })}
                className="text-xs underline opacity-75 hover:opacity-100 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          )}

          {/* KOTAK GRID IKON MODUL KHAS CPANEL */}
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("quickModules")}
              className="w-full bg-slate-100 hover:bg-slate-200/70 px-5 py-3 border-b border-slate-300 flex items-center justify-between text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#971A17]" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Modul Pengaturan Cepat (Quick Access Tools)
                </span>
              </div>
              {collapsedSections["quickModules"] ? (
                <ChevronRight className="w-4 h-4 text-slate-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-600" />
              )}
            </button>

            {!collapsedSections["quickModules"] && (
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {CPANEL_MODULES.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModule(mod.id)}
                    className={`flex items-start gap-3.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      activeModule === mod.id
                        ? "border-[#971A17] bg-[#971A17]/5 shadow-xs"
                        : "border-slate-200 hover:border-slate-400 hover:bg-slate-50"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${mod.color}`}
                    >
                      <mod.icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-slate-900 truncate">
                        {mod.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {mod.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* FORM PENGATURAN */}
          <form onSubmit={handleSave} className="space-y-6">
            {/* PANEL 1: IDENTITAS ORGANISASI */}
            {(activeModule === "all" || activeModule === "identitas") && (
              <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
                <div className="bg-slate-100 px-5 py-3 border-b border-slate-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#971A17]" />
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      Identitas Utama & Branding Organisasi
                    </h2>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nama Lengkap Organisasi (Judul Hero)
                      </label>
                      <input
                        type="text"
                        value={data.schoolInfo.name}
                        onChange={(e) =>
                          updateSchoolField("name", e.target.value)
                        }
                        className="w-full bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#971A17] rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nama Singkat (Logo Navbar & Judul Profil)
                      </label>
                      <input
                        type="text"
                        value={data.schoolInfo.shortName}
                        onChange={(e) =>
                          updateSchoolField("shortName", e.target.value)
                        }
                        className="w-full bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#971A17] rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Tagline / Slogan Utama
                    </label>
                    <textarea
                      rows={2}
                      value={data.schoolInfo.tagline}
                      onChange={(e) =>
                        updateSchoolField("tagline", e.target.value)
                      }
                      className="w-full bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#971A17] rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* PANEL 2: MANAJEMEN FUNGSIONARIS & 6 DEPARTEMEN */}
            {(activeModule === "all" || activeModule === "fungsionaris") && (
              <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
                <div className="bg-slate-100 px-5 py-3 border-b border-slate-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#971A17]" />
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      Manajemen Fungsionaris (BPH, Sekretaris, Bendahara & 6
                      Departemen)
                    </h2>
                  </div>
                  <Link
                    href="/fungsionaris"
                    target="_blank"
                    className="text-xs font-bold text-[#971A17] hover:underline inline-flex items-center gap-1"
                  >
                    Buka Halaman Fungsionaris
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                <div className="p-5 sm:p-6 space-y-8">
                  {/* A. BPH INTI */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#971A17]">
                        A. Pimpinan Organisasi (Ketua & Wakil Ketua Umum)
                      </h3>
                      <button
                        type="button"
                        onClick={() => addPersonToList("bph", "Pengurus Inti")}
                        className="text-xs font-bold bg-slate-800 text-white px-3 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Tambah BPH
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {data.fungsionaris.bph.map((person, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#971A17]">
                              {person.jabatan}
                            </span>
                            <button
                              type="button"
                              onClick={() => removePersonFromList("bph", idx)}
                              className="text-red-600 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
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
                                updatePersonList(
                                  "bph",
                                  idx,
                                  "nama",
                                  e.target.value
                                )
                              }
                              className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium sm:col-span-2"
                            />
                            <input
                              type="text"
                              placeholder="Inisial"
                              value={person.inisial}
                              onChange={(e) =>
                                updatePersonList(
                                  "bph",
                                  idx,
                                  "inisial",
                                  e.target.value
                                )
                              }
                              className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium"
                            />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              placeholder="Jabatan"
                              value={person.jabatan}
                              onChange={(e) =>
                                updatePersonList(
                                  "bph",
                                  idx,
                                  "jabatan",
                                  e.target.value
                                )
                              }
                              className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium"
                            />
                            <input
                              type="text"
                              placeholder="Path Foto (/images/PH/...)"
                              value={person.foto || ""}
                              onChange={(e) =>
                                updatePersonList(
                                  "bph",
                                  idx,
                                  "foto",
                                  e.target.value
                                )
                              }
                              className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* B. SEKRETARIS & BENDAHARA */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                    {/* Sekretaris */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#971A17]">
                          B. Kesekretariatan (
                          {data.fungsionaris.sekretaris.length})
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            addPersonToList("sekretaris", "Sekretaris")
                          }
                          className="text-xs font-bold bg-slate-800 text-white px-2.5 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" /> Tambah
                        </button>
                      </div>
                      {data.fungsionaris.sekretaris.map((sec, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2"
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-[11px] font-bold text-slate-600">
                              {sec.jabatan}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                removePersonFromList("sekretaris", idx)
                              }
                              className="text-red-600 text-[11px] font-bold cursor-pointer"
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
                                  e.target.value
                                )
                              }
                              className="col-span-2 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs"
                            />
                            <input
                              type="text"
                              value={sec.jabatan}
                              placeholder="Jabatan"
                              onChange={(e) =>
                                updatePersonList(
                                  "sekretaris",
                                  idx,
                                  "jabatan",
                                  e.target.value
                                )
                              }
                              className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={sec.foto || ""}
                              placeholder="Path Foto (/images/...)"
                              onChange={(e) =>
                                updatePersonList(
                                  "sekretaris",
                                  idx,
                                  "foto",
                                  e.target.value
                                )
                              }
                              className="col-span-2 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs"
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
                                  e.target.value
                                )
                              }
                              className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bendahara */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#971A17]">
                          C. Kebendaharaan ({data.fungsionaris.bendahara.length}
                          )
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            addPersonToList("bendahara", "Bendahara")
                          }
                          className="text-xs font-bold bg-slate-800 text-white px-2.5 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" /> Tambah
                        </button>
                      </div>
                      {data.fungsionaris.bendahara.map((ben, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2"
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-[11px] font-bold text-slate-600">
                              {ben.jabatan}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                removePersonFromList("bendahara", idx)
                              }
                              className="text-red-600 text-[11px] font-bold cursor-pointer"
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
                                updatePersonList(
                                  "bendahara",
                                  idx,
                                  "nama",
                                  e.target.value
                                )
                              }
                              className="col-span-2 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs"
                            />
                            <input
                              type="text"
                              value={ben.jabatan}
                              placeholder="Jabatan"
                              onChange={(e) =>
                                updatePersonList(
                                  "bendahara",
                                  idx,
                                  "jabatan",
                                  e.target.value
                                )
                              }
                              className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={ben.foto || ""}
                              placeholder="Path Foto (/images/...)"
                              onChange={(e) =>
                                updatePersonList(
                                  "bendahara",
                                  idx,
                                  "foto",
                                  e.target.value
                                )
                              }
                              className="col-span-2 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs"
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
                                  e.target.value
                                )
                              }
                              className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* D. 6 DEPARTEMEN / DIVISI */}
                  <div className="pt-6 border-t border-slate-200 space-y-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#971A17]">
                      D. Pengaturan Departemen / Divisi (Pilih Tab Departemen)
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {data.fungsionaris.divisi.map((dept, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveDeptIndex(idx)}
                          className={`px-4 py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                            activeDeptIndex === idx
                              ? "bg-[#971A17] text-white"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          0{idx + 1}. {dept.nama} ({dept.staf.length} Staff)
                        </button>
                      ))}
                    </div>

                    {data.fungsionaris.divisi[activeDeptIndex] && (
                      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Nama Departemen
                            </label>
                            <input
                              type="text"
                              value={
                                data.fungsionaris.divisi[activeDeptIndex].nama
                              }
                              onChange={(e) =>
                                updateDeptInfo(
                                  activeDeptIndex,
                                  "nama",
                                  e.target.value
                                )
                              }
                              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Deskripsi Singkat Departemen
                            </label>
                            <input
                              type="text"
                              value={
                                data.fungsionaris.divisi[activeDeptIndex]
                                  .deskripsi
                              }
                              onChange={(e) =>
                                updateDeptInfo(
                                  activeDeptIndex,
                                  "deskripsi",
                                  e.target.value
                                )
                              }
                              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                            />
                          </div>
                        </div>

                        {/* Kadep & Wakadep */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {(["kadep", "wakadep"] as const).map((roleKey) => {
                            const leader =
                              data.fungsionaris.divisi[activeDeptIndex][
                                roleKey
                              ];
                            return (
                              <div
                                key={roleKey}
                                className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2"
                              >
                                <span className="text-[11px] font-extrabold uppercase text-[#971A17]">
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
                                        e.target.value
                                      )
                                    }
                                    className="col-span-2 border border-slate-300 rounded px-2.5 py-1.5 text-xs"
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
                                        e.target.value
                                      )
                                    }
                                    className="border border-slate-300 rounded px-2.5 py-1.5 text-xs"
                                  />
                                </div>
                                <input
                                  type="text"
                                  value={leader.foto || ""}
                                  placeholder="Path Foto (/images/...)"
                                  onChange={(e) =>
                                    updateDeptLeader(
                                      activeDeptIndex,
                                      roleKey,
                                      "foto",
                                      e.target.value
                                    )
                                  }
                                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs"
                                />
                              </div>
                            );
                          })}
                        </div>

                        {/* Daftar Staff Departemen */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-slate-700">
                              Daftar Staff{" "}
                              {data.fungsionaris.divisi[activeDeptIndex].nama} (
                              {
                                data.fungsionaris.divisi[activeDeptIndex].staf
                                  .length
                              }{" "}
                              Orang)
                            </span>
                            <button
                              type="button"
                              onClick={() => addDeptStaff(activeDeptIndex)}
                              className="bg-[#101820] hover:bg-[#971A17] text-white text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" /> Tambah Staff
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {data.fungsionaris.divisi[activeDeptIndex].staf.map(
                              (staf, sIdx) => (
                                <div
                                  key={sIdx}
                                  className="bg-white p-3 rounded-lg border border-slate-200 space-y-2"
                                >
                                  <div className="flex justify-between items-center">
                                    <span className="text-[11px] font-bold text-slate-500">
                                      Staff #{sIdx + 1}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        removeDeptStaff(activeDeptIndex, sIdx)
                                      }
                                      className="text-red-600 text-[11px] font-bold cursor-pointer"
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
                                          e.target.value
                                        )
                                      }
                                      className="col-span-2 border border-slate-300 rounded px-2 py-1 text-xs"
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
                                          e.target.value
                                        )
                                      }
                                      className="border border-slate-300 rounded px-2 py-1 text-xs"
                                    />
                                  </div>
                                  <div className="grid grid-cols-2 gap-2">
                                    <input
                                      type="text"
                                      value={staf.jabatan}
                                      placeholder="Jabatan"
                                      onChange={(e) =>
                                        updateDeptStaff(
                                          activeDeptIndex,
                                          sIdx,
                                          "jabatan",
                                          e.target.value
                                        )
                                      }
                                      className="border border-slate-300 rounded px-2 py-1 text-xs"
                                    />
                                    <input
                                      type="text"
                                      value={staf.foto || ""}
                                      placeholder="Path Foto (/images/...)"
                                      onChange={(e) =>
                                        updateDeptStaff(
                                          activeDeptIndex,
                                          sIdx,
                                          "foto",
                                          e.target.value
                                        )
                                      }
                                      className="border border-slate-300 rounded px-2 py-1 text-xs"
                                    />
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* PANEL 3: MANAJEMEN PROGRAM KERJA */}
            {(activeModule === "all" || activeModule === "progja") && (
              <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
                <div className="bg-slate-100 px-5 py-3 border-b border-slate-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-[#971A17]" />
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      Manajemen Program Kerja ({data.programKerja.length}{" "}
                      Program)
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={addProgja}
                    className="bg-[#101820] hover:bg-[#971A17] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah Program Kerja
                  </button>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  {data.programKerja.map((prog, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold uppercase text-[#971A17]">
                            Program #{prog.nomor} — {prog.nama}
                          </span>
                          <Link
                            href={`/progja/${prog.slug}`}
                            target="_blank"
                            className="text-[11px] font-bold text-blue-700 hover:underline inline-flex items-center gap-1"
                          >
                            (/progja/{prog.slug}){" "}
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeProgja(idx)}
                          className="text-red-600 hover:text-red-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Nomor (01, 02...)
                          </label>
                          <input
                            type="text"
                            value={prog.nomor}
                            onChange={(e) =>
                              updateProgja(idx, "nomor", e.target.value)
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Nama Program Kerja
                          </label>
                          <input
                            type="text"
                            value={prog.nama}
                            onChange={(e) =>
                              updateProgja(idx, "nama", e.target.value)
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Slug URL (Tanpa Spasi)
                          </label>
                          <input
                            type="text"
                            value={prog.slug}
                            onChange={(e) =>
                              updateProgja(idx, "slug", e.target.value)
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Kategori
                          </label>
                          <input
                            type="text"
                            value={prog.kategori}
                            onChange={(e) =>
                              updateProgja(idx, "kategori", e.target.value)
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Bidang Penanggung Jawab
                          </label>
                          <input
                            type="text"
                            value={prog.bidang}
                            onChange={(e) =>
                              updateProgja(idx, "bidang", e.target.value)
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Waktu Pelaksanaan
                          </label>
                          <input
                            type="text"
                            value={prog.tanggal}
                            onChange={(e) =>
                              updateProgja(idx, "tanggal", e.target.value)
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Path Foto Dokumentasi
                          </label>
                          <input
                            type="text"
                            placeholder="/images/progja/..."
                            value={prog.foto || ""}
                            onChange={(e) =>
                              updateProgja(idx, "foto", e.target.value)
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Deskripsi Program Kerja
                        </label>
                        <textarea
                          rows={2}
                          value={prog.deskripsi}
                          onChange={(e) =>
                            updateProgja(idx, "deskripsi", e.target.value)
                          }
                          className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PANEL 4: KONTAK & ALAMAT */}
            {(activeModule === "all" || activeModule === "kontak") && (
              <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
                <div className="bg-slate-100 px-5 py-3 border-b border-slate-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#971A17]" />
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      Informasi Kontak & Lokasi Sekretariat
                    </h2>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nomor Telepon / WhatsApp Humas
                      </label>
                      <input
                        type="text"
                        value={data.schoolInfo.phone}
                        onChange={(e) =>
                          updateSchoolField("phone", e.target.value)
                        }
                        className="w-full bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#971A17] rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Alamat Email Resmi
                      </label>
                      <input
                        type="email"
                        value={data.schoolInfo.email}
                        onChange={(e) =>
                          updateSchoolField("email", e.target.value)
                        }
                        className="w-full bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#971A17] rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Alamat Lengkap Sekretariat
                    </label>
                    <input
                      type="text"
                      value={data.schoolInfo.address}
                      onChange={(e) =>
                        updateSchoolField("address", e.target.value)
                      }
                      className="w-full bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#971A17] rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* PANEL 5: INTEGRASI AKUN INSTAGRAM */}
            {(activeModule === "all" || activeModule === "sosmed") && (
              <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
                <div className="bg-slate-100 px-5 py-3 border-b border-slate-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-[#971A17]" />
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      Konfigurasi Akun Instagram Resmi
                    </h2>
                  </div>
                </div>

                <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Username Instagram (Tanpa @)
                    </label>
                    <input
                      type="text"
                      value={data.schoolInfo.instagramUsername}
                      onChange={(e) =>
                        updateSchoolField("instagramUsername", e.target.value)
                      }
                      className="w-full bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#971A17] rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      URL Profil Instagram Lengkap
                    </label>
                    <input
                      type="url"
                      value={data.schoolInfo.instagramUrl}
                      onChange={(e) =>
                        updateSchoolField("instagramUrl", e.target.value)
                      }
                      className="w-full bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#971A17] rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* PANEL 6: FEED POSTINGAN INSTAGRAM */}
            {(activeModule === "all" || activeModule === "feed") && (
              <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
                <div className="bg-slate-100 px-5 py-3 border-b border-slate-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#971A17]" />
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      Daftar Postingan Instagram ({data.instagramPosts.length}{" "}
                      Item)
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={addInstagramPost}
                    className="bg-[#101820] hover:bg-[#971A17] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah Post Baru
                  </button>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  {data.instagramPosts.map((post, index) => (
                    <div
                      key={post.id}
                      className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#971A17]">
                          Record #{index + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeInstagramPost(index)}
                          className="text-red-600 hover:text-red-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus Item
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={post.imageUrl}
                          onChange={(e) =>
                            handlePostChange(index, "imageUrl", e.target.value)
                          }
                          className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                        />
                        <input
                          type="text"
                          value={post.tag}
                          onChange={(e) =>
                            handlePostChange(index, "tag", e.target.value)
                          }
                          className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                        />
                        <input
                          type="text"
                          value={post.date}
                          onChange={(e) =>
                            handlePostChange(index, "date", e.target.value)
                          }
                          className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* BAR OTENTIKASI CSRF & SIMPAN PERUBAHAN */}
            <div className="bg-[#101820] text-white rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg border border-white/10 sticky bottom-4 z-40">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-white">
                    Sesi Aktif (ID: {sessionId}) — Auto-Logout {minutesLeft}:
                    {secondsLeft}
                  </p>
                  <p className="text-slate-400 font-mono text-[11px]">
                    CSRF: {csrfToken.slice(0, 16)}...
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => performLogout(false)}
                  className="bg-white/10 hover:bg-red-600/80 text-white text-xs font-bold px-4 py-2.5 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout Sesi
                </button>

                <button
                  type="submit"
                  disabled={status.type === "saving"}
                  className="flex-1 sm:flex-initial bg-[#971A17] hover:bg-[#7a1512] disabled:opacity-50 text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <Save className="w-4 h-4" />
                  {status.type === "saving"
                    ? "Menyimpan..."
                    : "Commit & Simpan ke Database"}
                </button>
              </div>
            </div>
          </form>
        </main>

        {/* SIDEBAR KANAN: GENERAL INFORMATION & STATISTICS */}
        <aside className="w-full lg:w-72 p-4 sm:p-6 lg:pl-0 space-y-6 shrink-0">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
            <div className="bg-slate-100 px-4 py-3 border-b border-slate-300 flex items-center gap-2">
              <Server className="w-4 h-4 text-[#971A17]" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                General Information
              </h3>
            </div>

            <div className="divide-y divide-slate-200 text-xs">
              <div className="p-3.5">
                <p className="text-slate-400 font-semibold">
                  Idle Session Timeout
                </p>
                <p className="font-bold text-slate-900 mt-0.5 flex items-center gap-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-[#971A17]" />
                  {minutesLeft}:{secondsLeft} (Batas 15 Menit)
                </p>
              </div>

              <div className="p-3.5">
                <p className="text-slate-400 font-semibold">
                  Total Fungsionaris
                </p>
                <p className="font-bold text-slate-900 mt-0.5">
                  {totalStaffCount} Pengurus Aktif
                </p>
              </div>

              <div className="p-3.5">
                <p className="text-slate-400 font-semibold">
                  Total Program Kerja
                </p>
                <p className="font-bold text-slate-900 mt-0.5">
                  {data.programKerja.length} Program Terdaftar
                </p>
              </div>

              <div className="p-3.5">
                <p className="text-slate-400 font-semibold">Database Engine</p>
                <p className="font-bold text-emerald-700 mt-0.5 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" />
                  Supabase PostgreSQL
                </p>
              </div>

              <div className="p-3.5">
                <p className="text-slate-400 font-semibold">
                  Protection Status
                </p>
                <p className="font-bold text-slate-900 mt-0.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Per-Session CSRF Active
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}