import Image from "next/image";
import type { CSSProperties } from "react";
import { ClusterArt } from "@/components/program/ClusterArt";
import { Arrow } from "@/components/ui/Arrow";
import { clusterPath, getCluster, type ClusterSlug } from "@/lib/programs";

// Figma: "Proker Section" (1217:12589).

// Each cluster has its own color (Figma); the label sits where it reads best in ivory.
const gradients = {
  saintek: "bg-linear-to-b from-[#589a92] to-[#294e5b]",
  soshum: "bg-linear-to-b from-teracota to-[#ffdf95]",
  agro: "bg-linear-to-b from-[#17825e] to-[#1c5642]",
  medika: "bg-linear-to-b from-[#8d0d26] to-[#d9223f]",
};

function ClusterCard({ slug, labelAt }: { slug: ClusterSlug; labelAt: "top" | "bottom" }) {
  const cluster = getCluster(slug)!;
  return (
    <li data-reveal="card" data-parallax={labelAt === "top" ? 72 : 32} className={`group relative h-[536px] w-[256px] shrink-0 overflow-hidden rounded-[16px] ${gradients[slug]}`}>
      <ClusterArt slug={slug} />
      <h3
        className={`absolute left-[18.21px] text-paper ${labelAt === "top" ? "top-[29px]" : "top-[447px]"}`}
      >
        <span className="block text-[24px] leading-[normal]">Klaster</span>{" "}
        <span className="text-stroke [--stroke-w:2px] [--stroke-c:var(--color-ivory)] -mt-[8px] block font-display text-[40px] leading-[normal]">{cluster.name}</span>
      </h3>
      <a href={clusterPath(cluster)} aria-label={`Lihat ${cluster.programs.length} proker ${cluster.name}`} className="absolute inset-0 rounded-[16px] text-paper focus-visible:-outline-offset-4">
        <Arrow className={`absolute right-[20px] size-[20px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none ${labelAt === "top" ? "top-[22px]" : "top-[440px]"}`} />
      </a>
    </li>
  );
}

// Decorative songket ring, faded by its Figma mask. The ring turns on its own centre at
// 360 degrees a minute (one turn per minute) under the fixed fade.
function Ring({ side }: { side: "left" | "right" }) {
  const r =
    side === "left"
      ? {
          box: "left-[16.99px] top-[600px] size-[435.503px]",
          inner: "-scale-y-100 rotate-[124.65deg]",
          src: "/proker/ring-left.svg",
          mask: "/proker/ring-left-mask.svg",
          size: 313.037,
          maskSize: "605.718px 605.316px",
          maskPos: "-132.168px -55.389px",
        }
      : {
          box: "left-[calc(50%+182.96px)] top-[-29.93px] size-[611.221px]",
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
        <Image src={r.src} alt="" width={r.size} height={r.size} className="max-w-none motion-safe:animate-[ring-spin_60s_linear_infinite]" />
      </div>
    </div>
  );
}

export function ProgramKerja() {
  return (
    <section id="program" data-scrollbar="light" aria-labelledby="program-judul" className="relative z-10 flex min-h-svh flex-col justify-center overflow-hidden rounded-[24px] bg-paper md:rounded-[40px]">
      <div className="ds-zoom relative mx-auto w-full max-w-[1512px] pt-[123px] pb-[120px] lg:h-[1000px] lg:w-[1512px] lg:max-w-none lg:pt-[165px] lg:pb-0">
        <Ring side="left" />
        <Ring side="right" />
        {/* Title at 80% of the Figma size on laptops and up; cards and rings keep theirs. */}
        <h2 id="program-judul" className="px-6 lg:pl-[139.4px] lg:[zoom:0.8]">
          <span data-reveal="fade" className="block text-[36px] leading-[normal] text-teracota-deep max-md:text-[24px]">Terstruktur melalui</span>{" "}
          <span data-reveal="rise" style={{ "--reveal-delay": "100ms" } as CSSProperties} className="text-teracota text-stroke [--stroke-w:3px] [--stroke-c:var(--color-teracota)] -mt-[16px] block font-display text-h1 max-md:mt-0 max-md:text-[60px]">
            Program Kerja
          </span>
        </h2>

        <ul data-reveal-stagger="110" className="mx-auto mt-[38px] flex w-fit flex-wrap justify-center gap-[8px] max-lg:[zoom:0.7] max-md:grid max-md:grid-cols-2 max-md:[zoom:0.62]">
          <ClusterCard slug="saintek" labelAt="bottom" />
          <ClusterCard slug="soshum" labelAt="top" />
          <ClusterCard slug="agro" labelAt="bottom" />
          <ClusterCard slug="medika" labelAt="top" />
        </ul>
      </div>
    </section>
  );
}
