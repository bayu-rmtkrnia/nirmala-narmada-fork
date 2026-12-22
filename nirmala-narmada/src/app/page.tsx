import { About } from "@/components/sections/About";
import { FokusDesa } from "@/components/sections/FokusDesa";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Partnership } from "@/components/sections/Partnership";
import { ProgramKerja } from "@/components/sections/ProgramKerja";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <About />
        <FokusDesa />
        <ProgramKerja />
        <Partnership />
      </main>
      <Footer />
    </>
  );
}
