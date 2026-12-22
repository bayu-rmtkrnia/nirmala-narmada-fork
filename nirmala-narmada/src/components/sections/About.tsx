import { Button } from "@/components/ui/Button";
import { SiteMap } from "@/components/map/Map";
import { places } from "@/lib/site";
import type { CSSProperties } from "react";

// Figma: "About Section" (1050:1872).
export function About() {
  return (
    <section id="tentang" data-scrollbar="light" aria-labelledby="tentang-judul" className="relative z-10 min-h-svh bg-paper lg:flex lg:flex-col lg:justify-center">
      {/* Songket band: green fading out, cut by the songket pattern (starts 81px above the frame in Figma, clipped). */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[calc(434px*var(--dsc-lg))] bg-linear-to-b from-royal-green from-[-18.7%] to-paper/0 to-[40.7%]"
        style={{
          maskImage: "url(/about/songket-mask.svg)",
          maskSize: "calc(1014.7px * var(--dsc-lg)) calc(579.83px * var(--dsc-lg))",
          maskRepeat: "repeat-x",
          maskPosition: "0 calc(-81px * var(--dsc-lg))",
        }}
      />

      <div className="ds-zoom relative mx-auto grid max-w-[1512px] gap-12 px-6 pt-[144px] pb-[120px] lg:h-[900px] lg:w-[1512px] lg:max-w-none lg:grid-cols-[598px_1fr] lg:gap-0 lg:pr-[135px] lg:pb-0 lg:pl-[141px] max-md:pt-[96px]">
        <div className="min-w-0 lg:pt-[84px]">
          <p data-reveal="rise" className="text-gradient-teracota text-stroke [--stroke-w:3px] [--stroke-c:var(--color-teracota)] font-display text-h2 drop-shadow-[0_4px_4px_#0000007d] max-md:text-[48px]">
            Mengenal
          </p>
          <p data-reveal="fade" style={{ "--reveal-delay": "150ms" } as CSSProperties} className="mt-[59px] max-w-[541px] text-[24px] text-teracota lg:ml-[27px] max-md:mt-6 max-md:text-[18px]">
            <em>Nirmala</em> berarti jernih dan tulus, seperti mata air yang menghidupi Narmada sejak dulu.
            Kami Tim KKN-PPM UGM yang datang ke Kecamatan Narmada, Lombok Barat, untuk belajar, mengabdi,
            dan tumbuh bersama warganya. Kami ingin meninggalkan kebaikan yang terus mengalir.
          </p>
          <div data-reveal="fade" style={{ "--reveal-delay": "280ms" } as CSSProperties} className="mt-9 lg:ml-[27px]">
            <Button href="#program">Tentang Kami</Button>
          </div>
        </div>

        <div className="min-w-0 max-lg:-order-1">
          <h2
            id="tentang-judul"
            data-reveal-stagger="140"
            className="font-display text-h1 leading-[120.57px] drop-shadow-[0_4px_4px_#0000007d] max-md:text-[52px] max-md:leading-[58px]"
          >
            <span data-reveal="rise" className="text-gradient-teracota text-stroke [--stroke-w:3px] [--stroke-c:var(--color-teracota)] block">Nirmala</span>
            <span data-reveal="rise" className="text-gradient-teracota text-stroke [--stroke-w:3px] [--stroke-c:var(--color-teracota)] ml-[39px] block w-fit max-md:ml-6">Narmada</span>
          </h2>
          <div data-reveal="frame" style={{ "--reveal-delay": "300ms" } as CSSProperties} className="relative isolate mt-[61px] aspect-[547/351] w-full max-w-[547px] overflow-hidden rounded-[10.633px] border-[4.051px] border-[#ffe9aa] lg:ml-[91px] max-md:mt-8">
            <SiteMap
              label="Peta satelit Kecamatan Narmada, Lombok Barat"
              tile="satellite"
              center={[-8.575, 116.21]}
              zoom={11}
              markers={[{ position: places.narmada.position, label: "Narmada" }]}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[500] rounded-[inherit] shadow-[inset_22.278px_18.228px_11.342px_0px_#00000040]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
