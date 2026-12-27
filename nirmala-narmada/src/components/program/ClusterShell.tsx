import type { CSSProperties, ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { PageMotion } from "@/components/site/PageMotion";
import { SkipLink } from "@/components/site/SkipLink";
import type { Cluster } from "@/lib/programs";

// Frame of every program page: --cluster (titles, lines) and --cluster-deep (small text, filled
// controls, footer) carry the cluster's color through the page.
export function ClusterShell({ cluster, children }: { cluster: Cluster; children: ReactNode }) {
  return (
    <div style={{ "--cluster": cluster.color, "--cluster-deep": cluster.colorDeep } as CSSProperties}>
      <SkipLink />
      <Navbar />
      <div data-scrollbar="light" className="relative z-10 overflow-hidden rounded-b-[24px] bg-white md:rounded-b-[40px]">
        {children}
      </div>
      <Footer color={cluster.colorDeep} />
      <PageMotion />
    </div>
  );
}
