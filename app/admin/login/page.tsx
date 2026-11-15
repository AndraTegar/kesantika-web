"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Lock,
  User,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  KeyRound,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [csrfToken, setCsrfToken] = useState<string>("");
  const [sessionId, setSessionId] = useState<string>("");
  const [loadingCsrf, setLoadingCsrf] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "idle" | "error" | "success";
    message: string;
  }>({ type: "idle", message: "" });

  // Ambil CSRF Token unik untuk sesi ini melalui AJAX saat halaman dibuka
  useEffect(() => {
    async function initCsrfSession() {
      try {
        const res = await fetch("/api/auth", {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
        });
        const data = await res.json();

        if (data.authenticated) {
          router.replace("/admin");
          return;
        }

        setCsrfToken(data.csrfToken);
        setSessionId(data.sessionId);
      } catch {
        setFeedback({
          type: "error",
          message: "Gagal menginisialisasi sesi keamanan CSRF.",
        });
      } finally {
        setLoadingCsrf(false);
      }
    }

    initCsrfSession();
  }, [router]);

  // Proses Login via AJAX dengan Header X-CSRF-Token
  async function handleAjaxLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!csrfToken || submitting) return;

    setSubmitting(true);
    setFeedback({ type: "idle", message: "" });

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
        },
        credentials: "same-origin",
        body: JSON.stringify({ username, password }),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setFeedback({
          type: "error",
          message: result.message || "Gagal masuk ke portal admin.",
        });
        setSubmitting(false);
        return;
      }

      setFeedback({
        type: "success",
        message: result.message,
      });

      // Alihkan ke dashboard cPanel setelah login sukses
      setTimeout(() => {
        router.replace("/admin");
      }, 600);
    } catch {
      setFeedback({
        type: "error",
        message: "Terjadi gangguan jaringan saat menghubungi server.",
      });
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#101820] text-white flex flex-col justify-between relative overflow-hidden p-4 sm:p-8">
      {/* Efek Cahaya Latar */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#971A17]/30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#BB9E5F]/20 blur-[120px]" />

      {/* Navigasi Kembali */}
      <div className="relative z-10 max-w-md w-full mx-auto pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-[#BB9E5F] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda Publik
        </Link>
      </div>

      {/* Kotak Login cPanel */}
      <div className="relative z-10 max-w-md w-full mx-auto my-8 bg-[#18222D] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#971A17] flex items-center justify-center font-black text-xl text-white shadow-lg">
            cP
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#BB9E5F]">
              Security Gateway
            </span>
            <h1 className="text-2xl font-black tracking-tight">
              Portal Admin Kesantika
            </h1>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
          Silakan masuk untuk mengelola konten website. Setiap sesi dilindungi
          dengan token CSRF kriptografis yang unik.
        </p>

        {/* Notifikasi Error / Sukses AJAX */}
        {feedback.type !== "idle" && (
          <div
            className={`mb-6 p-4 rounded-2xl text-xs font-bold flex items-start gap-2.5 border ${
              feedback.type === "error"
                ? "bg-red-500/10 border-red-500/30 text-red-300"
                : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
            }`}
          >
            {feedback.type === "error" ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <form onSubmit={handleAjaxLogin} className="space-y-5">
          {/* Input tersembunyi Token CSRF */}
          <input type="hidden" name="_csrf" value={csrfToken} />

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-300 mb-2">
              Username Admin
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full bg-[#101820] border border-white/15 focus:border-[#BB9E5F] rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-300 mb-2">
              Password Admin
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin..."
                className="w-full bg-[#101820] border border-white/15 focus:border-[#BB9E5F] rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loadingCsrf || submitting || !csrfToken}
            className="w-full bg-[#971A17] hover:bg-[#7d1512] disabled:opacity-50 text-white font-bold py-4 rounded-full transition-all inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            {submitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Memverifikasi Sesi & CSRF...
              </>
            ) : (
              <>
                Masuk ke cPanel Admin
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Info Sesi & Token CSRF Aktif */}
        <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>CSRF Token Active</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-slate-500">
            <KeyRound className="w-3.5 h-3.5 text-[#BB9E5F]" />
            <span>
              {loadingCsrf
                ? "Generating..."
                : `SID:${sessionId} / ${csrfToken.slice(0, 8)}...`}
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 text-center text-xs text-slate-500 pb-2">
        Protected by Per-Session HMAC-SHA256 CSRF Token
      </div>
    </div>
  );
}