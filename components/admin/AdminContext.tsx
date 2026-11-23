"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  ReactNode,
  MutableRefObject,
} from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { showSavingAlert, showSuccessAlert, showErrorAlert } from "./swal";
import {
  getSiteData,
  updateSiteData,
  SiteData,
  ProfilData,
  HomeHeroData,
} from "@/lib/site-data";

interface SaveStatus {
  type: "idle" | "saving" | "success" | "error";
  msg: string;
}

interface AdminContextType {
  data: SiteData;
  csrfToken: string;
  sessionId: string;
  isDirty: boolean;
  status: SaveStatus;
  setStatus: (status: SaveStatus) => void;
  activeDeptIndex: number;
  setActiveDeptIndex: (idx: number) => void;
  totalStaffCount: number;
  lastActivityRef: MutableRefObject<number>;
  updateSchoolField: (
    field: keyof SiteData["schoolInfo"],
    value: string,
  ) => void;
  updateProfil: (profil: ProfilData) => void;
  updateFungsionaris: (fungsionaris: SiteData["fungsionaris"]) => void;
  updateProgramKerja: (programKerja: SiteData["programKerja"]) => void;
  updateInstagramPosts: (instagramPosts: SiteData["instagramPosts"]) => void;
  handleSave: (e?: React.FormEvent) => Promise<void>;
  performLogout: (isIdleTimeout?: boolean) => Promise<void>;
  updateHomeHero: (homeHero: HomeHeroData) => void;
}

const AdminContext = createContext<AdminContextType | null>(null);

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin harus digunakan di dalam AdminProvider");
  }
  return ctx;
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [data, setData] = useState<SiteData | null>(null);
  const [csrfToken, setCsrfToken] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [authChecked, setAuthChecked] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [activeDeptIndex, setActiveDeptIndex] = useState(0);
  const [status, setStatus] = useState<SaveStatus>({
    type: "idle",
    msg: "",
  });

  const lastActivityRef = useRef<number>(0);
  const lastServerPingRef = useRef<number>(0);
  const isLoggingOutRef = useRef<boolean>(false);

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
      } catch {}

      router.replace(isIdleTimeout ? "/admin/login?timeout=1" : "/admin/login");
    },
    [csrfToken, router],
  );

  // Verifikasi sesi sekali saat masuk area admin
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

        const now = Date.now();
        lastActivityRef.current = now;
        lastServerPingRef.current = now;

        setCsrfToken(authData.csrfToken);
        setSessionId(authData.sessionId);
        setAuthChecked(true);

        const siteRes = await getSiteData();
        setData(siteRes);
      } catch {
        router.replace("/admin/login");
      }
    }

    verifySessionAndLoad();
  }, [router]);

  // Pantau aktivitas pengguna
  useEffect(() => {
    if (!authChecked || !csrfToken) return;

    const initialNow = Date.now();
    if (lastActivityRef.current === 0) lastActivityRef.current = initialNow;
    if (lastServerPingRef.current === 0) lastServerPingRef.current = initialNow;

    function handleUserActivity() {
      const now = Date.now();
      lastActivityRef.current = now;

      if (now - lastServerPingRef.current > 2 * 60 * 1000) {
        lastServerPingRef.current = now;
        fetch("/api/auth", {
          method: "PATCH",
          headers: { "X-CSRF-Token": csrfToken },
          credentials: "same-origin",
        }).catch(() => {});
      }
    }

    const events = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];
    events.forEach((ev) =>
      window.addEventListener(ev, handleUserActivity, { passive: true }),
    );

    return () => {
      events.forEach((ev) =>
        window.removeEventListener(ev, handleUserActivity),
      );
    };
  }, [authChecked, csrfToken]);

  const updateSchoolField = useCallback(
    (field: keyof SiteData["schoolInfo"], value: string) => {
      setIsDirty(true);
      setData((prev) =>
        prev
          ? { ...prev, schoolInfo: { ...prev.schoolInfo, [field]: value } }
          : prev,
      );
    },
    [],
  );

  const updateHomeHero = useCallback((homeHero: HomeHeroData) => {
    setIsDirty(true);
    setData((prev) => (prev ? { ...prev, homeHero } : prev));
  }, []);

  const updateProfil = useCallback((profil: ProfilData) => {
    setIsDirty(true);
    setData((prev) => (prev ? { ...prev, profil } : prev));
  }, []);

  const updateFungsionaris = useCallback(
    (fungsionaris: SiteData["fungsionaris"]) => {
      setIsDirty(true);
      setData((prev) => (prev ? { ...prev, fungsionaris } : prev));
    },
    [],
  );

  const updateProgramKerja = useCallback(
    (programKerja: SiteData["programKerja"]) => {
      setIsDirty(true);
      setData((prev) => (prev ? { ...prev, programKerja } : prev));
    },
    [],
  );

  const updateInstagramPosts = useCallback(
    (instagramPosts: SiteData["instagramPosts"]) => {
      setIsDirty(true);
      setData((prev) => (prev ? { ...prev, instagramPosts } : prev));
    },
    [],
  );

  const handleSave = useCallback(
    async (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      if (!data || !csrfToken) return;

      lastActivityRef.current = Date.now();
      setStatus({
        type: "saving",
        msg: "Memvalidasi CSRF & menyinkronkan ke Supabase...",
      });

      showSavingAlert();

      try {
        const res = await updateSiteData(data, csrfToken);

        if (res.success) {
          setIsDirty(false);
          setStatus({ type: "success", msg: res.message });
          await showSuccessAlert("Perubahan Berhasil Disimpan!", res.message);
        } else {
          setStatus({ type: "error", msg: res.message });
          await showErrorAlert("Gagal Menyimpan Perubahan", res.message);
        }
      } catch {
        const errMsg = "Terjadi kesalahan jaringan saat menghubungi server.";
        setStatus({ type: "error", msg: errMsg });
        await showErrorAlert("Gagal Menyimpan", errMsg);
      }
    },
    [data, csrfToken],
  );

  const totalStaffCount = useMemo(() => {
    if (!data) return 0;
    return (
      data.fungsionaris.bph.length +
      data.fungsionaris.sekretaris.length +
      data.fungsionaris.bendahara.length +
      data.fungsionaris.divisi.reduce((acc, d) => acc + 2 + d.staf.length, 0)
    );
  }, [data]);

  const contextValue = useMemo<AdminContextType | null>(() => {
    if (!data) return null;

    return {
      data,
      csrfToken,
      sessionId,
      isDirty,
      status,
      setStatus,
      activeDeptIndex,
      setActiveDeptIndex,
      totalStaffCount,
      lastActivityRef,
      updateSchoolField,
      updateHomeHero,
      updateProfil,
      updateFungsionaris,
      updateProgramKerja,
      updateInstagramPosts,
      handleSave,
      performLogout,
    };
  }, [
    data,
    csrfToken,
    sessionId,
    isDirty,
    status,
    activeDeptIndex,
    totalStaffCount,
    updateSchoolField,
    updateHomeHero,
    updateProfil,
    updateFungsionaris,
    updateProgramKerja,
    updateInstagramPosts,
    handleSave,
    performLogout,
  ]);

  if (!authChecked || !contextValue) {
    return (
      <div className="min-h-screen bg-[#f1f5f9] text-[#212b36] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="w-8 h-8 text-[#BA9A58] animate-spin" />
        <span className="text-sm font-semibold tracking-wide text-slate-600">
          Memverifikasi Sesi & Memuat Dashboard Kesantika...
        </span>
      </div>
    );
  }

  return (
    <AdminContext.Provider value={contextValue}>
      {children}
    </AdminContext.Provider>
  );
}
