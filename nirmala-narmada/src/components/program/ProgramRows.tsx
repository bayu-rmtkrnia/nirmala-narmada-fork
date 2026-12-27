import { programPath, type Cluster, type Program } from "@/lib/programs";

// Figma: the program rows ("Component 1-4", 1594:8066). The whole row is the link. "Lihat Detail"
// rests as plain text and fills into Figma's button when the row is hovered or focused.
export function ProgramRows({ cluster, programs, heading: Heading = "h2" }: { cluster: Cluster; programs: Program[]; heading?: "h2" | "h3" }) {
  return (
    <ul>
      {programs.map((p) => (
        <li
          key={p.slug}
          data-reveal="fade"
          className="group relative grid gap-x-12 gap-y-3 border-b-2 border-(--cluster) py-8 lg:grid-cols-[1fr_minmax(0,577px)] lg:pt-[45px] lg:pb-[24px]"
        >
          <Heading className="font-display text-[36px] leading-[1.15] text-balance text-(--cluster) lg:text-[64px] lg:leading-[1.2]">
            <a href={programPath(cluster, p)} className="after:absolute after:inset-0">
              {p.name}
            </a>
          </Heading>
          <div className="flex flex-col gap-4 lg:items-end lg:pt-[14px] lg:text-right">
            <p className="max-w-[577px] text-[17px] leading-[1.4] text-pretty text-[#3d3d3d] lg:text-[24px] lg:leading-[1.3]">{p.description}</p>
            <span
              aria-hidden
              className="mt-auto w-fit rounded-[5px] py-1 text-[16px] text-(--cluster-deep) underline decoration-1 underline-offset-4 transition-[background-color,color,padding] duration-300 group-focus-within:bg-(--cluster-deep) group-focus-within:px-6 group-focus-within:text-ivory group-focus-within:no-underline group-hover:bg-(--cluster-deep) group-hover:px-6 group-hover:text-ivory group-hover:no-underline motion-reduce:transition-none lg:text-[21px]"
            >
              Lihat Detail
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
