import Image from "next/image";
import type { CSSProperties } from "react";
import { getCluster, type ClusterSlug } from "@/lib/programs";
import type { Member } from "@/lib/team";
import { FlipCard } from "./FlipCard";

// From the cluster's color to a lighter one. The light end is darker than Figma's (#589a92) so the
// small text over it keeps 4.5:1.
const tones: Record<ClusterSlug, { card: string; role: string }> = {
  saintek: { card: "from-[#2a505c] to-[#437a76]", role: "text-[#2a505c]" },
  soshum: { card: "from-[#8f4718] to-[#ad5b21]", role: "text-teracota-deep" },
  agro: { card: "from-[#1c5843] to-[#2a7a5d]", role: "text-[#1c5843]" },
  medika: { card: "from-[#900e27] to-[#b81c38]", role: "text-[#900e27]" },
};

const face = "rounded-[8px] bg-linear-to-b shadow-[0_9px_14px_-3px_#00000066]";

// Gloss under the mouse: a soft light spot, and a bright band that slides across as it moves.
// `mirrored` is for the back, which is seen from the other side.
function Shine({ mirrored = false }: { mirrored?: boolean }) {
  const x = mirrored ? "(1 - var(--px, 0.5))" : "var(--px, 0.5)";
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
      style={{
        backgroundImage: `radial-gradient(circle at calc(${x} * 100%) calc(var(--py, 0.5) * 100%), rgb(255 255 255 / 0.28), transparent 55%), linear-gradient(115deg, transparent 40%, rgb(255 255 255 / 0.1) 45%, rgb(255 255 255 / 0.42) 50%, rgb(255 255 255 / 0.1) 55%, transparent 60%)`,
        backgroundSize: "100% 100%, 300% 100%",
        backgroundPosition: `0 0, calc(100% - ${x} * 100%) 0`,
      }}
    />
  );
}

// Figma: the member card (1621:20279), 235 x 320 with the role on a ribbon over its top edge.
// It floats by `depth` px while scrolling (ParallaxCards), leans towards the mouse and turns over
// when pressed (FlipCard).
export function MemberCard({ member, delay, depth }: { member: Member; delay: number; depth: number }) {
  const tone = tones[member.cluster];
  const front = (
    <div className={`relative flex flex-col pt-[7px] text-paper lg:pt-[10px] ${face} ${tone.card}`}>
      <p
        className={`absolute top-[-13px] left-1/2 z-10 -translate-x-1/2 bg-paper px-[16px] text-[14px] leading-[24px] font-bold whitespace-nowrap [clip-path:polygon(11px_0,calc(100%-11px)_0,100%_50%,calc(100%-11px)_100%,11px_100%,0_50%)] lg:px-[18px] lg:text-[16px] lg:leading-[25px] ${tone.role}`}
      >
        {member.role}
      </p>
      <div className="relative mx-[7px] aspect-[218/232] overflow-hidden rounded-[3px] lg:mx-[9px]">
        <Image src={member.photo} alt={`Foto ${member.name}`} fill sizes="(max-width: 767px) 45vw, (max-width: 1023px) 22vw, 14vw" className="object-cover transition-transform duration-700 ease-out group-hover/card:[transform:scale(1.07)_translate(calc((0.5-var(--px,0.5))*5%),calc((0.5-var(--py,0.5))*5%))] group-hover/card:duration-200 motion-reduce:transition-none" />
      </div>
      <div className="px-[8px] pt-[6px] pb-[10px] lg:px-[9px] lg:pt-[5px]">
        <h3 className="text-[14px] leading-[1.25] font-bold lg:text-[15px]">{member.name}</h3>
        <p className="mt-[2px] text-[12px] leading-[1.3] lg:text-[13.5px]">
          {member.major}
          <span className="sr-only">, klaster {getCluster(member.cluster)?.name}</span>
        </p>
      </div>
      <span aria-hidden className="mt-auto mb-[1px] block h-[18px] rounded-b-[7px] bg-[url(/tentang/strip-pita.webp)] bg-[length:auto_100%] bg-repeat-x lg:h-[25px]" />
      <Shine />
    </div>
  );
  // The same color, with only the emblem as a white silhouette.
  const back = (
    <div aria-hidden className={`relative flex [transform:rotateY(180deg)] items-center justify-center ${face} ${tone.card}`}>
      <Image src="/brand/logo-siluet.svg" alt="" width={130} height={133} className="h-auto w-[52%]" />
      <Shine mirrored />
    </div>
  );
  return (
    <li
      data-reveal="card"
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className="w-[calc((100%-(var(--cols)-1)*var(--gap))/var(--cols)-0.1px)]"
    >
      <div data-parallax={depth} className="h-full">
        <FlipCard label={`Balik kartu ${member.name}`} front={front} back={back} />
      </div>
    </li>
  );
}
