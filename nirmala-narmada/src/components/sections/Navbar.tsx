import Image from "next/image";
import { navLinks, site } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";
import { NavWave } from "./NavWave";

// Figma: "glass navbar" (1439:8436). On desktop it is drawn at design size and scaled with --ds.
// The Figma pill faded "Contact Us" into cream (1.3:1 under the last letters); the CTA is a
// solid accent (the footer color of the page) instead, and the labels are Indonesian like the rest of the page.
// On phones the CTA moves into the menu (MobileMenu).
// A zero-height sticky bar: it floats over the hero and stays pinned while the page scrolls.
export function Navbar() {
  return (
    <div className="sticky top-0 z-[1000] h-0">
    <div className="absolute inset-x-0 top-4 flex justify-center px-4 motion-safe:animate-[nav-enter_1400ms_cubic-bezier(0.65,0,0.35,1)_150ms_both] lg:top-[calc(30px*var(--ds-lg))] lg:px-0">
      <nav
        aria-label="Utama"
        className="ds-zoom-ui flex w-full max-w-[1056px] items-center gap-[13.681px] lg:w-[1056px] bg-white/35 backdrop-blur-sm p-2 rounded-full"
      >
        <div className="relative flex h-[70.97px] min-w-0 flex-1 items-center justify-between gap-6 max-lg:gap-2 rounded-[47.028px] border-[3px] border-white/35 bg-white pr-[12px] pl-[21.38px] max-sm:h-[60px]">
          {/* A plain link: from another page it loads the homepage afresh, so its entrance plays. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#beranda" aria-label="Nirmala Narmada, ke beranda" className="shrink-0">
            <Image src="/hero/logo-no-bg.png" alt="" width={43.1012} height={44.2358} loading="eager" />
          </a>
          <ul className="hidden items-center gap-[26px] text-[20.521px] whitespace-nowrap text-accent lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                {/* The hidden bold copy (::after) reserves the bold width, so nothing shifts on hover. */}
                <a
                  href={l.href}
                  data-label={l.label}
                  className="inline-grid justify-items-center transition-[font-weight] duration-[400ms] ease-[ease-in-out] after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)/''] hover:font-bold focus-visible:font-bold motion-reduce:transition-none"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[47.883px] shrink-0 max-md:hidden items-center gap-[7.5px] rounded-[46.173px] bg-accent px-[25px] text-[24px] font-semibold text-ivory transition-colors hover:bg-royal-green max-lg:ml-auto"
          >
            <Image src="/icons/phone.svg" alt="" width={24.907} height={24.9072} loading="eager" />
            Hubungi Kami
          </a>
          <MobileMenu />
        </div>
        <NavWave />
      </nav>
    </div>
    </div>
  );
}
