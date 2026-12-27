import { Wordmark } from "@/components/Wordmark";
import { partnershipPage, site } from "@/lib/site";
import type { CSSProperties } from "react";

// Figma: "Footer Section" (1570:999), a 1512 x 822 stage on laptops and up. The fill is the
// text-safe teracota: ivory on Figma's teracota is 3.7:1, on this one 4.6:1.
const columns = [
  {
    title: "Jelajahi",
    links: [
      { label: "Beranda", href: "/#beranda" },
      { label: "Tentang Kami", href: "/#tentang" },
      { label: "Lokasi", href: "/#lokasi" },
      { label: "Program Kerja", href: "/#program" },
      { label: "Partnership", href: "/#partnership" },
    ],
  },
  {
    title: "Dukung Kami",
    links: [
      { label: "Jadi Mitra", href: partnershipPage },
      { label: "Mitra Kami", href: "/#sponsor" },
      { label: "Hubungi Kami", href: site.whatsapp },
    ],
  },
  {
    title: "Ikuti Kami",
    links: [
      { label: "Instagram", href: site.instagram },
      { label: "Tiktok", href: site.tiktok },
      { label: "Youtube", href: undefined },
      { label: "Email", href: `mailto:${site.email}` },
    ],
  },
];

function isExternal(href: string) {
  return href.startsWith("http");
}

// The program pages pass their cluster's color. On desktop everything keeps a tenth of the screen
// free on each side, like the program pages.
export function Footer({ color = "var(--color-teracota-deep)" }: { color?: string }) {
  return (
    <footer id="kontak" data-scrollbar="dark" data-scrollbar-track={color} style={{ backgroundColor: color }} className="-mt-10 overflow-hidden pt-10 text-ivory">
      <div className="ds-zoom relative px-6 pt-16 pb-10 md:px-12 lg:h-[822px] lg:p-0">
        <nav
          aria-label="Footer"
          data-reveal-stagger="100"
          className="flex flex-wrap gap-x-[103px] gap-y-10 text-[32px] leading-[41px] max-lg:gap-x-16 max-md:text-[20px] max-md:leading-[30px] lg:absolute lg:top-[91px] lg:left-[10%]"
        >
          {columns.map((col, i) => (
            <div key={col.title} data-reveal="fade" className={i === 1 ? "w-[213px] max-md:w-auto" : "w-[195px] max-md:w-auto"}>
              <h2 className="font-bold">{col.title}</h2>
              <ul className="mt-[26px] flex flex-col gap-[6px] max-md:mt-3">
                {col.links.map((l) => (
                  <li key={l.label} className="whitespace-nowrap">
                    {l.href ? (
                      <a
                        href={l.href}
                        className="underline-offset-4 hover:underline"
                        {...(isExternal(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {l.label}
                      </a>
                    ) : (
                      <span>
                        {l.label} <span className="text-[0.7em] hidden">(segera)</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div data-reveal="card" style={{ "--reveal-delay": "250ms" } as CSSProperties} className="max-lg:mt-14 max-md:[zoom:0.55] lg:absolute lg:top-[501.52px] lg:right-[10%]">
          <Wordmark tone="white" flat />
        </div>

        <div data-reveal="fade" style={{ "--reveal-delay": "350ms" } as CSSProperties} className="mt-10 lg:absolute lg:top-[695px] lg:mt-0 lg:left-[10%]">
          <span aria-hidden className="block h-[3px] w-full bg-white lg:w-[640px]" />
          <p className="mt-[10px] text-[28px] leading-[normal] max-md:text-[16px]">©2027 KKN-PPM UGM Nirmala Narmada</p>
        </div>
      </div>
    </footer>
  );
}
