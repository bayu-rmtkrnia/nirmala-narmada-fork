import { Button } from "@/components/ui/Button";
import { SiteMap } from "@/components/map/Map";
import { aboutPage, places } from "@/lib/site";
import type { CSSProperties } from "react";

// Figma: "About Section" (1050:1872).
export function About() {
  return (
    <section id="tentang" data-scrollbar="light" aria-labelledby="tentang-judul" className="relative z-10 min-h-svh overflow-hidden rounded-[24px] bg-paper md:rounded-[40px] lg:flex lg:flex-col lg:justify-center">
      {/* Songket band: green cut by the songket pattern (starts 81px above the frame in Figma, clipped).
          The fade follows Figma's rendered curve: a quarter strength at the edge, easing out to nothing. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[calc(164px*var(--ds-lg))]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgb(20 51 17 / 0.28), rgb(20 51 17 / 0.19) 25%, rgb(20 51 17 / 0.1) 50%, rgb(20 51 17 / 0.035) 75%, rgb(20 51 17 / 0))",
          maskImage: "url(/about/songket-mask.webp)",
          maskSize: "calc(1014.7px * var(--ds-lg)) calc(579.83px * var(--ds-lg))",
          maskRepeat: "repeat-x",
          maskPosition: "0 calc(-81px * var(--ds-lg))",
        }}
      />

      <div className="ds-zoom relative mx-auto grid max-w-[1512px] gap-12 px-6 pt-[144px] pb-[120px] lg:h-[900px] lg:w-[1512px] lg:max-w-none lg:grid-cols-[598px_1fr] lg:gap-0 lg:pr-[135px] lg:pb-0 lg:pl-[141px] max-md:pt-[96px]">
        <div className="min-w-0 lg:pt-[84px]">
          <p data-reveal="rise" className="text-[var(--color-teracota)] text-stroke [--stroke-w:3px] [--stroke-c:var(--color-teracota)] font-display text-h2 max-md:text-[48px]">
            Mengenal
          </p>
          <p data-reveal="fade" style={{ "--reveal-delay": "150ms" } as CSSProperties} className="mt-[59px] max-w-[541px] text-[24px] text-teracota-deep lg:ml-[27px] max-md:mt-6 max-md:text-[18px]">
            <em>Nirmala</em> berarti jernih dan tulus, seperti mata air yang menghidupi Narmada sejak dulu.
            Kami Tim KKN-PPM UGM yang datang ke Kecamatan Narmada, Lombok Barat, untuk belajar, mengabdi,
            dan tumbuh bersama warganya. Kami ingin meninggalkan kebaikan yang terus mengalir.
          </p>
          <div data-reveal="fade" style={{ "--reveal-delay": "280ms" } as CSSProperties} className="mt-9 lg:ml-[27px]">
            <Button href={aboutPage}>Tentang Kami</Button>
          </div>
        </div>

        <div className="min-w-0 max-lg:-order-1">
          <h2
            id="tentang-judul"
            data-reveal-stagger="140"
            className="font-display text-h1 leading-[120.57px] max-md:text-[52px] max-md:leading-[58px]"
          >
            <span data-reveal="rise" className="text-teracota text-stroke [--stroke-w:3px] [--stroke-c:var(--color-teracota)] block">Nirmala</span>{" "}
            <span data-reveal="rise" className="text-teracota text-stroke [--stroke-w:3px] [--stroke-c:var(--color-teracota)] ml-[39px] block w-fit max-md:ml-6">Narmada</span>
          </h2>
          <div data-reveal="frame" data-parallax="56" style={{ "--reveal-delay": "300ms" } as CSSProperties} className="relative isolate mt-[61px] aspect-[547/351] w-full max-w-[547px] overflow-hidden rounded-[10.633px] border-[4.051px] border-[#ffe9aa] lg:ml-[91px] max-md:mt-8">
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
