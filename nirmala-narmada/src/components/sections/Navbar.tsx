import Image from "next/image";
import { navLinks, site } from "@/lib/site";
import { NavWave } from "./NavWave";

// Figma: "glass navbar" (1439:8436). On desktop it is drawn at design size and scaled with --ds.
// A zero-height sticky bar: it floats over the hero and stays pinned while the page scrolls.
export function Navbar() {
  return (
    <div className="sticky top-0 z-[1000] h-0">
    <div className="absolute inset-x-0 top-4 flex justify-center px-4 motion-safe:animate-[nav-enter_800ms_cubic-bezier(0.65,0,0.35,1)_150ms_both] lg:top-[calc(30px*var(--ds-lg))] lg:px-0">
      <nav
        aria-label="Utama"
        className="ds-zoom-ui flex w-full max-w-[1056px] items-center gap-[13.681px] drop-shadow-[0_4px_8.25px_#eeca72] lg:w-[1056px]"
      >
        <div className="flex h-[70.97px] min-w-0 flex-1 items-center justify-between gap-6 rounded-[47.028px] border-[3px] border-white/35 bg-white pr-[12px] pl-[21.38px] max-sm:h-[60px]">
          <a href="#beranda" aria-label="Nirmala Narmada, ke beranda" className="shrink-0">
            <Image src="/hero/logo-no-bg.svg" alt="" width={43.1012} height={44.2358} />
          </a>
          <ul className="hidden items-center gap-[32.492px] text-[20.521px] text-teracota lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="underline-offset-4 hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[47.883px] shrink-0 items-center gap-[7.5px] rounded-[46.173px] bg-linear-to-r from-teracota from-[43.504%] to-cream px-[25px] text-[25.994px] font-semibold text-ivory transition-opacity hover:opacity-90 max-sm:h-[42px] max-sm:px-4 max-sm:text-[18px]"
          >
            <Image src="/icons/phone.svg" alt="" width={24.907} height={24.9072} />
            Contact Us
          </a>
        </div>
        <NavWave />
      </nav>
    </div>
    </div>
  );
}
