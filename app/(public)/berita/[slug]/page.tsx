import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { DUMMY_BERITA, SCHOOL_INFO } from "@/lib/constants";

interface Props {
  params: Promise<{ slug: string }>;
}

// Otomatis men-generate judul SEO per artikel berita
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const berita = DUMMY_BERITA.find((item) => item.slug === slug);

  if (!berita) return { title: "Berita Tidak Ditemukan" };

  return {
    title: `${berita.title} | ${SCHOOL_INFO.shortName}`,
    description: berita.excerpt,
  };
}

export default async function DetailBeritaPage({ params }: Props) {
  const { slug } = await params;
  const berita = DUMMY_BERITA.find((item) => item.slug === slug);

  if (!berita) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/berita" className="text-sm text-blue-700 hover:underline mb-6 inline-block">
        ← Kembali ke Daftar Berita
      </Link>
      <div className="mb-4">
        <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
          {berita.category}
        </span>
        <span className="text-xs text-slate-400 ml-3">{berita.publishedAt}</span>
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">{berita.title}</h1>
      <div className="prose prose-slate max-w-none bg-white p-6 rounded-xl border border-slate-200">
        <p className="text-slate-700 leading-relaxed">{berita.content}</p>
      </div>
    </article>
  );
}