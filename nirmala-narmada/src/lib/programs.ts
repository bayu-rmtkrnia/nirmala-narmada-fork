// Work programs per cluster. Shaped like the CMS documents that will replace this file: fixed
// fields every program has, optional facts, and a free list of content blocks per program.
// Source: the 2027 proposal (pages 15-16). `summary`, `villages`, `audience` and "Rencana kegiatan"
// come from the previous site (js/data.js), which only has them for two of the Soshum programs.
// Never fill a missing field with a guess: the pages simply leave it out.

export type ProgramStatus = "Rencana" | "Berjalan" | "Selesai";

export type Block =
  | { type: "list"; title: string; items: string[] }
  | { type: "topics"; title: string; items: { name: string; text: string }[] };

export type Program = {
  slug: string;
  name: string;
  fullName: string;
  status: ProgramStatus;
  /** Sustainable Development Goals, by number. */
  sdgs: SdgNumber[];
  /** Short lines for the cluster page. */
  highlights: string[];
  summary?: string;
  villages?: string;
  audience?: string;
  blocks: Block[];
};

export type Cluster = {
  slug: string;
  name: string;
  fullName: string;
  programs: Program[];
};

export const sdgNames = {
  3: "Kehidupan Sehat dan Sejahtera",
  4: "Pendidikan Berkualitas",
  5: "Kesetaraan Gender",
  8: "Pekerjaan Layak dan Pertumbuhan Ekonomi",
  9: "Industri, Inovasi, dan Infrastruktur",
  10: "Berkurangnya Kesenjangan",
  16: "Perdamaian, Keadilan, dan Kelembagaan yang Tangguh",
  17: "Kemitraan untuk Mencapai Tujuan",
};
export type SdgNumber = keyof typeof sdgNames;

const focus = (items: string[]) => ({
  highlights: items,
  block: { type: "list", title: "Fokus program", items } satisfies Block,
});

const gempita = focus(["Pengembangan kewirausahaan dan penguatan ekonomi lokal", "Penguatan kapasitas dan daya saing UMKM"]);
const sekar = focus([
  "Penguatan literasi dasar dan pendidikan nonformal",
  "Pemerataan kesempatan belajar bagi masyarakat lintas usia",
  "Kolaborasi dan pemberdayaan masyarakat berbasis komunitas",
]);
const pendar = focus(["Pemberdayaan perempuan dan kesetaraan gender", "Penguatan perlindungan perempuan dan anak"]);
const lentera = focus(["Perluasan akses pendidikan kesetaraan (Paket A, B, dan C)", "Pemerataan akses memperoleh pendidikan"]);
const tangkas = focus(["Pengembangan kompetensi generasi muda", "Peningkatan keterampilan dan akses kesempatan kerja"]);

const clusters: Cluster[] = [
  {
    slug: "soshum",
    name: "Soshum",
    fullName: "Sosial Humaniora",
    programs: [
      {
        slug: "gempita-umkm",
        name: "GEMPITA UMKM",
        fullName: "Gerakan Ekonomi Maju, Produktif, Tangguh UMKM",
        status: "Rencana",
        sdgs: [8, 9],
        highlights: gempita.highlights,
        summary: "Pendampingan pelaku usaha dari pencatatan keuangan sampai QRIS, Google Maps, dan jejaring pemasaran.",
        villages: "Keru dan Mekarsari",
        audience: "UMKM pangan Mekarsari, usaha potensial Keru, dan pemuda",
        blocks: [
          gempita.block,
          {
            type: "list",
            title: "Rencana kegiatan",
            items: [
              "Pendataan UMKM dan kendala usaha",
              "Pelatihan cashflow, HPP, SOP, dan media sosial",
              "Pendampingan PIRT dan halal",
              "QRIS dan Google Maps untuk usaha",
            ],
          },
        ],
      },
      {
        slug: "suluh",
        name: "SULUH",
        fullName: "Sosialisasi Ilmu dan Literasi Universal Hidup",
        status: "Rencana",
        sdgs: [3, 4, 8, 16],
        highlights: ["Psikoedukasi remaja sehat", "Perencanaan masa depan", "Literasi keuangan", "Literasi digital"],
        blocks: [
          {
            type: "topics",
            title: "Materi",
            items: [
              { name: "Psikoedukasi Remaja Sehat", text: "Kesehatan reproduksi, kesehatan mental, dan pencegahan adiksi." },
              { name: "Perencanaan Masa Depan", text: "Minat dan potensi diri, eksplorasi pendidikan, serta konsultasi jurusan." },
              { name: "Literasi Keuangan", text: "Cinta, Bangga, Paham Rupiah dan Digital Financial Literacy." },
              { name: "Literasi Digital", text: "Keamanan bermedia digital secara bijak dan produktif." },
            ],
          },
        ],
      },
      {
        slug: "sekar",
        name: "SEKAR",
        fullName: "Sinergi Edukasi, Keaksaraan, dan Akses Ruang Belajar",
        status: "Rencana",
        sdgs: [4, 10, 17],
        highlights: sekar.highlights,
        summary: "Pojok literasi lintas usia yang dikelola karang taruna dan PKK setelah KKN selesai.",
        villages: "Keru dan Mekarsari",
        audience: "Warga dengan keterbatasan literasi, karang taruna, dan PKK",
        blocks: [
          sekar.block,
          {
            type: "list",
            title: "Rencana kegiatan",
            items: ["Pembangunan pojok literasi", "Pelatihan fasilitator lokal", "Pemulihan calistung", "Jadwal dan modul pengelolaan"],
          },
        ],
      },
      {
        slug: "pendar",
        name: "PENDAR",
        fullName: "Pemberdayaan Perempuan dan Ketahanan Keluarga",
        status: "Rencana",
        sdgs: [5, 16],
        highlights: pendar.highlights,
        blocks: [pendar.block],
      },
      {
        slug: "lentera",
        name: "LENTERA",
        fullName: "Layanan Edukasi dan Fasilitasi Pendidikan Kesetaraan",
        status: "Rencana",
        sdgs: [4, 10],
        highlights: lentera.highlights,
        blocks: [lentera.block],
      },
      {
        slug: "tangkas",
        name: "TANGKAS",
        fullName: "Talenta dan Keterampilan Generasi Muda untuk Kesiapan Kerja",
        status: "Rencana",
        sdgs: [4, 8],
        highlights: tangkas.highlights,
        blocks: [tangkas.block],
      },
    ],
  },
];

export const getClusters = () => clusters;
export const getCluster = (slug: string) => clusters.find((c) => c.slug === slug);

export const clusterPath = (cluster: Cluster) => `/program-kerja/${cluster.slug}`;
export const programPath = (cluster: Cluster, program: Program) => `${clusterPath(cluster)}/${program.slug}`;
