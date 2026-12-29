// Site content shared by the homepage sections.
// Contacts and village coordinates are carried over from the previous site (js/data.js).

export const site = {
  email: "kknugm.nirmalanarmada@gmail.com",
  instagram: "https://www.instagram.com/nirmala.narmada/",
  tiktok: "https://www.tiktok.com/@nirmala.narmada",
  whatsapp: "https://wa.me/6281329937189",
  proposal: "https://drive.google.com/file/d/1YWB4Kv33kVoV90DTqS7Biv-Q3MYEpLkK/view",
};

// The public address, for canonical links, the sitemap and share previews. Set NEXT_PUBLIC_SITE_URL
// once there is a domain; until then Vercel's production address is used.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(/\/+$/, "");

// Rooted at "/", so they also work from the program pages.
export const navLinks = [
  { label: "Tentang Kami", href: "/#tentang" },
  { label: "Lokasi", href: "/#lokasi" },
  { label: "Program Kerja", href: "/#program" },
  { label: "Partnership", href: "/#partnership" },
];

export const aboutPage = "/tentang";

// The partnership page (packages, benefits, steps). Not built yet: the homepage links ahead to it.
export const partnershipPage = "/partnership";

export type LatLng = [number, number];

// Village points are indicative, not official boundaries.
export const places = {
  narmada: { name: "Narmada", position: [-8.5942, 116.2033] as LatLng },
  keru: { name: "Desa Keru", position: [-8.586, 116.262] as LatLng },
  mekarsari: { name: "Desa Mekarsari", position: [-8.6025, 116.152] as LatLng },
};

// Confirmed sponsors, in display order. Empty until the first one signs: the Sponsor section
// then shows an invitation instead of its "Sponsor Kami" title. Never add a placeholder here.
export const sponsors: { name: string; logo: string; href?: string }[] = [];
