import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary" | "outline";

// Figma: "button 1" (primary) and "button 2" (secondary), with their ":hover" symbols.
// On hover the colors swap and an up-right arrow slides in. The button never changes width:
// room for the arrow is always reserved, and at rest the label is shifted to the optical
// centre; on hover the label moves aside as the arrow arrives.
// "button 3" (outline) has no hover symbol in Figma. Its transparent fill left the label at
// ~3:1 on the orange gradient, so it sits on earth (6.7:1) and deepens to royal green on hover.
// Primary uses the text-safe teracota; its hover label is royal green (cream + teracota is 3.3:1).
const variants: Record<Variant, { base: string; arrow: string }> = {
  primary: {
    base: "bg-teracota-deep text-ivory hover:bg-cream hover:text-royal-green",
    arrow: "/icons/arrow-up-right-teracota.svg",
  },
  secondary: {
    base: "bg-cream text-royal-green hover:bg-royal-green hover:text-cream",
    arrow: "/icons/arrow-up-right-cream.svg",
  },
  outline: {
    base: "border-2 border-cream bg-earth text-bright-yellow hover:bg-royal-green",
    arrow: "/icons/arrow-up-right-cream.svg",
  },
};

type ButtonProps =
  | ({ variant?: Variant; href: string } & ComponentPropsWithoutRef<"a">)
  | ({ variant?: Variant; href?: undefined } & ComponentPropsWithoutRef<"button">);

export function Button(allProps: ButtonProps) {
  const { variant = "primary", className = "", children } = allProps;
  const v = variants[variant];
  const classes = `group inline-flex h-14 min-w-62 items-center justify-center overflow-hidden rounded-lg px-6 font-sans text-button transition-colors duration-200 ${v.base} ${className}`;

  // Arrow is 27px + 9px gap = 36px; the row rests 18px to the right so the label is centred.
  const ease = "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
  const content = (
    <span
      className={`inline-flex translate-x-[18px] items-center gap-2.25 whitespace-nowrap transition-transform group-hover:translate-x-0 group-focus-visible:translate-x-0 ${ease}`}
    >
      <span>{children}</span>
      <Image
        src={v.arrow}
        alt=""
        width={27}
        height={27}
        className={`shrink-0 -translate-x-2 opacity-0 transition-[opacity,translate] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${ease}`}
      />
    </span>
  );

  if (allProps.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { variant: _v, className: _c, children: _ch, ...rest } = allProps;
    return (
      <a {...rest} className={classes}>
        {content}
      </a>
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, className: _c, children: _ch, ...rest } = allProps;
  return (
    <button type="button" {...rest} className={classes}>
      {content}
    </button>
  );
}
