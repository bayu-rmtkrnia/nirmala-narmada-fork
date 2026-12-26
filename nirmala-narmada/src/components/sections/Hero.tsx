import Image from "next/image";
import type { CSSProperties } from "react";
import { Wordmark } from "@/components/Wordmark";

// Two mirrored songket butterflies, as placed in Figma (1459:2301 and 1459:2365).
// Each pair is anchored to a screen edge at the Figma height ratio and scaled with --ds.
function ButterflyPair({ side }: { side: "left" | "right" }) {
  if (side === "left") {
    return (
      <div aria-hidden className="pointer-events-none absolute top-[48.8%] left-0 max-lg:hidden">
        <div data-reveal="left" style={{ "--reveal-delay": "650ms" } as CSSProperties} className="ds-zoom absolute top-0 left-[-120.52px] h-[326px] w-[328px]">
          <div className="absolute top-[100px] left-[103.18px] flex h-[226.109px] w-[224.649px] items-center justify-center">
            <Image src="/hero/butterfly-left-a.svg" alt="" width={133.236} height={196.966} className="max-w-none rotate-[44.09deg]" />
          </div>
          <div className="absolute top-0 left-0 flex h-[226.109px] w-[224.649px] items-center justify-center">
            <Image src="/hero/butterfly-left-b.svg" alt="" width={133.236} height={196.966} className="max-w-none -scale-y-100 rotate-[-135.91deg]" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className="pointer-events-none absolute top-[12.5%] right-0 max-lg:hidden">
      <div data-reveal="right" style={{ "--reveal-delay": "750ms" } as CSSProperties} className="ds-zoom absolute top-0 right-[-211.23px] h-[507.66px] w-[550.232px] blur-[6px]">
        <div className="absolute top-0 left-[203.38px] flex h-[382.382px] w-[346.847px] items-center justify-center">
          <Image src="/hero/butterfly-right-a.svg" alt="" width={221.524} height={327.483} className="max-w-none rotate-[-31.63deg]" />
        </div>
        <div className="absolute top-[125.28px] left-0 flex h-[382.382px] w-[346.846px] items-center justify-center">
          <Image src="/hero/butterfly-right-b.svg" alt="" width={221.523} height={327.482} className="max-w-none -scale-y-100 rotate-[148.37deg]" />
        </div>
      </div>
    </div>
  );
}

// Figma: "Hero Section" (1049:781). Fills the screen; the lettering sits at the optical centre.
export function Hero() {
  return (
    <header
      id="beranda"
      data-scrollbar="dark"
      data-scrollbar-track="#143311"
      className="relative h-svh min-h-[560px] overflow-hidden bg-royal-green"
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

      <ButterflyPair side="left" />
      <ButterflyPair side="right" />

      <div className="absolute inset-0 flex items-center justify-center pt-[calc(40px*var(--dsc-lg))]">
        <h1 className="sr-only">Nirmala Narmada — KKN-PPM UGM Periode II 2027</h1>
        <div className="ds-zoom max-md:[zoom:0.55]">
          <div data-reveal="card" style={{ "--reveal-delay": "300ms" } as CSSProperties}>
            <Wordmark tone="silver" />
          </div>
          <p
            aria-hidden
            data-reveal="fade"
            style={{ "--reveal-delay": "550ms" } as CSSProperties}
            className="mt-[2.7px] bg-[url(/hero/texture-kkn.png)] bg-cover bg-center bg-clip-text text-center font-display text-[32.037px] text-stroke [--stroke-w:0.66px] [--stroke-c:#fff] drop-shadow-[0_4px_3px_#00000080] leading-none text-transparent"
          >
            KKN-PPM UGM Periode II 2027 
          </p>
          <p
            data-reveal="fade"
            className="mt-[16.9px] bg-[url(/hero/texture-kecamatan.png)] bg-cover bg-center bg-clip-text text-center text-[27px] leading-none text-transparent drop-shadow-[0_2.642px_2.642px_#000000d1]"
            style={{ fontFeatureSettings: '"ss03" 1', "--reveal-delay": "700ms" } as CSSProperties}
          >
            Kecamatan Narmada, Kab. Lombok Barat, NTB
          </p>
        </div>
      </div>
    </header>
  );
}
