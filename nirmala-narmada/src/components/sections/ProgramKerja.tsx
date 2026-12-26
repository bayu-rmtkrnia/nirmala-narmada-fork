import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

// Figma: "Proker Section" (1217:12589).

const gradient = "bg-linear-to-b from-teracota to-royal-green";

function ClusterCard({ name, gradient, labelAt, children }: {
  name: string;
  gradient: string;
  labelAt: "top" | "bottom";
  children: ReactNode;
}) {
  return (
    <li data-reveal="card" className={`relative h-[536px] w-[256px] shrink-0 overflow-hidden rounded-[16px] ${gradient}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {children}
      </div>
      <h3
        className={`absolute left-[18.21px] text-paper ${labelAt === "top" ? "top-[29px]" : "top-[447px]"}`}
      >
        <span className="block text-[24px] leading-[normal]">Klaster</span>{" "}
        <span className="text-stroke [--stroke-w:2px] [--stroke-c:var(--color-ivory)] -mt-[8px] block font-display text-[40px] leading-[normal]">{name}</span>
      </h3>
    </li>
  );
}

// Decorative songket ring, faded by its Figma mask. The ring turns on its own centre at
// 180 degrees a minute (one turn per 2 minutes) under the fixed fade.
function Ring({ side }: { side: "left" | "right" }) {
  const r =
    side === "left"
      ? {
          box: "left-[16.99px] top-[500px] size-[435.503px]",
          inner: "-scale-y-100 rotate-[124.65deg]",
          src: "/proker/ring-left.svg",
          mask: "/proker/ring-left-mask.svg",
          size: 313.037,
          maskSize: "605.718px 605.316px",
          maskPos: "-132.168px -55.389px",
        }
      : {
          box: "left-[calc(50%+182.96px)] top-[-49.93px] size-[611.221px]",
          inner: "rotate-[-27.32deg]",
          src: "/proker/ring-right.svg",
          mask: "/proker/ring-right-mask.svg",
          size: 453.637,
          maskSize: "849.34px 850.324px",
          maskPos: "-67.924px -181.728px",
        };
  return (
    <div aria-hidden data-reveal="fade" style={{ "--reveal-delay": "400ms" } as CSSProperties} className={`pointer-events-none absolute flex items-center justify-center max-md:hidden ${r.box}`}>
      <div
        className={`flex-none ${r.inner}`}
        style={{
          width: r.size,
          height: r.size,
          maskImage: `url(${r.mask})`,
          maskSize: r.maskSize,
          maskPosition: r.maskPos,
          maskRepeat: "no-repeat",
        }}
      >
        <Image src={r.src} alt="" width={r.size} height={r.size} className="max-w-none motion-safe:animate-[ring-spin_120s_linear_infinite]" />
      </div>
    </div>
  );
}

export function ProgramKerja() {
  return (
    <section id="program" data-scrollbar="light" aria-labelledby="program-judul" className="relative flex flex-col justify-center overflow-hidden bg-paper">
      <div className="ds-zoom relative mx-auto w-full max-w-[1512px] pt-[123px] pb-[120px] lg:h-[1000px] lg:w-[1512px] lg:max-w-none lg:pt-[165px] lg:pb-0">
        <Ring side="left" />
        <Ring side="right" />
        {/* Title at 80% of the Figma size on laptops and up; cards and rings keep theirs. */}
        <h2 id="program-judul" className="px-6 lg:pl-[139.4px] lg:[zoom:0.8]">
          <span data-reveal="fade" className="block text-[36px] leading-[normal] text-teracota-deep max-md:text-[24px]">Terstruktur melalui</span>{" "}
          <span data-reveal="rise" style={{ "--reveal-delay": "100ms" } as CSSProperties} className="text-teracota text-stroke [--stroke-w:3px] [--stroke-c:var(--color-teracota)] -mt-[16px] block font-display text-h1 drop-shadow-[0_4px_4px_#0000007d] max-md:mt-0 max-md:text-[60px]">
            Program Kerja
          </span>
        </h2>

        <ul data-reveal-stagger="110" className="mx-auto mt-[38px] flex w-fit flex-wrap justify-center gap-[8px] max-lg:[zoom:0.7] max-md:grid max-md:grid-cols-2 max-md:[zoom:0.62]">
          <ClusterCard name="Saintek" gradient={gradient} labelAt="bottom">
            <div className="absolute top-[-16px] left-[7px] flex h-[391.396px] w-[476.165px] items-center justify-center">
              <div className="relative h-[274.869px] w-[409.827px] flex-none rotate-[18.63deg] overflow-hidden">
                <Image
                  src="/proker/tablet.png"
                  alt=""
                  width={4096}
                  height={2305}
                  sizes="760px"
                  className="absolute top-[-28.18%] left-[-41.26%] h-[152.82%] w-[182.13%] max-w-none"
                />
              </div>
            </div>
            <div className="absolute top-[13.39px] left-[57.09px] flex h-[319.947px] w-[393.015px] items-center justify-center mix-blend-difference">
              <div className="relative h-[226.075px] w-[339.817px] flex-none rotate-[17.98deg]">
                <Image src="/proker/blackboard.jpg" alt="" fill sizes="340px" className="object-cover" />
              </div>
            </div>
          </ClusterCard>

          <ClusterCard name="Soshum" gradient={gradient} labelAt="top">
            <div className="absolute top-[128px] left-[-107px] flex h-[615.332px] w-[634.033px] items-center justify-center">
              <div className="relative h-[498.498px] w-[524.709px] flex-none rotate-[-14.7deg] blur-[2.6px] drop-shadow-[-28px_4px_3.55px_#00000061]">
                <Image src="/proker/books.png" alt="" fill sizes="525px" className="object-cover" />
              </div>
            </div>
          </ClusterCard>

          <ClusterCard name="Agro" gradient={gradient} labelAt="bottom">
            <div className="absolute top-[-126px] left-[-91px] flex h-[428.371px] w-[611.139px] items-center justify-center">
              <div className="relative h-[302.248px] w-[554.121px] flex-none rotate-[165.87deg] blur-[1.75px] drop-shadow-[2px_20px_3.8px_#00000078]">
                <Image src="/proker/trowel.png" alt="" fill sizes="554px" className="object-cover" />
              </div>
            </div>
          </ClusterCard>

          <ClusterCard name="Medika" gradient={gradient} labelAt="top">
            <div className="absolute top-[184.92px] left-[-78.88px] flex h-[463.163px] w-[466.736px] items-center justify-center">
              <div className="relative h-[251.017px] w-[406.607px] flex-none -scale-y-100 rotate-[-135.93deg] overflow-hidden blur-[3.8px] drop-shadow-[5px_-6px_10.85px_#000000ad]">
                <Image
                  src="/proker/stethoscope.png"
                  alt=""
                  width={4096}
                  height={2730}
                  sizes="470px"
                  className="absolute top-[-13.53%] left-[-7.81%] h-[124.36%] w-[115.19%] max-w-none"
                />
              </div>
            </div>
          </ClusterCard>
        </ul>
      </div>
    </section>
  );
}
