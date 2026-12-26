"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { LeafletMapProps } from "./LeafletMap";

// Leaflet touches `window` on import, so it only loads in the browser.
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-black/10" />,
});

// Leaflet's script and tiles are only fetched once the map is within a screen of the viewport.
export function SiteMap(props: LeafletMapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="size-full">
      {near ? <LeafletMap {...props} /> : <div role="img" aria-label={props.label} className="size-full bg-black/10" />}
    </div>
  );
}
