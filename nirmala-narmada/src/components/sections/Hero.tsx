import Image from "next/image";
import type { CSSProperties } from "react";
import { Butterfly } from "@/components/ui/Butterfly";
import { Wordmark } from "@/components/Wordmark";

// Figma: "Hero Section" (1049:781). Fills the screen, plus 40px that slide under the
// rounded top of the next section; the lettering sits at the optical centre of the screen.
export function Hero() {
  return (
    <header
      id="beranda"
      data-scrollbar="dark"
      data-scrollbar-track="#143311"
      className="relative -mb-10 h-[calc(100svh+40px)] min-h-[600px] overflow-hidden bg-royal-green"
    >
      <Image
        src="/hero/waterfall.jpg"
        alt="Air terjun di tengah hutan hijau dengan kolam berair jernih"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[40%_50%]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[38.6%] bg-linear-to-b from-royal-green/0 from-[25.426%] to-royal-green to-[108.94%] opacity-59"
      />

      {/* The teracota one is out of focus in Figma, close to the viewer. */}
      <Butterfly tone="teracota" side="left" x={91.7} className="top-[66svh] max-lg:hidden" turn={28.82} blur="blur-[4.89px]" flap="6.4s" flapDelay="-2.3s" drift="8s" revealDelay="650ms" />
      <Butterfly tone="green" side="right" x={64.9} className="top-[40svh] max-lg:hidden" turn={-47} flap="5.2s" drift="6.5s" revealDelay="750ms" />

      <div className="absolute inset-0 flex items-center justify-center pt-[calc(40px*var(--dsc-lg))] pb-10">
        <h1 className="sr-only">Nirmala Narmada — KKN-PPM UGM Periode II 2027</h1>
        <div className="ds-zoom max-md:[zoom:0.55]">
          <div data-reveal="card">
            <Wordmark tone="silver" />
          </div>
          <p
            aria-hidden
            data-reveal="fade"
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
            className="mt-[2.7px] bg-[url(/hero/texture-kkn.png)] bg-cover bg-center bg-clip-text text-center font-display text-[32.037px] text-stroke [--stroke-w:0.66px] [--stroke-c:#fff] drop-shadow-[0_4px_3px_#00000080] leading-none text-transparent"
          >
            KKN-PPM UGM Periode II 2027 
          </p>
          <p
            data-reveal="fade"
            className="mt-[16.9px] bg-[url(/hero/texture-kecamatan.png)] bg-cover bg-center bg-clip-text text-center text-[27px] leading-none text-transparent drop-shadow-[0_2.642px_2.642px_#000000d1]"
            style={{ fontFeatureSettings: '"ss03" 1', "--reveal-delay": "200ms" } as CSSProperties}
          >
            Kecamatan Narmada, Kab. Lombok Barat, NTB
          </p>
        </div>
      </div>
    </header>
  );
}
