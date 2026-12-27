// Songket pattern fading out from the top of a page, in the cluster's color or teracota.
export function SongketBand() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[130px] [--band:var(--cluster,var(--color-teracota))] lg:h-[calc(250px*var(--ds-lg))]"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, color-mix(in srgb, var(--band) 70%, transparent), color-mix(in srgb, var(--band) 40%, transparent) 35%, color-mix(in srgb, var(--band) 12%, transparent) 70%, transparent)",
        maskImage: "url(/about/songket-mask.webp)",
        maskSize: "calc(1014.7px * var(--ds-lg)) calc(579.83px * var(--ds-lg))",
        maskRepeat: "repeat-x",
        maskPosition: "calc(-40px * var(--ds-lg)) calc(-94px * var(--ds-lg))",
      }}
    />
  );
}
