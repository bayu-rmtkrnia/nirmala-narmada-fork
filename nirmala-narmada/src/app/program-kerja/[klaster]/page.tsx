import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ClusterShell } from "@/components/program/ClusterShell";
import { OtherClusters } from "@/components/program/OtherClusters";
import { ProgramRows } from "@/components/program/ProgramRows";
import { JsonLd } from "@/components/site/JsonLd";
import { clusterPath, getCluster, getClusters } from "@/lib/programs";
import { breadcrumbJsonLd, clusterImage, pageMetadata } from "@/lib/seo";

// Prerendered in full and reached by plain links, so there is no client navigation to stream.
export const instant = false;

export function generateStaticParams() {
  return getClusters().map((c) => ({ klaster: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/program-kerja/[klaster]">): Promise<Metadata> {
  const cluster = getCluster((await params).klaster);
  if (!cluster) return {};
  const names = cluster.programs.map((p) => p.name);
  return pageMetadata({
    title: `Program Kerja ${cluster.name} — Nirmala Narmada`,
    description: `${names.length} rencana program kerja klaster ${cluster.name} KKN-PPM UGM di Narmada, Lombok Barat: ${names.slice(0, 4).join(", ")}, dan lainnya.`,
    path: clusterPath(cluster),
    image: clusterImage(cluster),
  });
}

// Figma: "Page Proker" (1594:8065 Soshum, 1594:8130 Saintek, 1595:8294 Agro, 1595:8456 Medika).
export default async function ClusterPage({ params }: PageProps<"/program-kerja/[klaster]">) {
  const cluster = getCluster((await params).klaster);
  if (!cluster) notFound();
  const allPlanned = cluster.programs.every((p) => p.status === "Rencana");

  return (
    <ClusterShell cluster={cluster}>
      <JsonLd data={breadcrumbJsonLd(cluster)} />
      <header className="relative h-[340px] overflow-hidden rounded-b-[32px] bg-(--cluster-deep) text-paper lg:h-[calc(452px*var(--ds-lg))] lg:rounded-b-[64px]">
        <Image src={cluster.photo.src} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover" style={{ objectPosition: cluster.photo.position }} />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r to-(--cluster) opacity-60 mix-blend-multiply" style={{ "--tw-gradient-from": cluster.tint } as CSSProperties} />
        {/* Keeps the title legible over the pale parts of the photos. */}
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent to-80%" />
        <h1 className="ds-zoom program-gutter absolute inset-x-0 bottom-0 pb-5 lg:pb-[22px]">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#program" data-reveal="fade" className="block w-fit text-[24px] leading-[normal] underline-offset-[6px] hover:underline lg:text-[48px]">
            Program Kerja
          </a>{" "}
          <span data-reveal="rise" style={{ "--reveal-delay": "100ms" } as CSSProperties} className="block font-display text-[min(72px,16vw)] leading-[1.1] lg:mt-[-10px] lg:text-[136px] lg:leading-[1.15]">
            {cluster.name}
          </span>
        </h1>
      </header>

      <main id="konten">
        <div className="ds-zoom program-gutter pt-6 lg:pt-[28px]">
          <ProgramRows cluster={cluster} programs={cluster.programs} />
          {allPlanned && <p className="mt-6 text-[16px] text-[#3d3d3d] lg:text-[21px]">Semua program di halaman ini masih berupa rencana dan bisa berubah.</p>}
        </div>
        <OtherClusters cluster={cluster} />
      </main>
    </ClusterShell>
  );
}
