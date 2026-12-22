"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { useSyncExternalStore, type ReactNode } from "react";

const reducedMotion = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(reducedMotion);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

// Site-wide smooth scrolling (Lenis), mounted once in the root layout so every page gets it.
// In-page links (#tentang, #lokasi, ...) glide too. People who ask their system for reduced
// motion keep native scrolling.
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedMotion).matches,
    () => false,
  );

  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true, autoRaf: true }}>
      {children}
    </ReactLenis>
  );
}
