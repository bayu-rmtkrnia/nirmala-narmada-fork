import { About } from "@/components/sections/About";
import { FokusDesa } from "@/components/sections/FokusDesa";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Partnership } from "@/components/sections/Partnership";
import { ProgramKerja } from "@/components/sections/ProgramKerja";
import { Sponsor } from "@/components/sections/Sponsor";
import { PageMotion } from "@/components/site/PageMotion";
import { SkipLink } from "@/components/site/SkipLink";

export default function Home() {
  return (
    <>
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
