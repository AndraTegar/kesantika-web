import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Calendar } from "lucide-react";
import { getSiteData } from "@/lib/site-data";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const BEHOLD_FEED_URL = "https://feeds.behold.so/2TJ2CyHFueYJVzRmPu2z";

interface IgPost {
  id: string;
  imageUrl: string;
  caption: string;
  date: string;
  postUrl: string;
  tag: string;
}

const FALLBACK_POSTS: IgPost[] = [
  {
    id: "1",
    imageUrl: "/images/ig-post-1.jpg",
    caption:
      "Selamat datang keluarga baru Kesantika UNNES! Semoga menjadi wadah bertumbuh, berproses, dan berkarya bersama. ✨🔥 #KesantikaUNNES #UNNES",
    date: "Terbaru",
    postUrl: "https://www.instagram.com/p/DeyY7sTE_Sw/?img_index=1",
    tag: "Kegiatan",
  },
  {
    id: "2",
    imageUrl: "/images/ig-post-2.jpg",
    caption:
      "Open Recruitment Pengurus & Anggota Baru telah resmi dibuka! Jangan lewatkan kesempatan untuk bergabung bersama kami tahun ini. 📌",
    date: "Terbaru",
    postUrl: "https://www.instagram.com/p/DewW8P2k0zp/?img_index=1",
    tag: "Info Pendaftaran",
  },
  {
    id: "3",
    imageUrl: "/images/ig-post-3.jpg",
    caption:
      "Dokumentasi kegiatan rapat kerja dan upgrading pengurus periode ini. Satu langkah lebih dekat menuju kolaborasi yang berdampak! 🙌",
    date: "Terbaru",
    postUrl: "https://www.instagram.com/p/DemZp-Ek_nh/?img_index=1",
    tag: "Dokumentasi",
  },
];

async function getInstagramPosts(): Promise<IgPost[]> {
  if (!BEHOLD_FEED_URL) return FALLBACK_POSTS;

  try {
    const res = await fetch(BEHOLD_FEED_URL, {
      next: { revalidate: 1800 },
    });

    if (!res.ok) return FALLBACK_POSTS;

    const data = await res.json();
    const posts = Array.isArray(data) ? data : data.posts;

    if (!posts || posts.length === 0) return FALLBACK_POSTS;

    return posts.slice(0, 3).map((item: any) => ({
      id: item.id,
      imageUrl:
        item.mediaType === "VIDEO"
          ? item.thumbnailUrl || item.mediaUrl
          : item.sizes?.medium?.mediaUrl || item.mediaUrl,
      caption: item.caption || "Lihat postingan lengkapnya di Instagram kami.",
      date: new Date(item.timestamp).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      postUrl: item.permalink,
      tag:
        item.mediaType === "CAROUSEL_ALBUM"
          ? "Album"
          : item.mediaType === "VIDEO"
            ? "Reels"
            : "Postingan",
    }));
  } catch {
    return FALLBACK_POSTS;
  }
}

export default async function HomePage() {
  const siteData = await getSiteData();
  const SCHOOL_INFO = siteData.schoolInfo;
  const HOME_HERO = siteData.homeHero;

  const heroBg = HOME_HERO.backgroundImage || "/images/utama-background.jpeg";
  const heroTitle = HOME_HERO.title || "Selamat Datang di";
  const heroHighlight = HOME_HERO.highlight || SCHOOL_INFO.name;
  const heroSubtitle = HOME_HERO.subtitle || SCHOOL_INFO.tagline;

  // Ambil data postingan IG
  const posts = await getInstagramPosts();

  return (
    <div className="bg-white text-[#101820]">
      {/* 1. HERO SECTION DINAMIS DARI ADMIN */}
      <section className="relative bg-[#101820] text-white py-28 lg:py-40 overflow-hidden">
        <Image
          src={heroBg}
          alt={`Background ${heroHighlight}`}
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/80 to-[#101820]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
              {heroTitle}{" "}
              <span className="text-[#BB9E5F]">{heroHighlight}</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed mb-10">
              {heroSubtitle}
            </p>

            {(() => {
              const primaryHref = normalizeHref(
                HOME_HERO.primaryBtnUrl,
                "/kontak",
              );
              const isPrimaryExternal = /^https?:\/\//i.test(primaryHref);

              const secondaryHref = normalizeHref(
                HOME_HERO.secondaryBtnUrl,
                "/profil",
              );
              const isSecondaryExternal = /^https?:\/\//i.test(secondaryHref);

              return (
                <div className="flex flex-wrap items-center gap-4">
                  {HOME_HERO.primaryBtnText &&
                    (isPrimaryExternal ? (
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#971A17] hover:bg-[#7a1512] text-white font-bold px-8 py-4 rounded-full transition-colors inline-flex items-center gap-2 shadow-lg"
                      >
                        {HOME_HERO.primaryBtnText}
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    ) : (
                      <Link
                        href={primaryHref}
                        className="bg-[#971A17] hover:bg-[#7a1512] text-white font-bold px-8 py-4 rounded-full transition-colors inline-flex items-center gap-2 shadow-lg"
                      >
                        {HOME_HERO.primaryBtnText}
                        <ArrowUpRight className="w-5 h-5" />
                      </Link>
                    ))}

                  {HOME_HERO.secondaryBtnText &&
                    (isSecondaryExternal ? (
                      <a
                        href={secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-full transition-colors"
                      >
                        {HOME_HERO.secondaryBtnText}
                      </a>
                    ) : (
                      <Link
                        href={secondaryHref}
                        className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-full transition-colors"
                      >
                        {HOME_HERO.secondaryBtnText}
                      </Link>
                    ))}
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 2. FEED POSTINGAN INSTAGRAM */}
      <section className="bg-[#F4F6F8] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
                Terbaru di Instagram
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-xl">
                Ikuti keseruan kegiatan, pengumuman, dan dokumentasi terbaru
                kami langsung melalui Instagram resmi Kesantika.
              </p>
            </div>

            <a
              href={SCHOOL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#101820] hover:bg-[#971A17] text-white text-sm font-bold px-6 py-3.5 rounded-full inline-flex items-center gap-2.5 w-fit transition-colors shrink-0"
            >
              <InstagramIcon className="w-4 h-4" />
              Ikuti Kami di Instagram
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <a
                key={post.id}
                href={post.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-[#101820] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 shadow-xs"
              >
                <div>
                  <div className="relative aspect-square w-full bg-slate-200 overflow-hidden">
                    <Image
                      src={post.imageUrl}
                      alt={post.caption}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <span className="absolute top-4 left-4 z-10 text-xs font-extrabold text-white bg-[#101820]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full">
                      {post.tag}
                    </span>

                    <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#101820] flex items-center justify-center group-hover:bg-[#971A17] group-hover:text-white transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-3">
                      <span className="text-[#101820]">
                        @{SCHOOL_INFO.instagramUsername}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {post.caption}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <InstagramIcon className="w-3.5 h-3.5" />
                    Instagram Resmi
                  </span>

                  <span className="text-[#971A17] group-hover:underline inline-flex items-center gap-1">
                    Lihat Selengkapnya
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function normalizeHref(url?: string, fallback = "/"): string {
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
