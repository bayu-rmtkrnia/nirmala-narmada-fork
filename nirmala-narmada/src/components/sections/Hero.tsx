import Image from "next/image";
import type { CSSProperties } from "react";
import { Wordmark } from "@/components/Wordmark";

// The two songket butterflies from Figma (1573:2020 and 1573:2153). Each file holds one wing, cut
// so its left edge is the butterfly's centre line; the other wing is the same drawing mirrored.
// Position is the centre line's midpoint on the 1512 x 982 frame (x from the nearest edge, y as a
// share of the screen). The teracota one is out of focus in Figma, close to the viewer.
const butterflies = {
  left: { src: "/hero/butterfly-teracota-wing.svg", w: 214, h: 304, x: 91.7, at: "top-[66svh] left-0", turn: 28.82, blur: "blur-[4.89px]", flap: "6.4s", delay: "-2.3s", drift: "8s", reveal: "650ms" },
  right: { src: "/hero/butterfly-green-wing.svg", w: 151.122, h: 214.5, x: 64.9, at: "top-[40svh] right-0", turn: -47, blur: "", flap: "5.2s", delay: "0s", drift: "6.5s", reveal: "750ms" },
};

// Flaps slowly and drifts a little (keyframes in globals.css). The rhythms differ, so the two
// never beat together.
function Butterfly({ side }: { side: "left" | "right" }) {
  const b = butterflies[side];
  const wing = (
    <div className="origin-left will-change-transform motion-safe:animate-[wing-flap_var(--flap)_ease-in-out_var(--flap-delay)_infinite]">
      <Image src={b.src} alt="" width={b.w} height={b.h} className="max-w-none" />
    </div>
  );
  return (
    <div aria-hidden className={`pointer-events-none absolute max-lg:hidden ${b.at}`}>
      <div
        data-reveal={side}
        className={`ds-zoom-ui absolute ${b.blur}`}
        style={{ "--reveal-delay": b.reveal, width: b.w * 2, height: b.h, top: -b.h / 2, [side]: b.x - b.w } as CSSProperties}
      >
        <div
          className="size-full motion-safe:animate-[butterfly-drift_var(--drift)_ease-in-out_infinite_alternate]"
          style={{ "--flap": b.flap, "--flap-delay": b.delay, "--drift": b.drift } as CSSProperties}
        >
          <div className="relative size-full" style={{ rotate: `${b.turn}deg` }}>
            <div className="absolute top-0 left-1/2">{wing}</div>
            <div className="absolute top-0 left-1/2 origin-left -scale-x-100">{wing}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Figma: "Hero Section" (1049:781). Fills the screen, plus 40px that slide under the
// rounded top of the next section; the lettering sits at the optical centre of the screen.
export function Hero() {
  return (
    <header
      id="beranda"
      data-scrollbar="dark"
      data-scrollbar-track="#143311"
      className="relative -mb-10 h-[calc(100svh+40px)] min-h-[600px] overflow-hidden bg-royal-green"
    >
      <Image
        src="/hero/waterfall.jpg"
        alt="Air terjun di tengah hutan hijau dengan kolam berair jernih"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[40%_50%]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[38.6%] bg-linear-to-b from-royal-green/0 from-[25.426%] to-royal-green to-[108.94%] opacity-59"
      />

      <Butterfly side="left" />
      <Butterfly side="right" />

      <div className="absolute inset-0 flex items-center justify-center pt-[calc(40px*var(--dsc-lg))] pb-10">
        <h1 className="sr-only">Nirmala Narmada — KKN-PPM UGM Periode II 2027</h1>
        <div className="ds-zoom max-md:[zoom:0.55]">
          <div data-reveal="card" style={{ "--reveal-delay": "300ms" } as CSSProperties}>
            <Wordmark tone="silver" />
          </div>
          <p
            aria-hidden
            data-reveal="fade"
            style={{ "--reveal-delay": "550ms" } as CSSProperties}
            className="mt-[2.7px] bg-[url(/hero/texture-kkn.png)] bg-cover bg-center bg-clip-text text-center font-display text-[32.037px] text-stroke [--stroke-w:0.66px] [--stroke-c:#fff] drop-shadow-[0_4px_3px_#00000080] leading-none text-transparent"
          >
            KKN-PPM UGM Periode II 2027 
          </p>
          <p
            data-reveal="fade"
            className="mt-[16.9px] bg-[url(/hero/texture-kecamatan.png)] bg-cover bg-center bg-clip-text text-center text-[27px] leading-none text-transparent drop-shadow-[0_2.642px_2.642px_#000000d1]"
            style={{ fontFeatureSettings: '"ss03" 1', "--reveal-delay": "700ms" } as CSSProperties}
          >
            Kecamatan Narmada, Kab. Lombok Barat, NTB
          </p>
        </div>
      </div>
    </header>
  );
}
