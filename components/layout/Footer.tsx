import Link from "next/link";
import { SCHOOL_INFO, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-2">{SCHOOL_INFO.name}</h3>
          <p className="text-sm text-slate-400 mb-4">{SCHOOL_INFO.tagline}</p>
          <p className="text-sm text-slate-400">{SCHOOL_INFO.address}</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Tautan Cepat</h4>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Hubungi Kami</h4>
          <p className="text-sm text-slate-400">Telepon: {SCHOOL_INFO.phone}</p>
          <p className="text-sm text-slate-400 mt-1">Email: {SCHOOL_INFO.email}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-8 pt-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {SCHOOL_INFO.name}. Hak Cipta Dilindungi.
      </div>
    </footer>
  );
}