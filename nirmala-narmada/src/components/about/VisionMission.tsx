import type { CSSProperties } from "react";
import { missions, vision } from "@/lib/team";
import { Glow } from "./Glow";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
const title = "font-display text-[44px] leading-[1.1] text-teracota text-stroke [--stroke-c:var(--color-teracota)] [--stroke-w:2px] lg:text-[72px]";
const copy = "text-[17px] leading-[1.45] text-teracota-deep lg:text-[26px] lg:leading-[1.35]";

// Figma: "About Section" (1623:20719), with the vision and missions of the previous site. The
// missions hang from the right edge as drawn; on phones, where they wrap a lot, they are mirrored to
// read from the left.
export function VisionMission() {
  return (
    <section aria-label="Visi dan misi" className="relative mt-20 lg:mt-0 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-[100px] lg:pb-[40px]">
      <Glow className="ds-zoom-ui top-[342px] left-[-330px] max-lg:top-[620px]" turn={-33} pace={15} />
      <Glow className="ds-zoom-ui top-[-291px] right-[-351px]" turn={225} pace={12} />

      <div className="ds-zoom program-gutter">
        <div className="lg:mr-[25px] lg:ml-[96px]">
          <div className="lg:grid lg:grid-cols-[215px_1fr]">
            <h2 data-reveal="rise" className={`${title} lg:pt-[14px]`}>
              VISI
            </h2>
            <p data-reveal="fade" style={delay(150)} className={`mt-4 text-pretty lg:mt-0 ${copy}`}>
              {vision}
            </p>
          </div>

          <div className="mt-12 lg:mt-[64px] lg:text-right">
            <h2 data-reveal="rise" className={title}>
              MISI
            </h2>
            <ul data-reveal-stagger="110" className={`mt-3 lg:mt-[10px] lg:ml-[215px] ${copy}`}>
              {missions.map((m) => (
                <li key={m} data-reveal="fade">
                  <p className="py-[14px] text-pretty lg:pt-[16px] lg:pr-[20px] lg:pb-[14px]">{m}</p>
                  {/* Rule fading out on the side the text runs towards, solid from 42.8% as in Figma. */}
                  <div aria-hidden className="h-[2px] bg-linear-to-l from-teracota/0 to-teracota to-[42.8%] lg:bg-linear-to-r" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
