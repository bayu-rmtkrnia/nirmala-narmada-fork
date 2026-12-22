"use client";

import dynamic from "next/dynamic";
import type { LeafletMapProps } from "./LeafletMap";

// Leaflet touches `window` on import, so it only loads in the browser.
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-black/10" />,
});

export function SiteMap(props: LeafletMapProps) {
  return <LeafletMap {...props} />;
}
