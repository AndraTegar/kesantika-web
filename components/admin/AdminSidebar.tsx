"use client";

import { memo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, ExternalLink, Database, X } from "lucide-react";
import { ADMIN_NAV_ITEMS } from "./types";
import Image from "next/image";

interface AdminSidebarProps {
  shortName: string;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const PUBLIC_LINKS = [
  { label: "Beranda Utama", href: "/" },
  { label: "Profil Organisasi", href: "/profil" },
  { label: "Halaman Fungsionaris", href: "/fungsionaris" },
  { label: "Daftar Program Kerja", href: "/progja" },
  { label: "Halaman Kontak", href: "/kontak" },
];

export default memo(function AdminSidebar({
  shortName,
  sidebarOpen,
  setSidebarOpen,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const isDashboardHome = pathname === "/admin";

  return (
    <>
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#B32222] text-[#919eab] flex flex-col shrink-0 transition-transform duration-200 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between gap-2 border-b border-white/10 shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
            <Image
              src="/images/logo.svg"
              alt={shortName || "Logo"}
              width={36}
              height={36}
              priority
              className="w-9 h-9 object-contain shrink-0"
            />
            <span className="font-bold text-base text-white tracking-tight truncate">
              {shortName}{" "}
              <span className="text-[#BA9A58] font-extrabold">Admin</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-300 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          <div>
            <Link
              href="/admin"
              onClick={() => setSidebarOpen(false)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                isDashboardHome
                  ? "bg-[#BA9A58]/20 text-white font-semibold"
                  : "text-[#F2ECC3] hover:text-white hover:bg-white/5"
              }`}
            >
              <LayoutGrid
                className={`w-4 h-4 ${isDashboardHome ? "text-[#BA9A58]" : ""}`}
              />
              <span>Dashboard Utama</span>
            </Link>
          </div>

          <div>
            <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-white/80">
              Halaman Manajemen
            </p>
            <nav className="space-y-1">
              {ADMIN_NAV_ITEMS.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#BA9A58]/20 text-white font-semibold"
                        : "text-[#F2ECC3] hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <item.icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-[#BA9A58]" : ""
                      }`}
                    />
                    <span className="truncate">{item.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
});
