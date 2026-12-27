// Work programs per cluster, shaped like the documents a CMS would hold: fixed fields every
// program has, optional facts, and a free list of content blocks per program.
// Source: the 2027 proposal, pages 13-23. `summary`, `villages`, `audience` and "Rencana Kegiatan"
// come from the previous site (js/data.js), which only has them for eight programs; the other
// summaries are drafts, see draftSummaries.
// Never fill a missing field with a guess: the pages simply leave it out.

export type ProgramStatus = "Rencana" | "Berjalan" | "Selesai";

export type Block =
  | { type: "list"; title: string; items: string[] }
  | { type: "topics"; title: string; items: { name: string; text: string }[] };

/** `stock`: not taken by the team; shown with the caption "Foto ilustrasi". */
export type Photo = { src: string; alt: string; stock?: boolean };

export type Program = {
  slug: string;
  name: string;
  fullName?: string;
  status: ProgramStatus;
  /** Sustainable Development Goals, by number. */
  sdgs: SdgNumber[];
  /** One line for lists and search results. */
  description: string;
  summary?: string;
  villages?: string[];
  audience?: string[];
  /** Illustration; the cluster's photo is used without one. */
  photo?: Photo;
  /** Photos of the team's own activities. Leave out until there are real ones: never stock. */
  gallery?: Photo[];
  blocks: Block[];
};

export type ClusterSlug = "saintek" | "agro" | "medika" | "soshum";

export type Cluster = {
  slug: ClusterSlug;
  name: string;
  /** Figma's color for the cluster's titles and lines, and one that is safe under small text. */
  color: string;
  colorDeep: string;
  /** The lighter end of the tint over the header photo. */
  tint: string;
  photo: Photo & { position: string };
  programs: Program[];
};

export const sdgNames = {
  1: "Tanpa Kemiskinan",
  2: "Tanpa Kelaparan",
  3: "Kehidupan Sehat dan Sejahtera",
  4: "Pendidikan Berkualitas",
  5: "Kesetaraan Gender",
  6: "Air Bersih dan Sanitasi Layak",
  7: "Energi Bersih dan Terjangkau",
  8: "Pekerjaan Layak dan Pertumbuhan Ekonomi",
  9: "Industri, Inovasi, dan Infrastruktur",
  10: "Berkurangnya Kesenjangan",
  11: "Kota dan Permukiman yang Berkelanjutan",
  12: "Konsumsi dan Produksi yang Bertanggung Jawab",
  13: "Penanganan Perubahan Iklim",
  14: "Ekosistem Lautan",
  15: "Ekosistem Daratan",
  16: "Perdamaian, Keadilan, dan Kelembagaan yang Tangguh",
  17: "Kemitraan untuk Mencapai Tujuan",
};
export type SdgNumber = keyof typeof sdgNames;

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Extra = Partial<Pick<Program, "status" | "summary" | "villages" | "audience" | "photo" | "gallery">> & {
  activities?: string[];
};

function program(
  name: string,
  fullName: string | undefined,
  sdgs: SdgNumber[],
  focus: string[] | Block,
  { activities, summary = draftSummaries[name], ...extra }: Extra = {},
): Program {
  const blocks: Block[] = [Array.isArray(focus) ? { type: "list", title: "Fokus Program", items: focus } : focus];
  if (activities) blocks.push({ type: "list", title: "Rencana Kegiatan", items: activities });
  const first = blocks[0].items[0];
  return {
    slug: slugify(name),
    name,
    fullName,
    status: "Rencana",
    sdgs,
    description: summary ?? fullName ?? (typeof first === "string" ? first : first.name),
    summary,
    blocks,
    ...extra,
  };
}

// Drafted from each program's focus points in the proposal, not yet checked by the team. Once a
// line is confirmed, move it into its program as `summary`.
const draftSummaries: Record<string, string> = {
  "PELITA DESA": "Percontohan lampu jalan tenaga surya supaya jalan desa lebih aman dilalui pada malam hari.",
  "SIRAM": "Mengajak warga memahami kaitan kualitas air dengan kesehatan, sambil memantau dan menjaga sumber air desa.",
  "LENTERA PMI": "Mendata keluarga pekerja migran untuk melihat kesenjangan sosial-ekonomi dan menyediakan data dasar penanggulangan kemiskinan.",
  "JENDELA NARMADA": "Platform digital untuk informasi dan karya inovasi Desa Keru dan Mekarsari, yang bisa diteruskan tim berikutnya.",
  "WASPADA DESA": "Menyiapkan warga menghadapi bencana dan bahaya terkait iklim lewat panduan darurat.",
  "PUGAR DESA": "Memperbaiki fasilitas publik desa bersama warga dan pemerintah desa agar kembali layak dan aman dipakai.",
  "GEMATER 1.0": "Edukasi merawat kesehatan kambing, domba, dan ayam, menjaga kebersihan kandang, serta mencegah penyakit yang menular antara hewan dan manusia.",
  "GEMATER 2.0": "Pelayanan kesehatan ternak, vaksinasi ND, suplemen mineral dan vitamin, serta perbaikan kebersihan kandang.",
  "TANI CILIK": "Sekolah alam yang mengenalkan anak pada tumbuhan, serangga, dan pengelolaan limbah lewat pengalaman langsung.",
  "KOMPOSMART": "Mengolah limbah organik rumah tangga dan peternakan menjadi pupuk padat dan cair dengan komposter ember susun.",
  "VERTI GREEN HEROES": "Anak belajar menanam sayur di sekolah dengan pot vertikultur dari botol bekas, sekaligus membiasakan makan sayur.",
  "TANAM CERDAS": "Sekolah lapang tentang pengendalian hama terpadu serta penggunaan pestisida yang aman dan bertanggung jawab.",
  "PEKARANGAN PANGAN BERGIZI": "Pekarangan rumah dimanfaatkan untuk sayur, tanaman obat, dan budidaya lele-kangkung dalam ember agar pangan bergizi lebih mudah didapat keluarga.",
  "DIVERSIFIKASI PAKAN UNGGUL": "Budidaya rumput Gama Umami sebagai hijauan pakan agar persediaan pakan ternak lebih terjamin.",
  "GIZTARA": "Edukasi gizi untuk ibu, balita, dan anak sekolah guna mencegah stunting, dengan MPASI bergizi, buku resep digital, dan dapur yang bersih.",
  "CERMAT": "Edukasi bersama tenaga kefarmasian tentang cara memakai obat secara rasional, aman, dan tepat.",
  "GIGI CERIA": "Mengajarkan anak cara menjaga kesehatan gigi dan mulut agar terhindar dari penyakit.",
  "SKINCARE DETECTIVE": "Belajar mengenali kandungan dan legalitas kosmetik supaya aman saat memakainya.",
  "REMAJA SEHAT": "Edukasi kesehatan reproduksi untuk remaja, termasuk pencegahan perilaku berisiko dan perkawinan anak.",
  "SULUH": "Rangkaian edukasi tentang kesehatan remaja, perencanaan masa depan, literasi keuangan, dan literasi digital.",
  "PENDAR": "Memperkuat pemberdayaan perempuan, kesetaraan gender, serta perlindungan perempuan dan anak.",
  "LENTERA": "Memperluas akses pendidikan kesetaraan Paket A, B, dan C agar kesempatan belajar lebih merata.",
  "TANGKAS": "Mengembangkan kompetensi dan keterampilan generasi muda agar lebih siap dan berpeluang bekerja.",
};

const both = ["Desa Keru", "Desa Mekarsari"];

const saintek = [
  program("TUNTAS SAMPAH", "Tertib Urunan dan Angkutan Sampah", [11, 12], ["Pengelolaan sampah rumah tangga yang tertib", "Penguatan pengangkutan dan iuran sampah"], {
    summary: "Merapikan cara warga mengelola sampah rumah tangga, dari pemilahan di rumah sampai jadwal angkut dan iuran yang disepakati bersama.",
    villages: both,
    audience: ["Rumah tangga", "Pemerintah desa", "Pengelola sampah dusun"],
    activities: ["Pendataan timbulan dan titik sampah", "Edukasi pemilahan sampah rumah tangga", "Penyusunan jadwal angkut dan skema iuran", "Percontohan tong terpilah dan media sosialisasi"],
  }),
  program("PELITA DESA", "Penerangan Lintasan Tangguh", [7, 11], ["Percontohan penerangan jalan tenaga surya", "Keselamatan jalan desa pada malam hari"]),
  program("SIRAM", "Sistem Informasi dan Riset Air Masyarakat", [3, 6], ["Edukasi kaitan kualitas air dan kesehatan", "Pemantauan dan perlindungan kualitas sumber air"]),
  program("SIMPUL DESA", "Sistem Memetakan Pasokan Usaha Lintas Desa Keru–Mekarsari", [1, 8], ["Pemetaan peluang pasokan untuk ekonomi desa", "Pengembangan usaha dan pertumbuhan ekonomi lokal"], {
    summary: "Menghubungkan hasil tani Keru dengan kebutuhan bahan baku usaha pangan Mekarsari lewat peta dan direktori pemasok.",
    villages: both,
    audience: ["Pelaku usaha Mekarsari", "Petani dan peternak Keru"],
    activities: ["Pendataan bahan baku dan hasil panen", "Peta alur pasokan", "Direktori pemasok dan pembeli", "Temu usaha lintas desa"],
  }),
  program("LENTERA PMI", "Lensa Teritorial Keluarga Pekerja Migran Indonesia", [1, 10], ["Penyediaan data dasar untuk penanggulangan kemiskinan", "Identifikasi kesenjangan sosial-ekonomi keluarga pekerja migran"]),
  program("JENDELA NARMADA", "Etalase Karya dan Informasi Desa Keru–Mekarsari", [9, 17], ["Platform informasi dan inovasi digital desa", "Kemitraan dan penerusan hasil program ke tim berikutnya"]),
  program("WASPADA DESA", "Warga Siaga Panduan Darurat", [11, 13], ["Peningkatan kesiapsiagaan warga terhadap kejadian bencana", "Penguatan kapasitas menghadapi bahaya terkait iklim"]),
  program("PUGAR DESA", "Pulih dan Ganti Rupa Fasilitas Desa", [11, 17], ["Pemulihan fasilitas publik desa agar layak dan aman dipakai warga", "Kolaborasi warga, pemerintah desa, dan tim KKN dalam perbaikan fasilitas"]),
];

const agro = [
  program("GEMATER 1.0", "Edukasi dan Sosialisasi Kesehatan Ternak", [2, 3, 6, 12], [
    "Peningkatan kesehatan dan produktivitas ternak kambing, domba, dan ayam untuk mendukung ketahanan pangan",
    "Pencegahan penyakit ternak dan zoonosis melalui pendekatan kesehatan terpadu (One Health)",
    "Peningkatan sanitasi kandang dan lingkungan peternakan",
    "Pengelolaan limbah peternakan secara bertanggung jawab",
  ]),
  program("GEMATER 2.0", "Aksi dan Implementasi Kesehatan Ternak", [2, 3, 6, 12], [
    "Peningkatan produktivitas ternak melalui pelayanan kesehatan hewan, vaksinasi ND, serta suplementasi mineral dan vitamin",
    "Pengendalian penyakit ternak untuk melindungi kesehatan peternak dan masyarakat (One Health)",
    "Perbaikan sanitasi kandang melalui disinfektan dan pengurang bau kandang berbahan alami",
    "Pemanfaatan limbah cangkang telur menjadi mineral block bernilai guna",
  ]),
  program("TANI CILIK", "Edukasi Pertanian dan Lingkungan untuk Anak", [4, 13, 15], [
    "Pengembangan pendidikan pertanian dan lingkungan melalui pembelajaran berbasis pengalaman (sekolah alam)",
    "Penanaman kesadaran sejak dini mengenai pengelolaan limbah dan kepedulian terhadap lingkungan",
    "Peningkatan pengetahuan anak mengenai keragaman tumbuhan, serangga, dan ekosistem",
  ]),
  program("SEJATI", "Pemanfaatan Limbah Pertanian menjadi Ecopot, Mulsa, dan Jerami Amoniasi", [2, 12, 13, 15], [
    "Peningkatan produktivitas pertanian melalui mulsa jerami serta ketersediaan pakan ternak melalui jerami amoniasi",
    "Pemanfaatan limbah serabut kelapa dan jerami padi menjadi produk bernilai guna",
    "Pengurangan pembakaran jerami dan penggunaan pot plastik sebagai upaya mitigasi perubahan iklim",
    "Pemeliharaan kelembapan dan kesuburan tanah melalui bahan organik yang mudah terurai",
  ], {
    summary: "Limbah pertanian diolah menjadi EcoPot dari sabut kelapa, mulsa jerami, dan jerami amoniasi untuk pakan.",
    villages: ["Desa Keru"],
    audience: ["Petani dan warga Keru"],
    activities: ["Demonstrasi EcoPot sabut kelapa", "Pembuatan mulsa jerami", "Pelatihan jerami amoniasi (Jermon)", "Manajemen penyimpanan"],
  }),
  program("KOMPOSMART", "Sistem Integrasi Pengolahan Limbah Organik", [6, 12, 13, 14, 15], [
    "Peningkatan sanitasi lingkungan melalui pengelolaan limbah organik rumah tangga dan peternakan",
    "Pengolahan limbah organik menjadi pupuk organik padat (POP) dan cair (POC) dengan sistem stacked bucket composter",
    "Pengurangan emisi gas rumah kaca dari penumpukan dan pembakaran sampah organik",
    "Pengurangan pencemaran perairan akibat limpasan limbah organik dan pupuk kimia",
    "Peningkatan kesuburan tanah melalui pupuk organik dan agen hayati (Bacillus sp. dan Trichoderma sp.)",
  ]),
  program("VERTI GREEN HEROES", "Edukasi Vertikultur Sayur Bergizi", [2, 3, 4, 12, 13], [
    "Peningkatan akses pangan bergizi melalui budidaya sayuran hijau dan kebun gizi sekolah",
    "Peningkatan literasi gizi dan kebiasaan konsumsi sayur pada anak",
    "Pembelajaran bercocok tanam berbasis praktik di lingkungan sekolah",
    "Daur ulang botol bekas menjadi pot vertikultur",
    "Penghijauan sekolah melalui Green Corner dan pengurangan sampah plastik",
  ]),
  program("TANAM CERDAS", "Sekolah Lapang Pengendalian Hama Terpadu", [2, 3, 8, 12, 15], [
    "Peningkatan produktivitas pertanian melalui pengendalian hama terpadu",
    "Perlindungan kesehatan petani melalui penggunaan pestisida yang aman",
    "Peningkatan keselamatan dan kesehatan kerja petani",
    "Penggunaan pestisida secara bertanggung jawab",
    "Perlindungan kualitas tanah dan keanekaragaman hayati melalui tanaman refugia dan praktik pertanian berkelanjutan",
  ]),
  program("PEKARANGAN PANGAN BERGIZI", "Pemanfaatan Lahan Pekarangan Berkelanjutan", [1, 2, 3, 5, 12], [
    "Pengurangan pengeluaran pangan keluarga prasejahtera melalui produksi sayur dan ikan secara mandiri",
    "Peningkatan ketersediaan pangan bergizi keluarga melalui sayuran, TOGA, dan budikdamber lele-kangkung",
    "Peningkatan kesehatan keluarga melalui edukasi gizi seimbang dan menu olahan ikan",
    "Pemberdayaan perempuan kepala keluarga dan istri buruh migran sebagai pengelola pekarangan",
    "Pemanfaatan lahan pekarangan dan sumber daya lokal secara berkelanjutan",
  ]),
  program("DIVERSIFIKASI PAKAN UNGGUL", "Rumput Gama Umami", [2, 8, 12, 15], [
    "Peningkatan ketersediaan hijauan pakan untuk mendukung ketahanan pangan dan produktivitas peternakan",
    "Peningkatan produktivitas dan efisiensi usaha peternakan",
    "Optimalisasi pemanfaatan sumber daya hijauan secara berkelanjutan",
    "Pengelolaan lahan untuk mendukung budidaya hijauan pakan berkelanjutan",
  ]),
  program("GIZTARA", "Gizi Terpadu untuk Ibu dan Anak Sejahtera", [2, 3, 4, 6, 12], [
    "Pencegahan stunting dan pemenuhan gizi ibu, balita, serta anak sekolah melalui MPASI bergizi dan protein hewani (susu dan telur)",
    "Peningkatan kesehatan ibu dan anak melalui edukasi gizi dan pencegahan foodborne disease",
    "Peningkatan literasi gizi keluarga dan anak melalui edukasi Isi Piringku dan buku resep digital (e-booklet)",
    "Peningkatan sanitasi dan kebersihan dapur rumah tangga melalui Dapur Siaga",
    "Pemanfaatan pangan lokal bergizi serta pengolahan cangkang telur menjadi kolase (zero waste)",
  ]),
  program("KELAPA BERDAYA", "Dari Kebun Kelapa menjadi Produk Pangan dan Perawatan Diri", [8, 9, 12], [
    "Pembukaan peluang usaha dan peningkatan pendapatan PKK, pemuda, serta UMKM melalui produk olahan kelapa (Coco Crunch dan Coco Lipbalm)",
    "Pengembangan inovasi dan industri kecil berbasis komoditas kelapa lokal di bidang pangan dan perawatan diri",
    "Peningkatan nilai tambah daging dan minyak kelapa yang selama ini dijual dalam bentuk mentah",
  ], {
    summary: "Kelapa yang biasa dijual mentah diolah menjadi Coco Crunch (camilan) dan Coco Lipbalm (perawatan diri).",
    villages: ["Desa Keru"],
    audience: ["Pemuda desa", "UMKM", "Pengolah kelapa"],
    activities: ["Demonstrasi Coco Crunch", "Demonstrasi Coco Lipbalm", "Kemasan, label, dan harga jual"],
  }),
];

const medika = [
  program("CEKAT + SIGAP", "Cek Kesehatan dan Tindak Lanjut, Sosialisasi Tindakan Tanggap Darurat", [3, 17], ["Peningkatan deteksi dini penyakit tidak menular dan promosi kesehatan", "Penguatan kolaborasi antara Puskesmas, kader kesehatan, dan masyarakat dalam pelayanan kesehatan"], {
    summary: "Skrining gula darah, asam urat, kolesterol, dan tekanan darah, ditambah pelatihan pertolongan pertama lima stasiun.",
    villages: both,
    audience: ["Masyarakat", "Lansia", "Kader", "Karang taruna"],
    activities: ["Skrining kesehatan", "Edukasi obat dan rokok", "Arahan Cek Kesehatan Gratis", "Pelatihan P3K untuk kader"],
  }),
  program("CERMAT", "Cerdas Rasional Minum Obat Aman Tepat", [3, 17], ["Peningkatan literasi kesehatan dan penggunaan obat secara rasional, aman, dan tepat", "Kolaborasi tenaga kefarmasian dan masyarakat dalam edukasi penggunaan obat"]),
  program("GIGI CERIA", "Gerakan Gigi Sehat Anak Indonesia", [3, 4], ["Pencegahan penyakit gigi dan mulut", "Peningkatan pengetahuan dan keterampilan anak dalam menjaga kesehatan gigi dan mulut"]),
  program("SKINCARE DETECTIVE", undefined, [3, 4, 12], ["Peningkatan kesadaran kesehatan dan keamanan penggunaan kosmetik", "Penguatan literasi kesehatan dan kemampuan mengenali kandungan serta legalitas kosmetik", "Peningkatan kesadaran konsumsi kosmetik secara aman dan bertanggung jawab"]),
  program("REMAJA SEHAT", undefined, [3, 4, 5], ["Peningkatan pengetahuan remaja tentang kesehatan reproduksi dan perilaku berisiko", "Penguatan pendidikan kesehatan reproduksi dan seksual", "Pencegahan perkawinan anak dan penguatan kesetaraan gender"]),
  program("AKSI HIDUP SEHAT", undefined, [2, 3, 17], ["Peningkatan kualitas gizi dan diversifikasi pangan berbasis potensi lokal", "Pencegahan stunting dan penguatan perilaku hidup bersih dan sehat", "Kolaborasi lintas sektor dalam edukasi pencegahan stunting"], {
    summary: "Senam bersama, PHBS rumah tangga, Isi Piringku berbasis pangan lokal, dan pencegahan stunting.",
    villages: both,
    audience: ["Warga", "Ibu PKK", "Karang taruna"],
    activities: ["Senam sehat", "Edukasi PHBS", "Gizi seimbang pangan lokal", "Diversifikasi pangan"],
  }),
];

const soshum = [
  program("GEMPITA UMKM", "Gerakan Ekonomi Maju, Produktif, Tangguh UMKM", [8, 9], ["Pengembangan kewirausahaan dan penguatan ekonomi lokal", "Penguatan kapasitas dan daya saing UMKM"], {
    summary: "Pendampingan pelaku usaha dari pencatatan keuangan sampai QRIS, Google Maps, dan jejaring pemasaran.",
    villages: both,
    audience: ["UMKM pangan Mekarsari", "Usaha potensial Keru", "Pemuda"],
    activities: ["Pendataan UMKM dan kendala usaha", "Pelatihan cashflow, HPP, SOP, dan media sosial", "Pendampingan PIRT dan halal", "QRIS dan Google Maps untuk usaha"],
    photo: { src: "/proker/foto/pasar.webp", alt: "Ilustrasi: pembeli dan pedagang di pasar tradisional", stock: true },
  }),
  program("SULUH", "Sosialisasi Ilmu dan Literasi Universal Hidup", [3, 4, 8, 16], {
    type: "topics",
    title: "Materi",
    items: [
      { name: "Psikoedukasi Remaja Sehat", text: "Kesehatan reproduksi, kesehatan mental, dan pencegahan adiksi." },
      { name: "Perencanaan Masa Depan", text: "Minat dan potensi diri, eksplorasi pendidikan, serta konsultasi jurusan." },
      { name: "Literasi Keuangan", text: "Cinta, Bangga, Paham Rupiah dan Digital Financial Literacy." },
      { name: "Literasi Digital", text: "Keamanan bermedia digital secara bijak dan produktif." },
    ],
  }),
  program("SEKAR", "Sinergi Edukasi, Keaksaraan, dan Akses Ruang Belajar", [4, 10, 17], ["Penguatan literasi dasar dan pendidikan nonformal", "Pemerataan kesempatan belajar bagi masyarakat lintas usia", "Kolaborasi dan pemberdayaan masyarakat berbasis komunitas"], {
    summary: "Pojok literasi lintas usia yang dikelola karang taruna dan PKK setelah KKN selesai.",
    villages: both,
    audience: ["Warga dengan keterbatasan literasi", "Karang taruna", "PKK"],
    activities: ["Pembangunan pojok literasi", "Pelatihan fasilitator lokal", "Pemulihan calistung", "Jadwal dan modul pengelolaan"],
  }),
  program("PENDAR", "Pemberdayaan Perempuan dan Ketahanan Keluarga", [5, 16], ["Pemberdayaan perempuan dan kesetaraan gender", "Penguatan perlindungan perempuan dan anak"]),
  program("LENTERA", "Layanan Edukasi dan Fasilitasi Pendidikan Kesetaraan", [4, 10], ["Perluasan akses pendidikan kesetaraan (Paket A, B, dan C)", "Pemerataan akses memperoleh pendidikan"]),
  program("TANGKAS", "Talenta dan Keterampilan Generasi Muda untuk Kesiapan Kerja", [4, 8], ["Pengembangan kompetensi generasi muda", "Peningkatan keterampilan dan akses kesempatan kerja"]),
];

// In Figma's order: each cluster page offers the three that follow it, round and round.
const clusters: Cluster[] = [
  {
    slug: "saintek",
    name: "Saintek",
    color: "#2a505c",
    colorDeep: "#2a505c",
    tint: "#579891",
    photo: { src: "/proker/foto/saintek.webp", stock: true, alt: "Ilustrasi: peta, rancangan panel surya, dan laptop di atas meja", position: "40% 41.8%" },
    programs: saintek,
  },
  {
    slug: "agro",
    name: "Agro",
    color: "#1c5843",
    colorDeep: "#1c5843",
    tint: "#17805d",
    photo: { src: "/proker/foto/agro.webp", stock: true, alt: "Ilustrasi: petani bercaping di sawah", position: "62% 28.6%" },
    programs: agro,
  },
  {
    slug: "medika",
    name: "Medika",
    color: "#900e27",
    colorDeep: "#900e27",
    tint: "#d8223e",
    photo: { src: "/proker/foto/medika.webp", stock: true, alt: "Ilustrasi: pemeriksaan tekanan darah", position: "60% 24.1%" },
    programs: medika,
  },
  {
    slug: "soshum",
    name: "Soshum",
    color: "var(--color-teracota)",
    colorDeep: "var(--color-teracota-deep)",
    tint: "#ca8540",
    photo: { src: "/proker/foto/soshum.webp", stock: true, alt: "Ilustrasi: anak-anak menyimak kegiatan bersama", position: "62% 39.9%" },
    programs: soshum,
  },
];

export const getClusters = () => clusters;
export const getCluster = (slug: string) => clusters.find((c) => c.slug === slug);

/** The `count` items after `item`, wrapping round to the start. */
export function following<T>(items: T[], item: T, count: number) {
  const at = items.indexOf(item);
  return [...items.slice(at + 1), ...items.slice(0, at)].slice(0, count);
}

export const clusterPath = (cluster: Cluster) => `/program-kerja/${cluster.slug}`;
export const programPath = (cluster: Cluster, program: Program) => `${clusterPath(cluster)}/${program.slug}`;
