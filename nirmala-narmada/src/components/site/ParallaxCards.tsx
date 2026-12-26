"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Floating cards: every [data-parallax="<depth>"] drifts by up to <depth> px as its section
// scrolls through the screen, and trails the scroll a little so it seems to hover. The drift is
// zero when the section sits squarely on the screen, so the designed layout is what you read.
// In sections taller than the screen (phones) each card is measured by its own position instead.
//
// It writes `transform`, which stacks with the `translate`/`scale` used by the entrance motion.
// Off for people who ask for reduced motion.
const FOLLOW = 7; // how fast a card catches up, per second; lower floats more

type Item = { el: HTMLElement; depth: number; center: number; y: number };

export function ParallaxCards() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let items: Item[] = [];
    let raf = 0;
    let last = 0;

    const documentCenter = (el: Element, shift = 0) => {
      const r = el.getBoundingClientRect();
      return r.top + window.scrollY + r.height / 2 - shift;
    };

    const measure = () => {
      const known = new Map(items.map((i) => [i.el, i.y]));
      items = [...document.querySelectorAll<HTMLElement>("[data-parallax]")].map((el) => {
        const section = el.closest("section");
        const own = !section || section.offsetHeight > window.innerHeight * 1.2;
        // Measured without the current drift, so measuring mid-scroll does not feed back.
        const drawn = el.style.transform;
        el.style.transform = "";
        const center = documentCenter(own ? el : section);
        el.style.transform = drawn;
        return { el, depth: Number(el.dataset.parallax) || 0, center, y: known.get(el) ?? 0 };
      });
      wake();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const vh = window.innerHeight;
      const middle = window.scrollY + vh / 2;
      let moving = false;
      for (const item of items) {
        const p = Math.max(-1, Math.min(1, (item.center - middle) / vh));
        const target = p * item.depth;
        const gap = target - item.y;
        if (Math.abs(gap) < 0.05) item.y = target;
        else {
          item.y += gap * (1 - Math.exp(-FOLLOW * dt));
          moving = true;
        }
        item.el.style.transform = Math.abs(item.y) < 0.3 ? "" : `translate3d(0, ${item.y.toFixed(2)}px, 0)`;
      }
      raf = moving ? requestAnimationFrame(frame) : 0;
    };

    // Runs only while something is still drifting.
    const wake = () => {
      if (raf || reduce.matches) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      for (const item of items) {
        item.y = 0;
        item.el.style.transform = "";
      }
    };
    const onPreference = () => (reduce.matches ? stop() : measure());

    // Fonts, maps and window changes all move the sections: measure again when the page resizes.
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", wake, { passive: true });
    reduce.addEventListener("change", onPreference);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", wake);
      reduce.removeEventListener("change", onPreference);
      stop();
    };
  }, [pathname]);

  return null;
}
