import { About } from "@/components/sections/About";
import { FokusDesa } from "@/components/sections/FokusDesa";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Partnership } from "@/components/sections/Partnership";
import { ProgramKerja } from "@/components/sections/ProgramKerja";
import { Sponsor } from "@/components/sections/Sponsor";

export default function Home() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1100] focus:rounded-lg focus:bg-royal-green focus:px-4 focus:py-3 focus:text-ivory"
      >
        Lewati ke konten
      </a>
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
    </>
  );
}
