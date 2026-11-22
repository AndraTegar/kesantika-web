"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { AdminProvider, useAdmin } from "@/components/admin/AdminContext";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import IdleCountdown from "@/components/admin/IdleCountdown";

function DashboardShell({ children }: { children: React.ReactNode }) {
  const {
    data,
    isDirty,
    status,
    setStatus,
    performLogout,
    lastActivityRef,
  } = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-[#212b36] flex">
      {/* Pengawas auto-logout 15 menit berjalan di background */}
      <span className="sr-only">
        <IdleCountdown
          lastActivityRef={lastActivityRef}
          onTimeout={() => performLogout(true)}
        />
      </span>

      <AdminSidebar
        shortName={data.schoolInfo.shortName}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          shortName={data.schoolInfo.shortName}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isDirty={isDirty}
          setSidebarOpen={setSidebarOpen}
          onLogout={() => performLogout(false)}
        />

        {/* Notifikasi Global Status Simpan */}
        {status.type !== "idle" && (
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <div
              className={`p-3.5 rounded-lg font-semibold text-xs sm:text-sm flex items-center justify-between border shadow-xs ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                  : status.type === "error"
                  ? "bg-red-50 text-red-900 border-red-200"
                  : "bg-indigo-50 text-indigo-900 border-indigo-200"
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
          </div>
        )}

        {/* Konten Halaman Masing-Masing Route */}
        <div className="flex-1 flex flex-col">{children}</div>
      </div>
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminProvider>
      <DashboardShell>{children}</DashboardShell>
    </AdminProvider>
  );
}