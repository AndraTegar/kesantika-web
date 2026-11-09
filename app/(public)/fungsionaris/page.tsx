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

export const metadata: Metadata = {
  title: "Fungsionaris",
  description:
    "Kenali BPH dan seluruh fungsionaris Kesantika beserta departemen dan staffnya.",
};

type Person = {
  nama: string;
  jabatan: string;
  inisial: string;
  foto?: string;
};

type Department = {
  nama: string;
  deskripsi: string;
  warna: string;
  kadep: Person;
  wakadep: Person;
  staf: Person[];
};

const BPH = [
  {
    nama: "Najwa Sakinah",
    jabatan: "Ketua Umum",
    inisial: "N",
    warna: "bg-[#971A17]",
    foto: "/images/PH/Najwa.JPG", //Cari foto di resource 
  },
  {
    nama: "Farkhan Kurniawan",
    jabatan: "Wakil Ketua Umum",
    inisial: "F",
    warna: "bg-[#00AED6]",
    foto: "/images/PH/Farkhan.JPG",
  },
];

const SEKRETARIS = [
  { nama: "Nafisah Khoirotuzzulfa", jabatan: "Sekretaris 1", inisial: "S", foto:"/images/PH/Sasha.jpg" },
  { nama: "Dwi Nihlatuzzarina", jabatan: "Sekretaris 2", inisial: "A", foto:"/images/PH/Arina.jpg" },
  { nama: "Aisyah Rahma N.", jabatan: "Sekretaris 3", inisial: "L", foto:"/images/PH/Lala.jpg" },
];

const BENDAHARA = [
  { nama: "Livia Ayu Febriana", jabatan: "Bendahara 1", inisial: "L", foto:"/images/PH/Livia.jpg" },
  { nama: "Ikkhil Ghina Nabila", jabatan: "Bendahara 2", inisial: "A", foto:"/images/PH/Ghina.jpg" },
  { nama: "Habibatun Nisa", jabatan: "Bendahara 3", inisial: "H", foto:"/images/PH/Habiba.jpg" },
];

const DIVISI: Department[] = [
  {
    nama: "Ekokraf",
    deskripsi: "Berperan untuk penjualan dan pembelian.",
    warna: "bg-[#971A17]",
    kadep: { nama: "Muhaammad Umdatus Salik", jabatan: "Kepala Departemen", inisial: "S", foto:"/images/Ekokraf/Salik.jpg" },
    wakadep: { nama: "Fitria Maulida", jabatan: "Wakil Kepala Departemen", inisial: "F", foto:"/images/Ekokraf/Fitra.jpg" },
    staf: [
      { nama: "Khasanah Nurul Hajizah", jabatan: "Staff Ahli Departemen", inisial: "N", foto:"/images/Ekokraf/Nurul.jpg" },
      { nama: "Fatikha Annisaushabra", jabatan: "Staff Departemen", inisial: "N", foto:"/images/Ekokraf/Fatikha.jpg" },
      { nama: "Ayes Tsuraya Fairuzia", jabatan: "Staff Departemen", inisial: "A", foto:"/images/Ekokraf/Ayes.JPG" },
      { nama: "Muhammad Rizqi Dinihari", jabatan: "Staff Departemen", inisial: "R", foto:"/images/Ekokraf/Dinihari.jpg"},
      { nama: "M. Firdaus Nuzula", jabatan: "Staff Departemen", inisial: "I", foto:"/images/Ekokraf/Iyus.jpg"},
      { nama: "Muhammad Rofiul Antoni", jabatan: "Staff Departemen", inisial: "A", foto:"/images/Ekokraf/Anton.jpg"},
    ],
  },
  {
    nama: "Medkraf",
    deskripsi: "Menangani untuk menyebarkan informasi di media sosial.",
    warna: "bg-[#00AED6]",
    kadep: { nama: "Ananda Savitri", jabatan: "Kepala Departemen", inisial: "A", foto: "/images/Medkraf/Ananda.JPG" },
    wakadep: { nama: "Ayu Kurnia", jabatan: "Wakil Kepala Departemen", inisial: "N", foto: "/images/Medkraf/Nia.jpg" },
    staf: [
      { nama: "Ananda Aulya Firdaus", jabatan: "Staff Departemen", inisial: "F", foto: "/images/Medkraf/Nanda.jpg" },
      { nama: "M. Nayif Musthofa", jabatan: "Staff Departemen", inisial: "N", foto: "/images/Medkraf/Nayif.JPG" },
      { nama: "Bagas Surya Adi Pratama", jabatan: "Staff Departemen", inisial: "B", foto: "/images/Medkraf/Bagas.JPG" },
      { nama: "Muh. Isa Madani", jabatan: "Staff Departemen", inisial: "I", foto: "/images/Medkraf/Isa.JPG" },
      { nama: "Syafiq Evan Al Hakeem", jabatan: "Staff Departemen", inisial: "E", foto: "/images/Medkraf/Evan.jpg" },
    ],
  },
  {
    nama: "Minat & Bakat",
    deskripsi: "Mewadahi minat dan bakat fungsio dan masyarakat untuk dikembangkan",
    warna: "bg-[#93328E]",
    kadep: { nama: "Diva Maulana Farid", jabatan: "Kepala Departemen", inisial: "D", foto:"/images/Mikat/Diva.jpeg" },
    wakadep: { nama: "Muhammad Miftah Abdullah", jabatan: "Wakil Kepala Departemen", inisial: "A", foto:"/images/Mikat/Abdul.jpeg" },
    staf: [
      { nama: "Sidqon Lutfi Andaffa", jabatan: "Staff Departemen", inisial: "L", foto:"/images/Mikat/Lutfi.jpeg" },
      { nama: "Moh. Rifqi Hibatullah", jabatan: "Staff Departemen", inisial: "I", foto:"/images/Mikat/Ibat.jpeg" },
      { nama: "M. Ridwan", jabatan: "Staff Departemen", inisial: "R", foto:"/images/Mikat/Ridwan.jpeg" },
      { nama: "Azriel Badiaraja Purba", jabatan: "Staff Departemen", inisial: "R", foto:"/images/Mikat/Raja.jpeg" },
      { nama: "Alif Fathi Thilal", jabatan: "Staff Departemen", inisial: "A", foto:"/images/Mikat/Alif.jpeg" },
      { nama: "M. Reyhan Fillah Ar Rasyid", jabatan: "Staff Departemen", inisial: "R", foto:"/images/Mikat/Rehan.jpeg" },
    ],
  },
  {
    nama: "Public Relation",
    deskripsi: "Menjalin hubungan eksternal organisasi.",
    warna: "bg-[#FF8000]",
    kadep: { nama: "Naila Manzila", jabatan: "Kepala Departemen", inisial: "N", foto:"/images/PR/Manzila.jpg" },
    wakadep: { nama: "Adinda Dwi Rahma", jabatan: "Wakil Kepala Departemen", inisial: "D", foto:"/images/PR/Adinda.jpg" },
    staf: [
      { nama: "Haryatmo Dwi Setiaji", jabatan: "Staff Departemen", inisial: "A", foto:"/images/PR/Setiaji.jpg" },
      { nama: "Kalila Syifa'", jabatan: "Staff Departemen", inisial: "L", foto:"/images/PR/Kalila.jpg" },
      { nama: "Hasna Kamila", jabatan: "Staff Departemen", inisial: "K", foto:"/images/PR/Kala.jpg" },
      { nama: "Arnika Syauqiya Yulieta", jabatan: "Staff Departemen", inisial: "A", foto:"/images/PR/Arnika.JPG" },
      { nama: "Aqilah Nadiroh", jabatan: "Staff Departemen", inisial: "A", foto:"/images/PR/Aqilah.jpg" },
    ],
  },
  {
    nama: "Sosial Masyarakat",
    deskripsi: "Menangani pengabdian ke masyarakat.",
    warna: "bg-[#971A17]",
    kadep: { nama: "Nadhifatul Asyifa'", jabatan: "Kepala Departemen", inisial: "N", foto:"/images/SOSMAS/Nadhifa.jpg" },
    wakadep: { nama: "Zulfa Ida Eliza", jabatan: "Wakil Kepala Departemen", inisial: "Z", foto:"/images/SOSMAS/Eliz.JPG" },
    staf: [
      { nama: "Muh. Noval Adib", jabatan: "Staff Departemen", inisial: "N", foto:"/images/SOSMAS/Adib.jpg" },
      { nama: "Mei Diana Rizkiwati", jabatan: "Staff Departemen", inisial: "M", foto:"/images/SOSMAS/Mei.jpg" },
      { nama: "Eldisya Dwita Ulfatina", jabatan: "Staff Departemen", inisial: "E", foto:"/images/SOSMAS/Eldys.jpg" },
      { nama: "Alya Qothrun Nada", jabatan: "Staff Departemen", inisial: "A", foto:"/images/SOSMAS/Alya.jpg" },
      { nama: "Nur Aini Azzahra", jabatan: "Staff Departemen", inisial: "A", foto:"/images/SOSMAS/Azza.jpg" },
    ],
  },
  {
    nama: "PSDM",
    deskripsi: "Mengembangkan dan memberdayakan masyarakat.",
    warna: "bg-[#00AED6]",
    kadep: { nama: "Muhammad Satriyo Nugroho", jabatan: "Kepala Departemen", inisial: "S", foto:"/images/PSDM/Satrio.jpeg" },
    wakadep: { nama: "Amanda Attalia", jabatan: "Wakil Kepala Departemen", inisial: "A", foto:"/images/PSDM/Amanda.jpeg" },
    staf: [
      { nama: "Mayash Stefany", jabatan: "Staff Departemen", inisial: "M", foto:"/images/PSDM/Mayash.jpeg" },
      { nama: "Aulia Fadhilah Azzahrah", jabatan: "Staff Departemen", inisial: "D", foto:"/images/PSDM/Dila.JPG" },
      { nama: "Faizatin Naily", jabatan: "Staff Departemen", inisial: "N", foto:"/images/PSDM/Naily.jpg" },
      { nama: "Muhammad Naufal Hanif", jabatan: "Staff Departemen", inisial: "H", foto:"/images/PSDM/Hanif.jpg" },
      { nama: "Eka Prima Aji", jabatan: "Staff Departemen", inisial: "A", foto:"/images/PSDM/Aji.jpg" },
    ],
  },
];


function PersonCard({
  person,
  warna = "bg-[#101820]",
  featured = false,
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
            <div className={`flex h-24 w-24 items-center justify-center rounded-full ${warna} text-3xl font-black text-white`}>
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


export default function FungsionarisPage() {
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
      <section id="bph" className="scroll-mt-8 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <span className="rounded-full bg-[#971A17]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
              Badan Pengurus Harian
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Pengurus Inti
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
              Tim yang mengarahkan organisasi dan menjaga hubungan anggota
              serta mengarahkan kegiatan agar berjalan dengan benar.
            </p>
          </div>

          {/* Ketua dan Wakil */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {BPH.map((person) => (
              <div
                key={person.jabatan}
                className="rounded-[2rem] border border-slate-200 bg-[#F4F6F8] p-5 sm:p-8"
              >
                <div className="mb-5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
                  <Crown className="h-4 w-4" />
                  Pimpinan Organisasi
                </div>
                <PersonCard person={person} warna={person.warna} featured />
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
                  <p className="text-sm text-slate-500">3 fungsionaris</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {SEKRETARIS.map((person, index) => (
                  <PersonCard
                    key={person.jabatan}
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
                  <p className="text-sm text-slate-500">3 fungsionaris</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {BENDAHARA.map((person, index) => (
                  <PersonCard
                    key={person.jabatan}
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
      <section id="divisi" className="scroll-mt-8 bg-[#F4F6F8] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <span className="rounded-full bg-[#971A17]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#971A17]">
              Enam Departemen
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Bergerak dalam satu keluarga.
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
              Setiap divisi memiliki pimpinan dan staff dengan peran masing-masing
              untuk menjalankan tujuan dan program kerja Kesantika.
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
                      <h3 className="mt-1 text-2xl font-black">
                        {divisi.nama}
                      </h3>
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
                      <PersonCard
                        person={divisi.kadep}
                        warna={divisi.warna}
                      />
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