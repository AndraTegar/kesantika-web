import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Users,
  Crown,
  BriefcaseBusiness,
  Wallet,
  ClipboardList,
} from "lucide-react";
import { getSiteData, Person } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Fungsionaris",
  description:
    "Kenali BPH dan seluruh fungsionaris Kesantika beserta departemen dan staffnya.",
};

function PersonCard({
  person,
  warna = "bg-[#101820]",
}: {
  person: Person;
  warna?: string;
  featured?: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#971A17] hover:shadow-xl">
      {/* FOTO PROFIL */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#F4F6F8]">
        {person.foto ? (
          <Image
            src={person.foto}
            alt={`Foto ${person.nama}`}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`flex h-24 w-24 items-center justify-center rounded-full ${warna} text-3xl font-black text-white`}
            >
              {person.inisial}
            </div>
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#971A17] shadow-sm">
          {person.jabatan}
        </span>
      </div>

      {/* NAMA DAN JABATAN */}
      <div className="p-4 sm:p-5">
        <h3 className="text-base font-black leading-snug text-[#101820] sm:text-lg">
          {person.nama}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
          {person.jabatan}
        </p>

        <div
          className={`mt-4 h-1 w-9 rounded-full ${warna} transition-all duration-300 group-hover:w-16`}
        />
      </div>
    </article>
  );
}

export default async function FungsionarisPage() {
  const siteData = await getSiteData();
  const {
    bph: BPH,
    sekretaris: SEKRETARIS,
    bendahara: BENDAHARA,
    divisi: DIVISI,
  } = siteData.fungsionaris;

  return (
    <main className="overflow-hidden bg-white text-[#101820]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101820] px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32">
        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-[#971A17]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#00AED6]/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
            <Users className="h-4 w-4 text-[#BB9E5F]" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Keluarga Kesantika
            </span>
          </div>

          <h1 className="mb-6 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Fungsionaris dalam organisasi{" "}
            <span className="text-[#BB9E5F]">Kesantika UNNES.</span>
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Kenalan sama Badan Pengurus Harian dan seluruh fungsionaris.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#bph"
              className="inline-flex items-center gap-2 rounded-full bg-[#971A17] px-6 py-3.5 font-bold text-white transition-colors hover:bg-[#7d1512]"
            >
              Pengurus Inti <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#divisi"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 font-bold text-white transition-colors hover:bg-white/10"
            >
              Jelajahi Divisi <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* BPH */}
      <section
        id="bph"
        className="scroll-mt-8 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <span className="rounded-full bg-[#971A17]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
              Badan Pengurus Harian
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Pengurus Inti
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
              Tim yang mengarahkan organisasi dan menjaga hubungan anggota serta
              mengarahkan kegiatan agar berjalan dengan benar.
            </p>
          </div>

          {/* Ketua dan Wakil */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {BPH.map((person, idx) => (
              <div
                key={`${person.jabatan}-${idx}`}
                className="rounded-[2rem] border border-slate-200 bg-[#F4F6F8] p-5 sm:p-8"
              >
                <div className="mb-5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
                  <Crown className="h-4 w-4" />
                  Pimpinan Organisasi
                </div>
                <PersonCard
                  person={person}
                  warna={person.warna || "bg-[#971A17]"}
                  featured
                />
              </div>
            ))}
          </div>

          {/* Sekretaris dan Bendahara */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#971A17] text-white">
                  <ClipboardList className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black">Kesekretariatan</h3>
                  <p className="text-sm text-slate-500">
                    {SEKRETARIS.length} fungsionaris
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {SEKRETARIS.map((person, index) => (
                  <PersonCard
                    key={`${person.jabatan}-${index}`}
                    person={person}
                    warna={index === 1 ? "bg-[#93328E]" : "bg-[#971A17]"}
                  />
                ))}
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00AED6] text-white">
                  <Wallet className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black">Kebendaharaan</h3>
                  <p className="text-sm text-slate-500">
                    {BENDAHARA.length} fungsionaris
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {BENDAHARA.map((person, index) => (
                  <PersonCard
                    key={`${person.jabatan}-${index}`}
                    person={person}
                    warna={index === 1 ? "bg-[#FF8000]" : "bg-[#00AED6]"}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* DIVISI */}
      <section
        id="divisi"
        className="scroll-mt-8 bg-[#F4F6F8] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <span className="rounded-full bg-[#971A17]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
              Enam Departemen
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Bergerak dalam satu keluarga.
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
              Setiap divisi memiliki pimpinan dan staff dengan peran
              masing-masing untuk menjalankan tujuan dan program kerja
              Kesantika.
            </p>
          </div>

          <div className="space-y-10">
            {DIVISI.map((divisi, index) => (
              <section
                key={divisi.nama}
                id={`divisi-${index + 1}`}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm"
              >
                {/* Header divisi */}
                <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${divisi.warna} text-white`}
                    >
                      <BriefcaseBusiness className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
                        Departemen 0{index + 1}
                      </p>
                      <h3 className="mt-1 text-2xl font-black">{divisi.nama}</h3>
                    </div>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-slate-600">
                    {divisi.deskripsi}
                  </p>
                </div>

                <div className="border-t border-slate-100 p-6 sm:p-8">
                  {/* Kadep dan Wakadep */}
                  <div className="mb-8">
                    <h4 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-[#101820]">
                      Pimpinan Departemen
                    </h4>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <PersonCard person={divisi.kadep} warna={divisi.warna} />
                      <PersonCard
                        person={divisi.wakadep}
                        warna="bg-[#101820]"
                      />
                    </div>
                  </div>

                  {/* Staf */}
                  <div className="border-t border-slate-100 pt-7">
                    <div className="mb-5 flex items-center gap-2">
                      <Users className="h-5 w-5 text-[#971A17]" />
                      <h4 className="text-sm font-extrabold uppercase tracking-widest">
                        Staff Departemen
                      </h4>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                        {divisi.staf.length} orang
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {divisi.staf.map((person, staffIndex) => (
                        <PersonCard
                          key={`${divisi.nama}-${staffIndex}`}
                          person={person}
                          warna="bg-[#101820]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2.5rem] bg-[#971A17] p-8 text-white sm:p-12 lg:flex-row lg:p-14">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-white/75">
              Kesantika UNNES
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Satu Keluarga Untuk Pekalongan Jaya.
            </h2>
            <p className="mt-4 leading-relaxed text-white/90">
              Setiap fungsionaris memiliki peran penting dalam perjalanan
              Kesantika.
            </p>
          </div>

          <a
            href="/kontak"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#101820] px-8 py-4 font-bold text-white transition-colors hover:bg-slate-800"
          >
            Hubungi Kami
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </main>
  );
}