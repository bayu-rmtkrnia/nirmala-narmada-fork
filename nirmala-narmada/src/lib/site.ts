// Site content shared by the homepage sections.
// Contacts and village coordinates are carried over from the previous site (js/data.js).

export const site = {
  email: "kknugm.nirmalanarmada@gmail.com",
  instagram: "https://www.instagram.com/nirmala.narmada/",
  tiktok: "https://www.tiktok.com/@nirmala.narmada",
  whatsapp: "https://wa.me/6281329937189",
  proposal: "https://drive.google.com/file/d/1YWB4Kv33kVoV90DTqS7Biv-Q3MYEpLkK/view",
};

export const navLinks = [
  { label: "Home", href: "#beranda" },
  { label: "About", href: "#tentang" },
  { label: "Location", href: "#lokasi" },
  { label: "Works", href: "#program" },
  { label: "Partnership", href: "#partnership" },
];

export type LatLng = [number, number];

// Village points are indicative, not official boundaries.
export const places = {
  narmada: { name: "Narmada", position: [-8.5942, 116.2033] as LatLng },
  keru: { name: "Desa Keru", position: [-8.586, 116.262] as LatLng },
  mekarsari: { name: "Desa Mekarsari", position: [-8.6025, 116.152] as LatLng },
};
