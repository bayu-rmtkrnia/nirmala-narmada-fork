import { Wordmark } from "@/components/Wordmark";
import { site } from "@/lib/site";
import type { CSSProperties } from "react";

// Figma: second "Partnership Section" frame (1455:1152), the site footer.
// Tightened from the 822px Figma frame to a 1512 x 560 stage so it reads as a footer on laptops.
const columns = [
  {
    title: "Jelajahi",
    links: [
      { label: "Beranda", href: "#beranda" },
      { label: "Tentang Kami", href: "#tentang" },
      { label: "Lokasi", href: "#lokasi" },
      { label: "Program Kerja", href: "#program" },
      { label: "Partnership", href: "#partnership" },
    ],
  },
  {
    title: "Dukung Kami",
    links: [
      { label: "Jadi Mitra", href: site.proposal },
      { label: "Mitra Kami", href: "#partnership" },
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

export function Footer() {
  return (
    <footer id="kontak" data-scrollbar="dark" data-scrollbar-track="#b86226" className="bg-teracota text-ivory">
      <div className="ds-zoom relative mx-auto max-w-[1512px] px-6 pt-16 pb-10 lg:h-[560px] lg:w-[1512px] lg:max-w-none lg:px-[124px] lg:pt-[80px] lg:pb-0">
        <div className="flex flex-wrap items-start justify-between gap-12">
          <nav aria-label="Footer" data-reveal-stagger="100" className="flex flex-wrap gap-x-[64px] gap-y-10 text-[24px] leading-[normal] max-md:text-[20px]">
            {columns.map((col) => (
              <div key={col.title} data-reveal="fade" className="min-w-[160px]">
                <h2 className="text-[26px] font-bold max-md:text-[22px]">{col.title}</h2>
                <ul className="mt-[20px] flex flex-col gap-[4px]">
                  {col.links.map((l) => (
                    <li key={l.label} className="leading-[36px]">
                      {l.href ? (
                        <a
                          href={l.href}
                          className="underline-offset-4 hover:underline"
                          {...(isExternal(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {l.label}
                        </a>
                      ) : (
                        <span>{l.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div data-reveal="card" style={{ "--reveal-delay": "250ms" } as CSSProperties} className="lg:mt-[60px] max-md:[zoom:0.55]">
            <Wordmark tone="white" />
          </div>
        </div>

        <div data-reveal="fade" style={{ "--reveal-delay": "350ms" } as CSSProperties} className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-white pt-[14px] text-[20px] leading-[normal] lg:absolute lg:right-[124px] lg:bottom-[48px] lg:left-[124px] lg:mt-0 max-md:text-[16px]">
          <p>©2027 KKN-PPM UGM NirmalaNarmada</p>
          <a href="#beranda" className="underline-offset-4 hover:underline">
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
