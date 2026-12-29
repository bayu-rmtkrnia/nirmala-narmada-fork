import type { ClusterSlug } from "./programs";

// The team, carried over from the previous site (js/data.js). Order: coordinator, then divisions.
// Photos are cropped to 600 x 638 with the face at the same height; give a replaced photo a new file name.
export type Member = { name: string; major: string; faculty: string; cluster: ClusterSlug; role: string; photo: string };

export const members: Member[] = [
  { name: "Rafael Dimas Kristyawan", major: "Teknik Geodesi", faculty: "Fakultas Teknik", cluster: "saintek", role: "Kormanit", photo: "/tim/rafael-dimas-kristyawan.webp" },
  { name: "Keisha Farella Mirakel", major: "Manajemen dan Kebijakan Publik", faculty: "FISIPOL", cluster: "soshum", role: "Sekretaris", photo: "/tim/keisha-farella-mirakel.webp" },
  { name: "Thashvin Vishal Tharamarajah", major: "Kedokteran Hewan", faculty: "FKH", cluster: "agro", role: "Bendahara", photo: "/tim/thashvin-vishal-tharamarajah.webp" },
  { name: "Nadya Zhafira Cahya Putri", major: "Peternakan", faculty: "Fakultas Peternakan", cluster: "agro", role: "Kormater", photo: "/tim/nadya-zhafira-cahya-putri.webp" },
  { name: "Tisha Rafa Amelia", major: "Farmasi", faculty: "Fakultas Farmasi", cluster: "medika", role: "Kormater", photo: "/tim/tisha-rafa-amelia.webp" },
  { name: "Maria Ulfa Khoirina", major: "Psikologi", faculty: "Fakultas Psikologi", cluster: "soshum", role: "Kormater", photo: "/tim/maria-ulfa-khoirina.webp" },
  { name: "Muhammad Affandi Argya B.", major: "Teknologi Informasi", faculty: "Fakultas Teknik", cluster: "saintek", role: "Kormater", photo: "/tim/muhammad-affandi-argya-b.webp" },
  { name: "Fitri Nursyafani Purnawan", major: "Manajemen dan Kebijakan Publik", faculty: "FISIPOL", cluster: "soshum", role: "Kormasit", photo: "/tim/fitri-nursyafani-purnawan.webp" },
  { name: "Nur Irlin Alia", major: "Kedokteran Hewan", faculty: "FKH", cluster: "agro", role: "Kormasit", photo: "/tim/nur-irlin-alia.webp" },
  { name: "Eduardo Noel Inderayana", major: "Kehutanan", faculty: "Fakultas Kehutanan", cluster: "agro", role: "Kormasit", photo: "/tim/eduardo-noel-inderayana.webp" },
  { name: "Farrel Ezra Hanan", major: "Proteksi Tanaman", faculty: "Fakultas Pertanian", cluster: "agro", role: "Kormasit", photo: "/tim/farrel-ezra-hanan.webp" },
  { name: "Navika Putri Aprilia Najieb", major: "Geografi Lingkungan", faculty: "Fakultas Geografi", cluster: "saintek", role: "KormaSHE", photo: "/tim/navika-putri-aprilia-najieb.webp" },
  { name: "Anela Lailani", major: "Teknik Pertanian", faculty: "FTP", cluster: "saintek", role: "PSDM", photo: "/tim/anela-lailani.webp" },
  { name: "Stefy Mesyananda Adritia", major: "Biologi", faculty: "Fakultas Biologi", cluster: "saintek", role: "Humpub", photo: "/tim/stefy-mesyananda-adritia.webp" },
  { name: "Dinda Ashilah Putri Kusnan", major: "Kedokteran", faculty: "FKKMK", cluster: "medika", role: "Humpub", photo: "/tim/dinda-ashilah-putri-kusnan.webp" },
  { name: "Bayu Rahmat Kurnia", major: "Teknologi Informasi", faculty: "Fakultas Teknik", cluster: "saintek", role: "DDD", photo: "/tim/bayu-rahmat-kurnia.webp" },
  { name: "Rayhan Ahmad Darmawan", major: "Teknik Fisika", faculty: "Fakultas Teknik", cluster: "saintek", role: "DDD", photo: "/tim/rayhan-ahmad-darmawan.webp" },
  { name: "Rafi Pradipa", major: "Kartografi dan Penginderaan Jauh", faculty: "Fakultas Geografi", cluster: "saintek", role: "Perlogtrans", photo: "/tim/rafi-pradipa.webp" },
  { name: "Shallom Gracia Natali Anantya", major: "Psikologi", faculty: "Fakultas Psikologi", cluster: "soshum", role: "Sponsorship", photo: "/tim/shallom-gracia-natali-anantya.webp" },
];

export const facultyCount = new Set(members.map((m) => m.faculty)).size;

export const supervisor = {
  name: "Dr. Ir. Aji Praba Baskara, S.Pt., IPM",
  affiliation: "Fakultas Peternakan UGM · Departemen Nutrisi dan Makanan Ternak",
  bio: "Dosen Fakultas Peternakan UGM dengan keahlian nutrisi dan makanan ternak (Animal Nutrition and Feed Science). Penelitiannya berfokus pada peningkatan kualitas nutrisi, efisiensi pakan, dan pemanfaatan bahan baku lokal untuk produktivitas ternak.",
  relevance: "Beliau sudah berpengalaman mendampingi peternak di Pulau Lombok. Keahlian beliau sejalan dengan arah program di Narmada: penguatan peternakan, pakan dari limbah pertanian, serta integrasi pertanian dan peternakan untuk kemandirian ekonomi desa.",
};

export const vision =
  "Mendorong penguatan ekonomi Desa Keru dan Desa Mekarsari melalui rantai nilai agribisnis dan industri pangan rumah tangga yang terhubung, didukung sumber daya manusia yang berdaya, keluarga yang sehat, serta lingkungan dan tata kelola desa yang baik.";

export const missions = [
  "Mengoptimalkan potensi lokal lewat agribisnis padi, kelapa, dan ternak kecil.",
  "Memperkuat UMKM pangan: mutu, izin PIRT dan halal, kemasan, dan pemasaran digital.",
  "Meningkatkan kualitas SDM lewat keaksaraan, literasi keuangan dan digital, serta keterampilan kerja.",
  "Mendukung keluarga sehat lewat gizi seimbang pangan lokal, posyandu, dan PHBS.",
  "Menguatkan kelembagaan desa dan memastikan program berlanjut setelah KKN.",
];
