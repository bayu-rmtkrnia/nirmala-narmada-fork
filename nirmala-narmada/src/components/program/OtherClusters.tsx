import { clusterPath, following, getClusters, type Cluster } from "@/lib/programs";
import { ClusterArt } from "./ClusterArt";

// Label at the bottom, so honey runs into teracota here (the homepage card is the other way up).
const gradients = {
  saintek: "from-[#589a92] to-[#294e5b]",
  soshum: "from-[#ffdf95] to-teracota",
  agro: "from-[#17825e] to-[#1c5642]",
  medika: "from-[#8d0d26] to-[#d9223f]",
};

// Figma: "Program Kerja Klaster lainnya" (1594:8108).
export function OtherClusters({ cluster }: { cluster: Cluster }) {
  return (
    <section aria-labelledby="klaster-lain" className="ds-zoom program-gutter pt-16 pb-20 lg:pt-[104px] lg:pb-[100px]">
      <h2 id="klaster-lain" data-reveal="fade" className="text-[22px] leading-[normal] text-(--cluster-deep) lg:text-[32px] lg:text-(--cluster)">
        Program Kerja Klaster lainnya
      </h2>
      <ul data-reveal-stagger="110" className="mt-5 grid gap-3 md:grid-cols-3 md:gap-[7px] lg:mt-[26px]">
        {following(getClusters(), cluster, 3).map((c) => (
          <li key={c.slug} data-reveal="card">
            <a href={clusterPath(c)} className={`group relative block h-[220px] overflow-hidden rounded-[14px] bg-linear-to-b lg:h-[352px] ${gradients[c.slug]}`}>
              <div className="absolute inset-y-0 right-0 w-[381px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05] motion-reduce:transition-none max-md:w-[330px] md:max-lg:[zoom:0.7]">
                <ClusterArt slug={c.slug} layout="wide" />
              </div>
              <span className="absolute bottom-[18px] left-[20px] text-paper lg:bottom-[24px] lg:left-[28px]">
                <span className="block text-[17px] leading-[1] lg:text-[21px]">Klaster</span>{" "}
                <span className="mt-1 block font-display text-[34px] leading-[1.1] lg:text-[40px]">{c.name}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
