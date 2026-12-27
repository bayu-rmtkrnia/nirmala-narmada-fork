"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import type { LatLng } from "@/lib/site";

const tiles = {
  osm: {
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Citra &copy; Esri, Maxar, Earthstar Geographics",
  },
};

export type MapMarker = { position: LatLng; label: string };

export type LeafletMapProps = {
  center: LatLng;
  zoom: number;
  markers?: MapMarker[];
  tile?: keyof typeof tiles;
  label: string;
};

function pinIcon(label: string) {
  const safe = label.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  return L.divIcon({
    className: "",
    html: `<div class="map-pin"><span class="map-pin__dot"></span><span class="map-pin__label">${safe}</span></div>`,
    iconSize: undefined,
    iconAnchor: [8, 8],
  });
}

export default function LeafletMap({ center, zoom, markers = [], tile = "osm", label }: LeafletMapProps) {
  const t = tiles[tile];
  return (
    <div role="region" aria-label={label} className="size-full">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        // Touch: one finger scrolls the page, two fingers pinch the map.
        dragging={!L.Browser.mobile}
        // Keyboard users pass the map in one Tab stop (the zoom buttons stay clickable).
        keyboard={false}
        ref={(map) => {
          map?.getContainer().querySelectorAll("a").forEach((a) => a.closest(".leaflet-control-zoom") && a.setAttribute("tabindex", "-1"));
        }}
        className="size-full"
        style={{ background: "transparent" }}
      >
        <TileLayer url={t.url} attribution={t.attribution} maxZoom={19} />
        {markers.map((m) => (
          <Marker key={m.label} position={m.position} icon={pinIcon(m.label)} title={m.label} keyboard={false} />
        ))}
      </MapContainer>
    </div>
  );
}
