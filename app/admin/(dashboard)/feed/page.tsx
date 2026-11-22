"use client";

import Link from "next/link";
import { Save, ChevronRight } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import FeedPanel from "@/components/admin/panels/FeedPanel";

export default function FeedPage() {
  const { data, updateInstagramPosts, handleSave, status } = useAdmin();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white rounded-lg border border-[#dfe3e8] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1.5 text-xs text-[#637381] mb-1.5">
            <Link href="/admin" className="hover:text-[#BA9A58]">
              Dashboard
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-[#212b36]">
              Feed Postingan IG
            </span>
          </nav>
          <h1 className="text-xl font-bold text-[#212b36]">
            Kelola Galeri Feed Instagram ({data.instagramPosts.length}{" "}
            Postingan)
          </h1>
          <p className="text-xs text-[#637381] mt-1">
            Atur kartu postingan Instagram pilihan yang ditampilkan di halaman
            beranda website.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleSave()}
          disabled={status.type === "saving"}
          className="bg-[#BA9A58] hover:bg-[#503acc] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-md inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          {status.type === "saving" ? "Menyimpan..." : "Simpan Feed IG"}
        </button>
      </div>

      <FeedPanel
        instagramPosts={data.instagramPosts}
        onChange={updateInstagramPosts}
        onFocusModule={() => {}}
      />
    </main>
  );
}
