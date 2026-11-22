"use client";

import { memo } from "react";
import { FileText, Plus, Trash2 } from "lucide-react";
import { SiteData } from "@/lib/site-data";
import { smInputClass } from "../types";
import { showActionToast, confirmDelete } from "../swal";

interface FeedPanelProps {
  instagramPosts: SiteData["instagramPosts"];
  onChange: (updated: SiteData["instagramPosts"]) => void;
  onFocusModule: () => void;
}

export default memo(function FeedPanel({
  instagramPosts,
  onChange,
  onFocusModule,
}: FeedPanelProps) {
  function handlePostChange(index: number, field: string, value: string) {
    const updatedPosts = [...instagramPosts];
    updatedPosts[index] = { ...updatedPosts[index], [field]: value };
    onChange(updatedPosts);
  }

  function addInstagramPost() {
    onFocusModule();
    onChange([
      ...instagramPosts,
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
    ]);
    showActionToast("Kartu postingan IG baru ditambahkan!");
  }

  async function removeInstagramPost(index: number) {
    const confirmed = await confirmDelete(`Postingan #${index + 1}`);
    if (!confirmed) return;

    onChange(instagramPosts.filter((_, i) => i !== index));
    showActionToast(`Postingan #${index + 1} dihapus`, "info");
  }

  return (
    <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <FileText className="w-4 h-4 text-[#BA9A58]" />
          <h2 className="text-base font-bold text-[#212b36]">
            Daftar Postingan Instagram ({instagramPosts.length} Item)
          </h2>
        </div>

        <button
          type="button"
          onClick={addInstagramPost}
          className="bg-[#BA9A58] hover:bg-[#503acc] text-white text-xs font-semibold px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Tambah Post Baru
        </button>
      </div>

      <div className="p-6 space-y-4">
        {instagramPosts.map((post, index) => (
          <div
            key={post.id}
            className="bg-[#f8fafc] rounded-lg p-4 border border-[#dfe3e8] space-y-3"
          >
            <div className="flex items-center justify-between border-b border-[#dfe3e8] pb-2">
              <span className="text-xs font-bold text-[#BA9A58]">
                Postingan #{index + 1}
              </span>
              <button
                type="button"
                onClick={() => removeInstagramPost(index)}
                className="text-red-600 hover:text-red-800 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus Item
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Path Gambar
                </label>
                <input
                  type="text"
                  value={post.imageUrl}
                  onChange={(e) =>
                    handlePostChange(index, "imageUrl", e.target.value)
                  }
                  className={smInputClass}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Label / Tag
                </label>
                <input
                  type="text"
                  value={post.tag}
                  onChange={(e) =>
                    handlePostChange(index, "tag", e.target.value)
                  }
                  className={smInputClass}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#637381] mb-1">
                  Tanggal Posting
                </label>
                <input
                  type="text"
                  value={post.date}
                  onChange={(e) =>
                    handlePostChange(index, "date", e.target.value)
                  }
                  className={smInputClass}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
