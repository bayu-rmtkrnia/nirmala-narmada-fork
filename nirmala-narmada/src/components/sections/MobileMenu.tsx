"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";

// Phones and tablets: the section links behind a menu button, in a sheet under the navbar.
// On phones it also holds the "Hubungi Kami" button, which has no room in the bar.
// Closes on a link, on Escape, and on a tap outside.
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={root} className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Tutup menu" : "Buka menu"}
        onClick={() => setOpen((o) => !o)}
        className="grid size-11 place-items-center rounded-full text-teracota-deep transition-colors hover:bg-teracota/10"
      >
        <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d={open ? "M6 6l12 12" : "M4 7h16"} className="transition-[d] duration-300" />
          <path d={open ? "M18 6L6 18" : "M4 12h16"} className="transition-[d] duration-300" />
          {!open && <path d="M4 17h10" />}
        </svg>
      </button>

      <div
        id={id}
        hidden={!open}
        className="absolute inset-x-0 top-[calc(100%+10px)] origin-top rounded-[24px] bg-white p-3 shadow-[0_12px_32px_-8px_#14331140] motion-safe:animate-[menu-in_220ms_cubic-bezier(0.16,1,0.3,1)]"
      >
        <ul className="grid">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-[14px] px-4 py-3 text-[18px] text-teracota-deep transition-colors hover:bg-cream/40"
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
          onClick={() => setOpen(false)}
          className="mt-2 flex h-11 items-center justify-center gap-2 rounded-[14px] bg-teracota-deep text-[17px] font-semibold text-ivory transition-colors hover:bg-royal-green md:hidden"
        >
          <Image src="/icons/phone.svg" alt="" width={20} height={20} />
          Hubungi Kami
        </a>
      </div>
    </div>
  );
}
