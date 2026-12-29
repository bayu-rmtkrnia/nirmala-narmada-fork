import type { CSSProperties } from "react";

// Figma's blurred ellipses (1614:3750, 1619:10609, 1624:20867, 1624:20868), cream at one end and clear at the other.
// They swell in, then float and wobble slowly like bubbles. Only transforms move, on layers around
// the blurred one, so the blur is painted once. `pace` keeps neighbours out of step. They stay behind
// all text of the page (-z-10, above the paper of <main>).
export function Glow({ className, turn, pace }: { className: string; turn: number; pace: number }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute -z-10 h-[582px] w-[621px] max-lg:[zoom:0.5] ${className}`}>
      <div data-reveal="bubble" className="size-full">
        <div className="size-full motion-safe:animate-[bubble-float_var(--pace)_ease-in-out_infinite_alternate]" style={{ "--pace": `${pace}s` } as CSSProperties}>
          <div className="size-full motion-safe:animate-[bubble-wobble_var(--pace)_ease-in-out_infinite_alternate]" style={{ "--pace": `${pace * 0.62}s` } as CSSProperties}>
            <div className="size-full rounded-[50%] bg-linear-to-r from-[#efcb73] to-paper/0 blur-[8px]" style={{ rotate: `${turn}deg` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
