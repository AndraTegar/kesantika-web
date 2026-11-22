"use client";

import { memo, useState, useRef, useEffect } from "react";
import {
  Menu,
  Search,
  Bell,
  LogOut,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

interface AdminHeaderProps {
  shortName: string;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isDirty: boolean;
  setSidebarOpen: (open: boolean) => void;
  onLogout: () => void;
}

export default memo(function AdminHeader({
  shortName,
  searchQuery,
  setSearchQuery,
  isDirty,
  setSidebarOpen,
  onLogout,
}: AdminHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Tutup dropdown otomatis jika klik di luar area profil
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-[#dfe3e8] px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 rounded-md text-[#637381] hover:bg-slate-100 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center bg-white border border-[#dfe3e8] focus-within:border-[#BA9A58] rounded-md px-3 py-1.5 w-64 md:w-80 transition-colors">
          <Search className="w-4 h-4 text-[#919eab] mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Cari modul pengaturan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-[#212b36] placeholder:text-[#919eab] outline-none w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div
          className={`hidden md:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${
            isDirty
              ? "bg-amber-50 text-amber-700 border-amber-200"
              : "bg-emerald-50 text-emerald-700 border-emerald-200"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isDirty ? "bg-amber-500 animate-ping" : "bg-emerald-500"
            }`}
          />
          <span>{isDirty ? "Belum Disimpan" : "Tersinkronisasi"}</span>
        </div>

        <div className="w-9 h-9 rounded-full bg-[#f1f5f9] flex items-center justify-center text-[#637381] relative">
          <Bell className="w-4 h-4" />
          {isDirty && (
            <span className="w-2 h-2 rounded-full bg-[#BA9A58] absolute top-2 right-2" />
          )}
        </div>

        {/* PROFIL POJOK KANAN ATAS DENGAN DROPDOWN LOGOUT */}
        <div
          ref={dropdownRef}
          className="relative pl-2 border-l border-[#dfe3e8]"
        >
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 p-1 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-[#BA9A58] text-white font-bold text-xs flex items-center justify-center shadow-xs">
              AD
            </div>
            <div className="hidden xl:block text-left">
              <p className="text-xs font-bold text-[#212b36] leading-none">
                Admin {shortName}
              </p>
              <p className="text-[10px] text-[#637381] mt-0.5">Administrator</p>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#637381] transition-transform duration-150 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Menu Dropdown Saat Profil Diklik */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg border border-[#dfe3e8] py-1.5 z-50">
              <div className="px-4 py-2.5 border-b border-[#dfe3e8]">
                <p className="text-xs font-bold text-[#212b36] truncate">
                  Admin {shortName}
                </p>
                <p className="text-[11px] text-emerald-600 font-medium inline-flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3 h-3" />
                  Sesi Aktif
                </p>
              </div>

              <div className="p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen(false);
                    onLogout();
                  }}
                  className="w-full px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50 rounded-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar Sesi (Logout)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
});
