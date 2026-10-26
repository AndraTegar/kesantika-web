import Link from "next/link";
import { SCHOOL_INFO, NAV_LINKS } from "@/lib/constants";

export default async function Footer() {
  "use cache";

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
                  className="hover:text-[#971A17] transition-colors"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {SCHOOL_INFO.name}. Hak Cipta Dilindungi.
      </div>
    </footer>
  );
}