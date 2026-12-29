"use client";

import { useState, type PointerEvent, type ReactNode } from "react";

const TILT = 9; // degrees at the card's edge

// A card that leans towards the mouse and turns over when pressed. The button lies still on top
// while the card moves under it, so the press area and the focus ring never swing away.
// --px / --py (0 to 1, the mouse's place on the card) also drive the shine and the photo's shift
// in MemberCard. Touch and reduced motion skip the lean.
export function FlipCard({ label, front, back }: { label: string; front: ReactNode; back: ReactNode }) {
  const [flipped, setFlipped] = useState(false);

  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", ((e.clientX - box.left) / box.width).toFixed(3));
    e.currentTarget.style.setProperty("--py", ((e.clientY - box.top) / box.height).toFixed(3));
  };
  const settle = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--px");
    e.currentTarget.style.removeProperty("--py");
  };

  return (
    <div onPointerMove={lean} onPointerLeave={settle} className="group/card relative h-full perspective-[1100px]">
      <div
        className="h-full transition-transform duration-700 ease-out transform-3d group-hover/card:duration-200 motion-reduce:transition-none"
        style={{ transform: `rotateX(calc((0.5 - var(--py, 0.5)) * ${TILT * 2}deg)) rotateY(calc((var(--px, 0.5) - 0.5) * ${TILT * 2}deg))` }}
      >
        <div
          className={`grid h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.45,0,0.2,1)] transform-3d *:[grid-area:1/1] *:backface-hidden motion-reduce:transition-none ${flipped ? "[transform:rotateY(180deg)]" : ""}`}
        >
          {front}
          {back}
        </div>
      </div>
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={label}
        onClick={() => setFlipped((f) => !f)}
        className="absolute inset-0 z-20 cursor-pointer rounded-[8px]"
      />
    </div>
  );
}
