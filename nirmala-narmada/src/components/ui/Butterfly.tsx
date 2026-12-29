import Image from "next/image";
import type { CSSProperties } from "react";

// The songket butterflies from Figma (1573:2020, 1573:2153 and 1614:3544). Each file holds one wing, cut so
// its left edge is the butterfly's centre line; the other wing is the same drawing mirrored.
const wings = {
  teracota: { src: "/hero/butterfly-teracota-wing.svg", w: 214, h: 304 },
  green: { src: "/hero/butterfly-green-wing.svg", w: 151.122, h: 214.5 },
  teal: { src: "/hero/butterfly-teal-wing.svg", w: 151.122, h: 214.5 },
};

type ButterflyProps = {
  tone: keyof typeof wings;
  side: "left" | "right";
  /** Distance of the centre line from that side's edge, in Figma px. */
  x: number;
  /** Vertical position and visibility classes, e.g. "top-[66svh]". */
  className: string;
  /** Tilt in degrees. */
  turn: number;
  size?: number;
  blur?: string;
  /** Rhythm: give neighbours different values so they never beat together. */
  flap: string;
  flapDelay?: string;
  drift: string;
  revealDelay: string;
};

// Flaps slowly and drifts a little (keyframes in globals.css).
export function Butterfly({ tone, side, x, className, turn, size = 1, blur = "", flap, flapDelay = "0s", drift, revealDelay }: ButterflyProps) {
  const { src } = wings[tone];
  const w = wings[tone].w * size;
  const h = wings[tone].h * size;
  const wing = (
    <div className="origin-left will-change-transform motion-safe:animate-[wing-flap_var(--flap)_ease-in-out_var(--flap-delay)_infinite]">
      <Image src={src} alt="" width={w} height={h} className="max-w-none" />
    </div>
  );
  return (
    <div aria-hidden className={`pointer-events-none absolute ${side === "left" ? "left-0" : "right-0"} ${className}`}>
      <div
        data-reveal={side}
        className={`ds-zoom-ui absolute ${blur}`}
        style={{ "--reveal-delay": revealDelay, width: w * 2, height: h, top: -h / 2, [side]: x - w } as CSSProperties}
      >
        <div
          className="size-full motion-safe:animate-[butterfly-drift_var(--drift)_ease-in-out_infinite_alternate]"
          style={{ "--flap": flap, "--flap-delay": flapDelay, "--drift": drift } as CSSProperties}
        >
          <div className="relative size-full" style={{ rotate: `${turn}deg` }}>
            <div className="absolute top-0 left-1/2">{wing}</div>
            <div className="absolute top-0 left-1/2 origin-left -scale-x-100">{wing}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
