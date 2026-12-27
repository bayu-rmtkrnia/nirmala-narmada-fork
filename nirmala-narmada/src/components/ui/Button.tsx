import type { ComponentPropsWithoutRef } from "react";
import { Arrow } from "./Arrow";

// On phones every button is 44px tall with 17px text.
type Variant = "primary" | "secondary" | "outline";

// Figma: "button 1" (primary) and "button 2" (secondary), with their ":hover" symbols.
// On hover the colors swap and an up-right arrow slides in. The button never changes width:
// room for the arrow is always reserved, and at rest the label is shifted to the optical
// centre; on hover the label moves aside as the arrow arrives.
// "button 3" (outline) is transparent and has no hover symbol in Figma; it fills with royal green
// on hover. Set it on teracota-deep, where its label is 4.7:1.
// Primary uses the text-safe teracota; its hover label is royal green (cream + teracota is 3.3:1).
const variants: Record<Variant, string> = {
  primary: "bg-teracota-deep text-ivory hover:bg-cream hover:text-royal-green",
  secondary: "bg-cream text-royal-green hover:bg-royal-green hover:text-cream",
  outline: "border-2 border-cream text-bright-yellow hover:bg-royal-green",
};

type ButtonProps =
  | ({ variant?: Variant; href: string } & ComponentPropsWithoutRef<"a">)
  | ({ variant?: Variant; href?: undefined } & ComponentPropsWithoutRef<"button">);

export function Button(allProps: ButtonProps) {
  const { variant = "primary", className = "", children } = allProps;
  const classes = `group inline-flex h-14 min-w-62 items-center justify-center overflow-hidden rounded-lg px-6 font-sans text-button max-md:h-11 max-md:min-w-0 max-md:px-4 max-md:text-[17px] transition-colors duration-200 ${variants[variant]} ${className}`;

  // The arrow takes its size from the label (27px at 32px): arrow 0.84em + gap 0.28em; the row rests half of that to the right so the label is centred.
  const ease = "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
  const content = (
    <span
      className={`inline-flex translate-x-[0.56em] items-center gap-[0.28em] whitespace-nowrap transition-transform group-hover:translate-x-0 group-focus-visible:translate-x-0 ${ease}`}
    >
      <span>{children}</span>
      <Arrow
        className={`size-[0.84em] shrink-0 -translate-x-2 opacity-0 transition-[opacity,translate] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${ease}`}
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
