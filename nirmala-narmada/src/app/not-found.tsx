import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { PageMotion } from "@/components/site/PageMotion";
import { Butterfly } from "@/components/ui/Butterfly";
import { Button } from "@/components/ui/Button";
import { SongketBand } from "@/components/ui/SongketBand";

export const metadata: Metadata = { title: "Halaman tidak ada — Nirmala Narmada" };

// Teracota butterflies lean in from both sides to look at the missing page. On each side the
// nearest one is large and out of focus, as in the hero.
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="konten" data-scrollbar="light" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-paper px-6 pt-28 pb-16 text-center">
        <SongketBand />

        <Butterfly tone="teracota" side="left" x={255} className="top-[33svh] max-lg:top-[23svh] max-lg:*:[zoom:0.42]" turn={38} size={0.55} flap="5.4s" flapDelay="-1.2s" drift="7s" revealDelay="450ms" />
        <Butterfly tone="teracota" side="right" x={235} className="top-[37svh] max-lg:top-[80svh] max-lg:*:[zoom:0.42]" turn={-42} size={0.5} flap="5.9s" flapDelay="-3.1s" drift="6.2s" revealDelay="550ms" />
        <Butterfly tone="teracota" side="left" x={120} className="top-[76svh] max-lg:top-[88svh] max-lg:*:[zoom:0.5]" turn={30} size={1.15} blur="blur-[5px]" flap="6.4s" flapDelay="-2.3s" drift="8s" revealDelay="650ms" />
        <Butterfly tone="teracota" side="right" x={110} className="top-[72svh] max-lg:top-[21svh] max-lg:*:[zoom:0.5]" turn={-34} size={1.05} blur="blur-[5px]" flap="7s" flapDelay="-4.4s" drift="8.6s" revealDelay="750ms" />

        <div className="ds-zoom relative">
          <p aria-hidden data-reveal="fade" className="font-display text-[min(150px,36vw)] leading-none text-teracota lg:text-[300px]">
            404
          </p>
          <h1 data-reveal="fade" style={{ "--reveal-delay": "200ms" } as CSSProperties} className="mt-6 text-teracota-deep lg:mt-4">
            <span className="block font-display text-[52px] leading-[1.1] lg:text-[88px]">Oops,</span>{" "}
            <span className="mt-2 block text-[20px] leading-[1.35] font-semibold text-balance lg:text-[36px]">Halaman yang kamu cari tidak ada</span>
          </h1>
          <div data-reveal="fade" style={{ "--reveal-delay": "350ms" } as CSSProperties} className="mt-8 lg:mt-11">
            <Button href="/">Kembali ke halaman utama</Button>
          </div>
        </div>
      </main>
      <PageMotion />
    </>
  );
}
