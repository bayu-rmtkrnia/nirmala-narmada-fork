"use client";

import { useEffect, useRef, useState } from "react";
import { createGamelan } from "@/lib/gamelan";

// The line is a string fixed at both ends: a still, shallow wave while the music is off (so it
// reads as sound, not a minus sign), trembling a little on
// hover, and vibrating with the gamelan's loudness while it plays (after lusion.co's sound
// toggle). The shape eases between states instead of switching.
const X0 = 17;
const X1 = 64;
const CY = 40.5;
const POINTS = 40;

function linePath(amp: number, t: number) {
  let d = "";
  for (let i = 0; i <= POINTS; i++) {
    const u = i / POINTS;
    const env = Math.sin(Math.PI * u);
    const wave = Math.sin(2 * Math.PI * 1.5 * u - t * 5.2) * 0.72 + Math.sin(2 * Math.PI * 2.5 * u + t * 3.4) * 0.28;
    const x = X0 + (X1 - X0) * u;
    const y = CY + amp * env * wave;
    d += `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d;
}

// Resting shape: a frozen wave, low enough to read as "quiet".
const REST_AMP = 2.4;
const REST = linePath(REST_AMP, 0);

type Engine = ReturnType<typeof createGamelan>;

export function NavWave() {
  const path = useRef<SVGPathElement>(null);
  const engine = useRef<Engine>(null);
  const state = useRef({ playing: false, hover: false, amp: REST_AMP, t: 0, raf: 0, last: 0 });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const s = state.current;
    return () => {
      cancelAnimationFrame(s.raf);
      engine.current?.stop();
    };
  }, []);

  // Runs only while the line is moving or settling; it stops itself once flat and idle.
  const animate = () => {
    const s = state.current;
    if (s.raf) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - s.last) / 1000);
      s.last = now;
      const level = s.playing ? (engine.current?.level() ?? 0) : 0;
      const target = s.playing ? 4.5 + level * 9 : s.hover ? 3.6 : REST_AMP;
      s.amp += (target - s.amp) * Math.min(1, dt * 6);
      if (!reduce) s.t += dt * (s.playing ? 1.6 : 0.8);
      path.current?.setAttribute("d", linePath(s.amp, s.t));

      if (!s.playing && !s.hover && Math.abs(s.amp - REST_AMP) < 0.02) {
        s.amp = REST_AMP;
        s.raf = 0;
        return;
      }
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

  const hover = (on: boolean) => {
    state.current.hover = on;
    animate();
  };

  const label = playing ? "Hentikan musik gamelan" : "Putar musik gamelan";

  return (
    <button
      type="button"
      onClick={toggle}
      onPointerEnter={() => hover(true)}
      onPointerLeave={() => hover(false)}
      onFocus={() => hover(true)}
      onBlur={() => hover(false)}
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
          stroke="#B86226"
          strokeWidth="5.5"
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
