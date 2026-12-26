import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { partnershipPage, site } from "@/lib/site";
import type { CSSProperties } from "react";

// Figma: "Partnership Section" (1453:1024), reworked as the hook into the partnership page.
// The photo band is cut to a strip so the section can carry an offer: what a contribution
// becomes, the facts a partner needs to decide to read on, and the way in.
// Everything below comes from the team's sponsorship proposal (packages Bronze Rp5 jt to
// Diamond Rp84 jt+, cash or in-kind, regular open reports up to Narmada Festival).
//
// Contrast: the visible fill runs teracota to text-safe teracota, so the ivory title (large
// text, 3.7:1 and up) and the hook (set at 24px or more) both clear WCAG AA.
const facts = ["5 paket, Rp5–84 juta", "Tunai atau non-tunai", "Laporan terbuka berkala"];

export function Partnership() {
  return (
    <section
      id="partnership"
      data-scrollbar="dark"
      data-scrollbar-track="#a3551f"
      aria-labelledby="partnership-judul"
      className="relative flex flex-col overflow-hidden bg-linear-to-b from-teracota from-35% to-teracota-deep"
    >
      {/* Photo strip, with the team's note on frosted glass at the right (laptops and up). */}
      <div data-reveal="frame" className="relative h-[240px] shrink-0 overflow-hidden md:h-[340px] lg:h-[calc(380px*var(--dsc-lg))]">
        <Image
          src="/partnership/kerjasama.png"
          alt="Tangan-tangan bertumpuk di tengah lingkaran, tanda kerja sama"
          fill
          sizes="100vw"
          className="object-cover object-[60%_45%]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-black/35" />
        <div className="absolute top-1/2 right-[max(24px,calc(50%-700px*var(--dsc-lg)))] -translate-y-1/2 max-lg:hidden">
          <div
            data-reveal="fade"
            style={{ "--reveal-delay": "300ms" } as CSSProperties}
            className="ds-zoom relative w-[577.95px] overflow-hidden rounded-[12px] px-[26px] py-[32px] backdrop-blur-[6.874px]"
          >
            <Image src="/partnership/glass.png" alt="" fill sizes="578px" className="pointer-events-none object-cover" />
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] bg-linear-to-b from-ivory to-ivory/0 p-px [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]" />
            <p className="relative ml-auto max-w-[455px] text-right text-[24px] text-ivory text-shadow-[0px_4px_4px_#00000040]">
              Langkah kami di Narmada tidak akan sejauh ini tanpa uluran tangan banyak pihak. Bagi kami, setiap
              dukungan sangat berarti, baik berupa dana, tenaga, ilmu, maupun doa.
            </p>
          </div>
        </div>
      </div>

      <div className="ds-zoom relative mx-auto flex w-full flex-1 flex-col items-center justify-center px-6 pt-10 pb-16 text-center lg:-mt-[34px] lg:w-[1512px] lg:flex-none lg:px-0 lg:pt-0 lg:pb-[72px]">
        <h2
          id="partnership-judul"
          data-reveal-stagger="140"
          className="flex flex-wrap items-center justify-center font-display leading-[1.135] text-ivory text-shadow-[0px_3.446px_6.547px_#0000008a] lg:flex-nowrap lg:whitespace-nowrap"
        >
          <span data-reveal="rise" className="text-[68.913px] max-md:text-[44px]">Dukungan&nbsp;</span>
          <span data-reveal="rise" className="text-[137.826px] max-md:text-[80px]">&amp;</span>
          <span data-reveal="rise" className="text-[68.913px] max-md:text-[44px]">&nbsp;Partnership</span>
        </h2>

        <ul
          data-reveal="fade"
          style={{ "--reveal-delay": "400ms" } as CSSProperties}
          className="mt-6 flex flex-wrap justify-center gap-y-3 text-[30px] font-bold text-bright-yellow max-md:flex-col max-md:text-[19px]"
        >
          {facts.map((f, i) => (
            <li key={f} className={`px-8 max-md:px-0 ${i ? "md:border-l-2 md:border-bright-yellow/40" : ""}`}>
              {f}
            </li>
          ))}
        </ul>

        <div
          data-reveal="fade"
          style={{ "--reveal-delay": "500ms" } as CSSProperties}
          className="mt-12 flex flex-wrap justify-center gap-[24.12px] max-md:mt-10 max-md:gap-4"
        >
          <Button variant="secondary" href={partnershipPage} className="max-md:min-w-0 max-md:text-[22px]">
            Lihat paket kemitraan
          </Button>
          <Button variant="outline" href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="max-md:min-w-0 max-md:text-[22px]">
            Hubungi Kami
          </Button>
        </div>
      </div>
    </section>
  );
}
