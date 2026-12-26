import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { partnershipPage, sponsors } from "@/lib/site";
import type { CSSProperties } from "react";

// Figma: "Sponsor Kami" (1455:1152). A 1512 x 982 stage: songket corners fading in from the
// top-right and bottom-left, and an ornate frame that will hold the sponsors' logos. Until the
// first sponsor is confirmed (PRODUCT.md: never invent one) the frame holds an invitation and
// the "Sponsor Kami" title stays hidden; adding an entry to `sponsors` brings the title back.
const hasSponsors = sponsors.length > 0;

// Songket band: a green fade cut by the songket pattern, laid twice in Figma for density.
function SongketCorner({ x, y, rotate, maskAt }: { x: number; y: number; rotate: string; maskAt: string }) {
  const layer = (
    <div
      className="h-[515.117px] w-[1014.702px]"
      style={{
        backgroundImage: "linear-gradient(180.525deg, var(--color-royal-green) 0.887%, rgb(241 241 241 / 0) 68.558%)",
        maskImage: "url(/about/songket-mask.webp)",
        maskSize: "1166.189px 965.963px",
        maskPosition: maskAt,
        maskRepeat: "no-repeat",
      }}
    />
  );
  return (
    <div aria-hidden className="pointer-events-none absolute flex h-[907.8px] w-[1137.82px] items-center justify-center" style={{ left: x, top: y }}>
      <div className="relative flex-none" style={{ transform: rotate }}>
        {layer}
        <div className="absolute inset-0">{layer}</div>
      </div>
    </div>
  );
}

// One flourish of the frame's corner ornament. Transforms copied from Figma.
function Flourish({ x, y, transform }: { x: number; y: number; transform: string }) {
  return (
    <div className="absolute flex size-[76.468px] items-center justify-center" style={{ left: x, top: y }}>
      <Image src="/sponsor/corner-a.svg" alt="" width={37.4664} height={70.6753} className="max-w-none flex-none" style={{ transform }} />
    </div>
  );
}

const flourishes: { x: number; y: number; transform: string }[] = [
  // top-left
  { x: 141.83, y: 188.38, transform: "rotate(135deg) scaleY(-1)" },
  { x: 115.33, y: 214.88, transform: "rotate(-45deg)" },
  // bottom-left
  { x: 140.14, y: 856.31, transform: "rotate(-135deg)" },
  { x: 113.65, y: 829.82, transform: "rotate(45deg) scaleY(-1)" },
  // top-right
  { x: 1291.7, y: 187.55, transform: "rotate(45deg)" },
  { x: 1318.19, y: 214.04, transform: "rotate(-135deg) scaleY(-1)" },
  // bottom-right
  { x: 1295.4, y: 853.17, transform: "rotate(-45deg) scaleY(-1)" },
  { x: 1321.89, y: 826.67, transform: "rotate(135deg)" },
];

function Logos({ compact = false }: { compact?: boolean }) {
  return (
    <ul aria-label="Daftar sponsor" className={`flex size-full flex-wrap content-center items-center justify-center ${compact ? "gap-6" : "gap-x-16 gap-y-10 px-16"}`}>
      {sponsors.map((sp) => {
        const logo = <Image src={sp.logo} alt={sp.name} width={compact ? 120 : 200} height={compact ? 60 : 100} className="h-auto max-h-[100px] w-auto object-contain" />;
        return <li key={sp.name}>{sp.href ? <a href={sp.href} target="_blank" rel="noopener noreferrer">{logo}</a> : logo}</li>;
      })}
    </ul>
  );
}

function Invitation({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex size-full flex-col items-center justify-center text-center ${compact ? "gap-4" : "gap-7 px-24"}`}>
      <p aria-hidden className={`font-display leading-[1.05] text-balance text-teracota-deep ${compact ? "text-[34px]" : "text-[64px]"}`}>
        Jadilah mitra pertama kami
      </p>
      <Button href={partnershipPage} className={compact ? "mt-2 min-w-0 text-[20px]" : "mt-3"}>
        Lihat paket kemitraan
      </Button>
    </div>
  );
}

export function Sponsor() {
  return (
    <section
      id="sponsor"
      data-scrollbar="light"
      aria-labelledby="sponsor-judul"
      className="relative flex items-center justify-center overflow-hidden bg-paper"
    >
      <h2 id="sponsor-judul" className="sr-only">
        {hasSponsors ? "Sponsor Kami" : "Jadilah mitra pertama kami"}
      </h2>
      {/* Songket corners hang off the section's own corners, so wide screens never cut them. */}
      <div aria-hidden className="ds-zoom-md absolute -top-12 right-4 size-0 max-md:hidden">
        <SongketCorner x={778.9 - 1512} y={-253} rotate="rotate(26deg)" maskAt="-28.368px 0px" />
      </div>
      <div aria-hidden className="ds-zoom-md absolute -bottom-10 left-4 size-0 max-md:hidden">
        <SongketCorner x={-349.44} y={356.22 - 982} rotate="rotate(-154deg)" maskAt="0px -58.164px" />
      </div>

      <div className="ds-zoom-md relative h-[982px] w-[1512px] shrink-0 max-md:hidden">
        {hasSponsors && (
        <div className="absolute top-[123.29px] left-1/2 -translate-x-1/2">
          <p aria-hidden data-reveal="rise" className="text-teracota text-stroke [--stroke-w:2px] [--stroke-c:var(--color-teracota)] font-display text-[64px] leading-[normal] whitespace-nowrap drop-shadow-[0_3.469px_3.5px_#0000007d]">
            Sponsor Kami
          </p>
        </div>
        )}

        {/* Without the title the frame sits at the stage's vertical centre. */}
        <div data-reveal="card" style={{ "--reveal-delay": "150ms" } as CSSProperties} className={hasSponsors ? "absolute inset-0" : "absolute inset-x-0 top-[-67.6px] h-full"}>
          {/* The frame: white field, 15px border in a radial gold-to-teracota gradient. */}
          <div
            className="absolute top-[251.09px] left-[179.61px] h-[615px] w-[1151px] border-[15px] border-transparent"
            style={{
              background:
                "linear-gradient(#fff, #fff) padding-box, radial-gradient(ellipse farthest-corner at 50% 50%, #edcb8b 75%, var(--color-teracota) 100%) border-box",
            }}
          >
            {hasSponsors ? <Logos /> : <Invitation />}
          </div>
          <div aria-hidden>
            {flourishes.map((f) => (
              <Flourish key={`${f.x}-${f.y}`} {...f} />
            ))}
          </div>
        </div>
      </div>

      {/* Phones: title (once there are sponsors) and the frame. */}
      <div className="w-full px-6 py-20 md:hidden">
        {hasSponsors && (
        <p aria-hidden data-reveal="rise" className="mb-8 text-teracota text-stroke [--stroke-w:2px] [--stroke-c:var(--color-teracota)] text-center font-display text-[36px] whitespace-nowrap drop-shadow-[0_3.469px_3.5px_#0000007d]">
          Sponsor Kami
        </p>
        )}
        <div
          data-reveal="card"
          className="w-full border-[8px] border-transparent px-5 py-10"
          style={{
            background:
              "linear-gradient(#fff, #fff) padding-box, radial-gradient(ellipse farthest-corner at 50% 50%, #edcb8b 75%, var(--color-teracota) 100%) border-box",
          }}
        >
          {hasSponsors ? <Logos compact /> : <Invitation compact />}
        </div>
      </div>
    </section>
  );
}
