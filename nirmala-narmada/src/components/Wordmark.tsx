import Image from "next/image";

// "Nirmala Narmada" lettering from Figma: the "irmala" / "armada" text in the display font,
// plus the flourished N, songket tiles and leaves as separate vectors. Coordinates are
// relative to the composition's top-left, in the 1512px design.
type Tone = "silver" | "white" | "teracota";

const parts = (tone: Tone) => `/wordmark/${tone}`;

export function Wordmark({ tone = "silver", flat = false, className = "" }: { tone?: Tone; flat?: boolean; className?: string }) {
  const p = parts(tone);
  const text = {
    silver: "text-gradient-silver text-stroke [--stroke-w:2px] [--stroke-c:#fff]",
    white: "text-paper text-stroke [--stroke-w:2px] [--stroke-c:var(--color-paper)]",
    teracota: "text-teracota text-stroke [--stroke-w:2px] [--stroke-c:var(--color-teracota)]",
  }[tone];

  return (
    <div
      role="img"
      aria-label="Nirmala Narmada"
      className={`relative h-[240px] w-[586px] shrink-0 ${flat ? "" : "drop-shadow-[0_4px_3px_#00000080]"} ${className}`}
    >
      <span
        aria-hidden
        className={`absolute top-[63.97px] left-[172.71px] font-display text-[83.622px] leading-[normal] whitespace-nowrap ${text}`}
      >
        irmala
      </span>
      <span
        aria-hidden
        className={`absolute top-[138.3px] left-[159.55px] font-display text-[83.622px] leading-[normal] whitespace-nowrap ${text}`}
      >
        armada
      </span>

      <Image src={`${p}-v100.svg`} alt="" width={259.983} height={183.261} className="absolute top-0 left-[30.17px] max-w-none" />
      <Image src={`${p}-v99.svg`} alt="" width={257.038} height={180.317} className="absolute top-[1.46px] left-[31.66px] max-w-none" />
      <Image src={`${p}-v98.svg`} alt="" width={153.009} height={220.675} className="absolute top-[7.19px] left-0 max-w-none" />
      <Image src={`${p}-v101.svg`} alt="" width={35.494} height={30.499} className="absolute top-[4.97px] left-[249.69px] h-[30.499px] w-[35.494px] max-w-none" />

      <div className="absolute top-[53.61px] left-[26.29px] flex h-[47.845px] w-[47.99px] items-center justify-center">
        <Image src={`${p}-v102.svg`} alt="" width={33.4234} height={34.6013} className="max-w-none -rotate-130" />
      </div>
      <div className="absolute top-[69.34px] left-[525.14px] flex h-[90.513px] w-[63.345px] items-center justify-center">
        <Image src={`${p}-union.svg`} alt="" width={60.1606} height={88.6474} className="max-w-none -scale-y-100 rotate-[177.54deg]" />
      </div>
      <div className="absolute top-[138.3px] left-[13.53px] flex h-[48.118px] w-[36.75px] items-center justify-center">
        <Image src={`${p}-union1.svg`} alt="" width={30.0604} height={44.2037} className="max-w-none -scale-y-100 rotate-[-169.84deg]" />
      </div>
    </div>
  );
}
