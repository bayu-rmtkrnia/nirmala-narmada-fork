"use client";

import { useEffect, useRef, useState } from "react";
import { createGamelan } from "@/lib/gamelan";

// The line is a string fixed at both ends: straight while the music is off, and a clean travelling
// sine while it plays, swelling with the gamelan's loudness (after lusion.co's sound toggle).
// It eases between the two instead of switching.
const X0 = 17;
const X1 = 64;
const CY = 40.5;
const POINTS = 64;
const CYCLES = 2;

function linePath(amp: number, phase: number) {
  let d = "";
  for (let i = 0; i <= POINTS; i++) {
    const u = i / POINTS;
    // Pinned at both ends, at full height soon after, so the crests match.
    const e = Math.min(1, Math.min(u, 1 - u) / 0.28);
    const env = e * e * (3 - 2 * e);
    const y = CY + amp * env * Math.sin(2 * Math.PI * CYCLES * u - phase);
    d += `${i ? "L" : "M"}${(X0 + (X1 - X0) * u).toFixed(2)} ${y.toFixed(2)}`;
  }
  return d;
}

const REST = `M${X0} ${CY}H${X1}`;

type Engine = ReturnType<typeof createGamelan>;

export function NavWave() {
  const path = useRef<SVGPathElement>(null);
  const engine = useRef<Engine>(null);
  const state = useRef({ playing: false, amp: 0, phase: 0, raf: 0, last: 0 });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const s = state.current;
    return () => {
      cancelAnimationFrame(s.raf);
      engine.current?.stop();
    };
  }, []);

  // Runs only while the music plays or the line is settling; it stops itself once straight.
  const animate = () => {
    const s = state.current;
    if (s.raf) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - s.last) / 1000);
      s.last = now;
      // Reduced motion: a still wave says "playing" without moving.
      const level = reduce ? 0.1 : (engine.current?.level() ?? 0);
      const target = s.playing ? Math.min(13, 7.5 + level * 28) : 0;
      // Swells quickly with a note, sinks back slowly.
      s.amp += (target - s.amp) * (1 - Math.exp(-dt * (target > s.amp ? 9 : 3.5)));
      if (!reduce) s.phase += dt * 5;

      if (!s.playing && s.amp < 0.05) {
        s.amp = 0;
        s.raf = 0;
        path.current?.setAttribute("d", REST);
        return;
      }
      path.current?.setAttribute("d", linePath(s.amp, s.phase));
      s.raf = requestAnimationFrame(frame);
    };
    s.raf = requestAnimationFrame(frame);
  };

  const toggle = () => {
    if (!engine.current) engine.current = createGamelan();
    if (!engine.current) return;
    const next = !state.current.playing;
    state.current.playing = next;
    if (next) engine.current.start();
    else engine.current.stop();
    setPlaying(next);
    animate();
  };

  const label = playing ? "Hentikan musik gamelan" : "Putar musik gamelan";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={label}
      title={label}
      className="relative size-[70.97px] shrink-0 cursor-pointer rounded-full max-sm:hidden"
    >
      <svg
        aria-hidden
        width="80.97"
        height="80.97"
        viewBox="0 0 80.97 80.97"
        fill="none"
        className="absolute -top-[5px] -left-[5px] max-w-none"
      >
        <rect x="2.5" y="2.5" width="75.97" height="75.97" rx="37.985" fill="white" />
        <rect x="2.5" y="2.5" width="75.97" height="75.97" rx="37.985" stroke="url(#nav-wave-ring)" strokeWidth="5" />
        <path
          ref={path}
          d={REST}
          stroke="var(--cluster, #B86226)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="nav-wave-ring" x1="58.9554" y1="9.5" x2="15.4554" y2="76" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F0ECE4" />
            <stop offset="1" stopColor="#F0ECE4" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </button>
  );
}
