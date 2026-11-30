import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSiteData } from "@/lib/site-data";

function normalizeHref(url?: string, fallback = "/kontak"): string {
  const trimmed = (url || "").trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    /^https?:\/\//i.test(trimmed)
  ) {
    return trimmed;
  }
  return trimmed.includes(".") ? `https://${trimmed}` : trimmed;
}

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteData = await getSiteData();
  const pendaftaranUrl = normalizeHref(
    siteData.homeHero?.primaryBtnUrl,
    "/kontak",
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar pendaftaranUrl={pendaftaranUrl} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
