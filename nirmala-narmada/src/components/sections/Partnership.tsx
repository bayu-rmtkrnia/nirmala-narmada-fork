import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { partnershipPage, site } from "@/lib/site";
import type { CSSProperties } from "react";

// Figma: "Partnership Section" (1453:1024). A 1512 x 982 stage: framed photo, title, the
// team's note and two buttons, centred on a cream-to-teracota gradient. The frame's sizes
// already carry the 86% content step, so the stage uses the full screen scale (ds-zoom-ui).
//
// Contrast: the gradient ends on the text-safe teracota, and ends just before the note starts
// (Figma: teracota at 77.7%), so the note clears WCAG AA. Below lg the photo takes a smaller
// share of the height, so the gradient ends sooner.
//
// One screen tall: on short laptop screens the photo gives up height so everything still fits.
export function Partnership() {
  return (
    <section
      id="partnership"
      data-scrollbar="dark"
      data-scrollbar-track="#a3551f"
      aria-labelledby="partnership-judul"
      className="relative -my-10 flex min-h-[calc(100svh+80px)] scroll-mt-[-40px] flex-col justify-center overflow-hidden bg-linear-to-b from-cream to-teracota-deep to-45% py-10 lg:to-73%"
    >
      <div className="ds-zoom-ui mx-auto flex w-full flex-col items-center px-6 pt-6 pb-16 text-center lg:w-[1512px] lg:px-0 lg:pt-[31px] lg:pb-[65px]">
        <div
          data-reveal="frame"
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[15px] md:aspect-[1326/508] lg:aspect-auto lg:h-[max(320px,min(508px,calc(100svh/var(--ds)-478px)))] lg:ml-[20px] lg:w-[1326px]"
        >
          {/* Figma's crop: the photo is 132.9% of the frame's width, flush with its right edge. */}
          <div className="absolute inset-0 md:inset-auto md:top-[-53%] md:left-[-32.87%] md:aspect-[1762.4/1175.08] md:w-[132.91%]">
            <Image
              src="/partnership/kerjasama.png"
              alt="Tangan-tangan bertumpuk di tengah lingkaran, tanda kerja sama"
              fill
              sizes="(min-width: 768px) 133vw, 100vw"
              className="object-cover object-[45%_50%]"
            />
          </div>
        </div>

        <h2
          id="partnership-judul"
          data-reveal-stagger="140"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-4 font-display leading-[1.135] text-ivory lg:mt-[38px] lg:ml-[20px] lg:flex-nowrap lg:gap-0 lg:text-left lg:whitespace-nowrap"
        >
          <span data-reveal="rise" className="text-[68.913px] max-md:text-[min(44px,11.8vw)] lg:h-[89.587px] lg:w-[456.55px]">Dukungan</span>
          <span data-reveal="rise" className="text-[137.826px] max-md:text-[80px] lg:h-[148.163px] lg:w-[115.43px]">&amp;</span>
          <span data-reveal="rise" className="text-[68.913px] max-md:text-[min(44px,11.8vw)] lg:h-[90.449px] lg:w-[503.927px]">Partnership</span>
        </h2>

        <p
          data-reveal="fade"
          style={{ "--reveal-delay": "300ms" } as CSSProperties}
          className="mt-6 max-w-[980px] text-[24px] text-ivory max-md:text-[18px] lg:mt-[19px] lg:leading-[normal]"
        >
          Langkah kami di Narmada tidak akan sejauh ini tanpa uluran tangan banyak pihak. Bagi kami, setiap
          dukungan sangat berarti, baik berupa dana, tenaga, ilmu, maupun doa. Mari ikut menjadi bagian dari
          kebaikan yang terus mengalir untuk masyarakat Narmada.
        </p>

        {/* Buttons at Figma's 86% size. Both share the width "Detail Partnership" needs with its hover arrow. */}
        <div
          data-reveal="fade"
          style={{ "--reveal-delay": "400ms" } as CSSProperties}
          className="mt-10 flex flex-wrap justify-center gap-[28px] max-md:gap-3 lg:mt-[40.6px] lg:[zoom:0.8614]"
        >
          <Button
            variant="secondary"
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-[326px] px-2! max-md:w-[216px]"
          >
            Kontak kami
          </Button>
          <Button variant="outline" href={partnershipPage} className="w-[326px] px-2! max-md:w-[216px]">
            Detail Partnership
          </Button>
        </div>
      </div>
    </section>
  );
}
