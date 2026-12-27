import Image from "next/image";
import type { ReactNode } from "react";
import type { ClusterSlug } from "@/lib/programs";

// The object on each cluster's card, placed for the tall homepage card (256 x 536). On the wide
// card (381 x 352) of the cluster pages, Figma draws the same art smaller and shifted.
const art: Record<ClusterSlug, ReactNode> = {
  saintek: (
    <>
      <div className="absolute top-[-16px] left-[7px] flex h-[391.396px] w-[476.165px] items-center justify-center">
        <div className="relative h-[274.869px] w-[409.827px] flex-none rotate-[18.63deg] overflow-hidden">
          <Image src="/proker/tablet.png" alt="" width={4096} height={2305} sizes="(max-width: 767px) 480px, 760px" className="absolute top-[-28.18%] left-[-41.26%] h-[152.82%] w-[182.13%] max-w-none" />
        </div>
      </div>
      <div className="absolute top-[13.39px] left-[57.09px] flex h-[319.947px] w-[393.015px] items-center justify-center mix-blend-difference">
        <div className="relative h-[226.075px] w-[339.817px] flex-none rotate-[17.98deg]">
          <Image src="/proker/blackboard.jpg" alt="" fill sizes="(max-width: 767px) 220px, 340px" className="object-cover" />
        </div>
      </div>
    </>
  ),
  soshum: (
    <div className="absolute top-[128px] left-[-107px] flex h-[615.332px] w-[634.033px] items-center justify-center">
      <div className="relative h-[498.498px] w-[524.709px] flex-none rotate-[-14.7deg] blur-[2.6px] drop-shadow-[-28px_4px_3.55px_#00000061]">
        <Image src="/proker/books.png" alt="" fill sizes="(max-width: 767px) 330px, 525px" className="object-cover" />
      </div>
    </div>
  ),
  agro: (
    <div className="absolute top-[-126px] left-[-91px] flex h-[428.371px] w-[611.139px] items-center justify-center">
      <div className="relative h-[302.248px] w-[554.121px] flex-none rotate-[165.87deg] blur-[1.75px] drop-shadow-[2px_20px_3.8px_#00000078]">
        <Image src="/proker/trowel.png" alt="" fill sizes="(max-width: 767px) 350px, 554px" className="object-cover" />
      </div>
    </div>
  ),
  medika: (
    <div className="absolute top-[184.92px] left-[-78.88px] flex h-[463.163px] w-[466.736px] items-center justify-center">
      <div className="relative h-[251.017px] w-[406.607px] flex-none -scale-y-100 rotate-[-135.93deg] overflow-hidden blur-[3.8px] drop-shadow-[5px_-6px_10.85px_#000000ad]">
        <Image src="/proker/stethoscope.png" alt="" width={4096} height={2730} sizes="(max-width: 767px) 300px, 470px" className="absolute top-[-13.53%] left-[-7.81%] h-[124.36%] w-[115.19%] max-w-none" />
      </div>
    </div>
  ),
};

const wide: Record<ClusterSlug, string> = {
  saintek: "translate(40.8px, -73.3px) scale(0.917)",
  agro: "translate(61px, -7.7px) scale(0.867)",
  medika: "translate(177.5px, -247.4px) scale(0.867)",
  soshum: "translate(152px, -262px) scale(0.867)",
};

export function ClusterArt({ slug, layout = "tall" }: { slug: ClusterSlug; layout?: "tall" | "wide" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 origin-top-left" style={layout === "wide" ? { transform: wide[slug] } : undefined}>
      {art[slug]}
    </div>
  );
}
