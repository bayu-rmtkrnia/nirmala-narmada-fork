"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Plays the entrance of every [data-reveal] element once, as it enters the screen.
// Styles live in globals.css; without the .reveal class on <html> nothing is hidden.
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("reveal")) return;

    // Stagger: children of [data-reveal-stagger] get increasing delays.
    document.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
      const step = Number(group.dataset.revealStagger) || 90;
      group.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
        if (!el.style.getPropertyValue("--reveal-delay")) el.style.setProperty("--reveal-delay", `${i * step}ms`);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -3% 0px", threshold: 0 },
    );
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
