"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Keeps the page scrollbar legible against whatever section sits beside it. Any element with
// data-scrollbar="dark" (orange or photographic) gets a white thumb; "light" gets a teracota one.
// data-scrollbar-track sets the track to the section's edge color so the bar sits in the slide.
export function ScrollbarTone() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const apply = (el: Element) => {
      root.dataset.scrollbar = el.getAttribute("data-scrollbar") ?? "light";
      const track = el.getAttribute("data-scrollbar-track");
      if (track) root.style.setProperty("--sb-track", track);
      else root.style.removeProperty("--sb-track");
    };

    // The section crossing the vertical middle of the screen decides the tone.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) apply(entry.target);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    const targets = document.querySelectorAll("[data-scrollbar]");
    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      delete root.dataset.scrollbar;
      root.style.removeProperty("--sb-track");
    };
  }, [pathname]);

  return null;
}
