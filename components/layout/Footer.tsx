import Link from "next/link";
import { Lock } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { getSiteData } from "@/lib/site-data";

export default async function Footer() {
  "use cache";
  const siteData = await getSiteData();
  const SCHOOL_INFO = siteData.schoolInfo;

  return (
    <footer className="bg-[#101820] text-slate-300 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-white font-black text-xl mb-3">
            {SCHOOL_INFO.name}
          </h3>
          <p className="text-sm text-slate-400 mb-4 leading-relaxed">
            {SCHOOL_INFO.tagline}
          </p>
          <p className="text-sm text-slate-400">{SCHOOL_INFO.address}</p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Navigasi</h4>
          <ul className="space-y-2.5 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-[#BB9E5F] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Hubungi Kami</h4>
          <p className="text-sm text-slate-400">Telepon: {SCHOOL_INFO.phone}</p>
          <p className="text-sm text-slate-400 mt-2">
            Email: {SCHOOL_INFO.email}
          </p>
        </div>
      </div>

      {/* Baris Bawah: Copyright & Tombol Login Admin */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} {SCHOOL_INFO.name}. Hak Cipta Dilindungi.
        </p>

        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#BB9E5F] bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full font-bold transition-colors"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Portal Admin</span>
        </Link>
      </div>
    </footer>
  );
}