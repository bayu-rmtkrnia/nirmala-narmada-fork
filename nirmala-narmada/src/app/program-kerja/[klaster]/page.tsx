import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramHero } from "@/components/program/ProgramHero";
import { SdgIcons } from "@/components/program/SdgIcons";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { PageMotion } from "@/components/site/PageMotion";
import { SkipLink } from "@/components/site/SkipLink";
import { Arrow } from "@/components/ui/Arrow";
import { getCluster, getClusters, programPath } from "@/lib/programs";

// Prerendered in full and reached by plain links, so there is no client navigation to stream.
export const instant = false;

export function generateStaticParams() {
  return getClusters().map((c) => ({ klaster: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/program-kerja/[klaster]">): Promise<Metadata> {
  const cluster = getCluster((await params).klaster);
  if (!cluster) return {};
  return {
    title: `Program Kerja ${cluster.name} — Nirmala Narmada`,
    description: `Rencana program kerja klaster ${cluster.fullName}: ${cluster.programs.map((p) => p.name).join(", ")}.`,
  };
}

export default async function ClusterPage({ params }: PageProps<"/program-kerja/[klaster]">) {
  const cluster = getCluster((await params).klaster);
  if (!cluster) notFound();
  const allPlanned = cluster.programs.every((p) => p.status === "Rencana");

  return (
    <>
      <SkipLink />
      <Navbar />
      <ProgramHero back={{ href: "/#program", label: "Semua klaster" }} title={cluster.name} titleClass="text-[62px] md:text-[84px] lg:text-[140px]">
        <p className="max-w-[24em] text-[19px] leading-[1.45] text-pretty lg:text-[28px]">
          {cluster.programs.length} program kerja dari klaster {cluster.fullName}.
          {allPlanned && " Semuanya masih rencana dan bisa berubah."}
        </p>
      </ProgramHero>

      <main id="konten" data-scrollbar="light" className="relative z-10 -mt-10 rounded-[24px] bg-paper py-16 text-royal-green md:rounded-[40px] lg:py-24">
        <ul className="ds-zoom mx-auto max-w-[1512px] px-6 md:px-12 lg:w-[1512px] lg:max-w-none lg:px-[124px]">
          {cluster.programs.map((p) => (
            <li
              key={p.slug}
              data-reveal="fade"
              className="group relative grid gap-x-12 gap-y-4 border-b border-teracota/35 py-8 first:pt-0 last:border-0 lg:grid-cols-[360px_1fr_232px_32px] lg:py-12"
            >
              <h2 className="font-display text-[40px] leading-[1] text-teracota-deep lg:text-[60px]">
                <a href={programPath(cluster, p)} className="after:absolute after:inset-0">
                  {p.name}
                </a>
              </h2>
              <div>
                <p className="text-[19px] leading-[1.3] font-semibold text-balance lg:text-[28px]">{p.fullName}</p>
                <ul className="mt-3 grid gap-1 text-[16px] leading-[1.45] lg:text-[22px]">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <SdgIcons sdgs={p.sdgs} className="size-11 lg:size-[52px]" />
              <Arrow className="size-7 text-teracota-deep transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:-translate-y-1.5 motion-reduce:transition-none max-lg:hidden" />
            </li>
          ))}
        </ul>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
