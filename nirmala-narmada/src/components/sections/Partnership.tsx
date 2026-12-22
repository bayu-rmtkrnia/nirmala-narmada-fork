import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";
import type { CSSProperties } from "react";

// Figma: "Partnership Section" (1453:1024).
// Desktop: full-bleed photo band (659/982 of the stage height) behind a scaled 1512 x 960 stage.
export function Partnership() {
  return (
    <section
      id="partnership"
      data-scrollbar="dark"
      data-scrollbar-track="#b86226"
      aria-labelledby="partnership-judul"
      className="relative min-h-svh overflow-hidden bg-linear-to-b from-cream to-teracota lg:flex lg:flex-col lg:justify-end"
    >
      <div data-reveal="frame" className="absolute inset-x-0 top-0 h-[400px] overflow-hidden md:h-[560px] lg:h-[calc(100%-271px*var(--dsc-lg))]">
        <Image
          src="/partnership/kerjasama.png"
          alt="Tangan-tangan bertumpuk di tengah lingkaran, tanda kerja sama"
          fill
          sizes="100vw"
          className="object-cover object-[60%_40%]"
        />
        <div aria-hidden className="absolute top-[calc(5px*var(--dsc-lg))] right-0 h-full w-[45.6%] backdrop-blur-[8px] max-lg:hidden" />
      </div>

      <div className="ds-zoom relative mx-auto px-6 pt-[110px] pb-16 lg:h-[930px] lg:w-[1512px] lg:p-0">
        <p data-reveal="fade" style={{ "--reveal-delay": "300ms" } as CSSProperties} className="max-w-[455px] text-[24px] text-ivory text-shadow-[0px_4px_4px_#00000040] max-lg:ml-auto max-lg:text-right lg:absolute lg:top-[223px] lg:right-[83px] lg:text-right max-lg:rounded-lg max-lg:bg-black/40 max-lg:p-5 max-lg:backdrop-blur-[8px] max-md:p-4 max-md:text-left max-md:text-[18px]">
          Langkah kami di Narmada tidak akan sejauh ini tanpa uluran tangan banyak pihak. Bagi kami, setiap
          dukungan sangat berarti, baik berupa dana, tenaga, ilmu, maupun doa. Mari ikut menjadi bagian dari
          kebaikan yang terus mengalir untuk masyarakat Narmada.
        </p>

        <h2
          id="partnership-judul"
          data-reveal-stagger="140"
          className="font-display leading-[1.135] drop-shadow-[0_4px_3.8px_#0000008a] max-lg:mt-[140px] max-md:mt-[72px] lg:absolute lg:top-[577px] lg:left-[132px] lg:h-[200px] lg:w-[1248px]"
        >
          <span data-reveal="rise" className="text-gradient-pearl text-stroke [--stroke-w:4px] [--stroke-c:var(--color-ivory)] block text-h2 lg:absolute lg:top-0 lg:left-0 max-md:text-[46px]">Dukungan</span>
          <span data-reveal="rise" className="text-gradient-pearl text-stroke [--stroke-w:4px] [--stroke-c:var(--color-ivory)] text-[160px] lg:absolute lg:top-0 lg:left-[530px] max-lg:text-[110px] max-md:text-[64px]">&amp;</span>
          <span data-reveal="rise" className="text-gradient-pearl text-stroke [--stroke-w:4px] [--stroke-c:var(--color-ivory)] text-h2 lg:absolute lg:top-[92px] lg:left-[664px] max-lg:pl-3 max-md:text-[40px]">
            Partnership
          </span>
        </h2>

        <div data-reveal="fade" style={{ "--reveal-delay": "450ms" } as CSSProperties} className="mt-8 flex flex-wrap gap-[28px] max-md:gap-4 lg:absolute lg:top-[841px] lg:left-[756px] lg:mt-0">
          <Button variant="secondary" href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="min-w-[294px] max-md:min-w-0 max-md:text-[22px]">
            Kontak kami
          </Button>
          <Button variant="outline" href={site.proposal} target="_blank" rel="noopener noreferrer" className="min-w-[294px] max-md:min-w-0 max-md:text-[22px]">
            Detail Partnership
          </Button>
        </div>
      </div>
    </section>
  );
}
