import Image from "next/image";
import type { CSSProperties } from "react";
import { Glow } from "@/components/about/Glow";
import { MemberCard } from "@/components/about/MemberCard";
import { VisionMission } from "@/components/about/VisionMission";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { JsonLd } from "@/components/site/JsonLd";
import { PageMotion } from "@/components/site/PageMotion";
import { SkipLink } from "@/components/site/SkipLink";
import { Butterfly } from "@/components/ui/Butterfly";
import { Wordmark } from "@/components/Wordmark";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { aboutPage } from "@/lib/site";
import { facultyCount, members, supervisor } from "@/lib/team";

// Prerendered in full and reached by plain links, so there is no client navigation to stream.
export const instant = false;

export const metadata = pageMetadata({
  title: "Tentang Kami — Nirmala Narmada",
  description: `Kenali tim KKN-PPM UGM Nirmala Narmada: ${members.length} mahasiswa dari ${facultyCount} fakultas dan Dosen Pembimbing Lapangan, untuk Desa Keru dan Desa Mekarsari, Lombok Barat.`,
  path: aboutPage,
  image: { url: "/og/tentang.jpg", alt: "Foto bersama tim KKN-PPM UGM Nirmala Narmada" },
});

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
const title = "font-display text-teracota text-stroke [--stroke-c:var(--color-teracota)] [--stroke-w:2px]";

// Songket ring, one slow turn a minute under a fixed fade (paler at the start of `fade`).
function Ring({ size, fade, className }: { size: number; fade: string; className: string }) {
  return (
    <div className={`absolute ${className}`} style={{ width: size, height: size, maskImage: `linear-gradient(${fade}, rgb(0 0 0 / 0.35) 45%, #000 85%)` }}>
      <Image src="/proker/ring-right.svg" alt="" width={size} height={size} className="max-w-none motion-safe:animate-[ring-spin_60s_linear_infinite]" />
    </div>
  );
}

// Figma: "About Page" (1614:3509). The wording and the member photos come from the previous site.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Tentang Kami", path: aboutPage }])} />
      <SkipLink />
      <Navbar />
      <main id="konten" data-scrollbar="light" className="relative z-10 overflow-hidden rounded-b-[24px] bg-paper md:rounded-b-[40px]">
        <div data-reveal-now>
          <Glow className="ds-zoom-ui top-[-94px] left-[-98px]" turn={45} pace={13} />
        </div>

        <section data-reveal-now aria-labelledby="tentang-judul" className="relative lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
          <div className="ds-zoom program-gutter grid grid-cols-1 gap-16 pt-[112px] lg:grid-cols-[577px_584px] lg:items-center lg:justify-between lg:gap-0 lg:pt-[120px] lg:pb-[60px]">
            <div>
              <h1 id="tentang-judul" className="text-teracota-deep">
                <span data-reveal="fade" className="block text-[22px] leading-[normal] lg:text-[32px]">
                  Tentang Kami,
                </span>{" "}
                <span data-reveal="card" style={delay(90)} className="mt-3 block [zoom:0.53] lg:mt-[24px] lg:ml-[26px] lg:[zoom:0.894]">
                  <Wordmark tone="teracota" flat />
                </span>
              </h1>
              <p data-reveal="fade" style={delay(200)} className="mt-6 max-w-[577px] text-[18px] leading-[1.4] text-teracota-deep lg:mt-[24px] lg:ml-[23px] lg:text-[24px] lg:leading-[1.3]">
                Kami mahasiswa lintas fakultas Universitas Gadjah Mada yang akan tinggal di Desa Keru dan Desa Mekarsari, Kecamatan Narmada,
                Kabupaten Lombok Barat, Nusa Tenggara Barat.
              </p>
            </div>

            <div className="relative">
              <div data-reveal="card" style={delay(200)} className="relative aspect-[584/394] overflow-hidden rounded-[8px]">
                <Image
                  src="/tentang/tim.jpg"
                  alt="Tim Nirmala Narmada berfoto bersama di balik bendera KKN-PPM UGM Periode II 2027"
                  fill
                  preload
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="object-cover object-[50%_67%]"
                />
              </div>
              <Butterfly tone="teal" side="right" x={-4} className="top-[2px] max-lg:right-[24px] max-lg:*:[zoom:0.7]" turn={-47} size={0.55} flap="5.2s" drift="6.5s" revealDelay="600ms" />
            </div>
          </div>
        </section>

        <section aria-labelledby="dosen-judul" className="relative mt-20 lg:mt-0 lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
          {/* The ring and the second glow sit across the seam with the section above. */}
          <div data-reveal="fade" aria-hidden className="pointer-events-none absolute top-0 left-0 max-lg:hidden">
            <Ring size={478} fade="105deg" className="ds-zoom-ui top-[-258px] left-[-221px]" />
          </div>
          <Glow className="ds-zoom-ui top-[-377px] right-[-310px] max-lg:top-[-120px]" turn={135} pace={16} />

          <div className="ds-zoom program-gutter relative grid grid-cols-1 gap-x-10 lg:grid-cols-[455px_650px] lg:justify-between lg:pt-[110px] lg:pb-[60px]">
            <h2 id="dosen-judul" className={`${title} text-[min(44px,9.8vw)] leading-[1.1] lg:col-start-2 lg:text-[64px] lg:leading-[71px]`}>
              <span data-reveal="rise" className="block">
                Dosen
              </span>{" "}
              <span data-reveal="rise" style={delay(120)} className="ml-7 block w-fit lg:ml-[104px]">
                Pembimbing
              </span>
            </h2>

            <figure className="mx-auto mt-8 w-full max-w-[340px] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0 lg:ml-[39px] lg:max-w-[412px]">
              {/* Size, proportions and fade as drawn in Figma (469 x 599 behind a 412 x 523 mask). */}
              <div data-reveal="fade" style={{ ...delay(150), maskImage: "linear-gradient(#000 55.2%, transparent 92.5%)" }} className="relative aspect-[412/523] overflow-hidden">
                <Image src="/tentang/dosen.webp" alt={`Foto ${supervisor.name}`} width={681} height={1024} sizes="(max-width: 1023px) 420px, 480px" className="absolute top-[-5.16%] left-[-14.56%] h-[114.53%] w-[113.83%] max-w-none" />
              </div>
              <figcaption data-reveal="fade" style={delay(250)} className="mt-3 text-teracota-deep lg:ml-[34px]">
                <span className="block text-[20px] leading-[1.2] font-bold lg:text-[24px] lg:whitespace-nowrap">{supervisor.name}</span>{" "}
                <span className="mt-1 block text-[16px] leading-[1.3] lg:text-[20px]">{supervisor.affiliation}</span>
              </figcaption>
            </figure>

            <div data-reveal="fade" style={delay(250)} className="mt-8 max-w-[600px] space-y-[1em] text-[17px] leading-[1.45] text-teracota-deep lg:col-start-2 lg:mt-[56px] lg:ml-[42px] lg:text-[24px] lg:leading-[1.35]">
              <p>{supervisor.bio}</p>
              <p>{supervisor.relevance}</p>
            </div>
          </div>
        </section>

        <VisionMission />

        <section aria-labelledby="tim-judul" className="ds-zoom relative mt-20 px-3 pb-16 md:px-12 lg:mt-0 lg:px-[10%] lg:pt-[70px] lg:pb-[60px]">
          <h2 id="tim-judul" data-reveal="rise" className={`${title} text-center text-[44px] leading-[1.1] lg:text-[64px]`}>
            Tim Kami
          </h2>
          <p data-reveal="fade" style={delay(100)} className="mx-auto mt-3 max-w-[820px] px-3 text-center text-[17px] leading-[1.45] text-balance text-teracota-deep lg:text-[24px] lg:leading-[1.35]">
            {members.length} mahasiswa dari {facultyCount} fakultas Universitas Gadjah Mada, siap turun ke Desa Keru dan Desa Mekarsari bersama Dosen
            Pembimbing Lapangan.
          </p>

          <div className="relative mt-8 lg:mt-[45px]">
            {/* Two rings turning behind the cloth, showing past its corners. */}
            <div aria-hidden data-reveal="fade" style={delay(300)} className="pointer-events-none absolute inset-0 max-lg:hidden">
              <Ring size={440} fade="45deg" className="top-[-165px] right-[-150px]" />
              <Ring size={440} fade="225deg" className="bottom-[-30px] left-[-150px]" />
            </div>
            {/* Woven cloth behind the cards. */}
            <div className="relative overflow-hidden rounded-[20px] bg-[#7b5a35] lg:rounded-[24px]">
              <Image src="/tentang/kain.webp" alt="" fill sizes="100vw" className="object-cover" />
              {/* Wrapping rows, so an incomplete last row sits in the middle. */}
              <ul className="relative flex flex-wrap justify-center gap-x-(--gap) gap-y-10 px-3 pt-12 pb-10 [--cols:2] [--gap:12px] md:px-6 md:[--cols:4] lg:gap-y-[56px] lg:px-[60px] lg:pt-[76px] lg:pb-[72px] lg:[--cols:5] lg:[--gap:26px]">
                {members.map((m, i) => (
                  <MemberCard key={m.name} member={m} delay={(i % 5) * 90} depth={[26, 44, 18, 38, 30][i % 5]} />
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
