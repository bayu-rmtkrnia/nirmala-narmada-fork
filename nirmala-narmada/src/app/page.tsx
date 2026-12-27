import { About } from "@/components/sections/About";
import { FokusDesa } from "@/components/sections/FokusDesa";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Partnership } from "@/components/sections/Partnership";
import { ProgramKerja } from "@/components/sections/ProgramKerja";
import { Sponsor } from "@/components/sections/Sponsor";
import { PageMotion } from "@/components/site/PageMotion";
import { JsonLd } from "@/components/site/JsonLd";
import { SkipLink } from "@/components/site/SkipLink";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Nirmala Narmada — KKN-PPM UGM Periode II 2027",
  description:
    "Tim KKN-PPM UGM di Desa Keru dan Desa Mekarsari, Kecamatan Narmada, Lombok Barat, NTB. Kenali tim, rencana program kerja, dan cara ikut mendukung.",
  path: "/",
  image: { url: "/og/beranda.jpg", alt: "Nirmala Narmada, KKN-PPM UGM Periode II 2027, dengan latar air terjun" },
});

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <SkipLink />
      <Navbar />
      <Hero />
      <main id="konten">
        <About />
        <FokusDesa />
        <ProgramKerja />
        <Partnership />
        <Sponsor />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
