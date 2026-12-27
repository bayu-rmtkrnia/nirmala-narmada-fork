import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { ClusterShell } from "@/components/program/ClusterShell";
import { ProgramRows } from "@/components/program/ProgramRows";
import { SdgIcons } from "@/components/program/SdgIcons";
import { SupportProgram } from "@/components/program/SupportProgram";
import { SongketBand } from "@/components/ui/SongketBand";
import { JsonLd } from "@/components/site/JsonLd";
import { clusterPath, following, getCluster, getClusters, programPath, type Block, type Photo } from "@/lib/programs";
import { breadcrumbJsonLd, clusterImage, pageMetadata } from "@/lib/seo";

type Props = PageProps<"/program-kerja/[klaster]/[slug]">;

// Prerendered in full and reached by plain links, so there is no client navigation to stream.
export const instant = false;

export function generateStaticParams() {
  return getClusters().flatMap((c) => c.programs.map((p) => ({ klaster: c.slug, slug: p.slug })));
}

async function find(params: Props["params"]) {
  const { klaster, slug } = await params;
  const cluster = getCluster(klaster);
  const program = cluster?.programs.find((p) => p.slug === slug);
  return cluster && program ? { cluster, program } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  const { cluster, program } = found;
  return pageMetadata({
    title: `${program.name}, Program Kerja ${cluster.name} — Nirmala Narmada`,
    description: program.description,
    path: programPath(cluster, program),
    image: clusterImage(cluster),
  });
}

const stage = "ds-zoom program-gutter";

function Title({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-[30px] leading-[1.15] text-(--cluster) md:max-lg:text-[26px] lg:text-[38px]">{children}</h2>;
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-1 pl-[1.4em] text-[17px] leading-[1.45] text-[#3d3d3d] marker:text-(--cluster) lg:mt-4 lg:text-[24px] lg:leading-[1.35]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProgramBlock({ block }: { block: Block }) {
  return (
    <section data-reveal="fade" className="max-w-[1000px]">
      <Title>{block.title}</Title>
      {block.type === "list" ? (
        <List items={block.items} />
      ) : (
        <dl className="mt-4 grid gap-x-14 gap-y-6 text-[17px] leading-[1.45] text-[#3d3d3d] sm:grid-cols-2 lg:mt-5 lg:gap-y-8 lg:text-[24px] lg:leading-[1.35]">
          {block.items.map((item) => (
            <div key={item.name}>
              <dt className="font-semibold">{item.name}</dt>
              <dd className="mt-1 text-pretty">{item.text}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

// A strip that scrolls sideways and fades at both edges.
function Gallery({ photos }: { photos: Photo[] }) {
  return (
    <section aria-label="Galeri Kegiatan" data-reveal="fade">
      <Title>Galeri Kegiatan</Title>
      <ul tabIndex={0} aria-label="Foto kegiatan, geser ke samping" className="mt-5 flex snap-x gap-[18px] overflow-x-auto mask-x-from-95% mask-x-to-100% pb-3 [scrollbar-width:thin] lg:mt-[38px]">
        {photos.map((photo, i) => (
          <li key={`${photo.src}-${i}`} className="relative h-[190px] w-[340px] max-w-[80vw] shrink-0 snap-start overflow-hidden rounded-[16px] lg:h-[280px] lg:w-[501px]">
            <Image src={photo.src} alt={photo.alt} fill sizes="501px" className="object-cover" />
          </li>
        ))}
      </ul>
    </section>
  );
}

// Figma: "Page Proker Detail" (1595:8619).
export default async function ProgramPage({ params }: Props) {
  const found = await find(params);
  if (!found) notFound();
  const { cluster, program } = found;
  const photo = program.photo ?? cluster.photo;
  const hasFacts = Boolean(program.audience ?? program.villages);
  const status = (
    <div>
      <Title>Status Proker</Title>
      <p className="mt-3 text-[17px] text-[#3d3d3d] lg:mt-4 lg:text-[24px]">{program.status}</p>
    </div>
  );

  return (
    <ClusterShell cluster={cluster}>
      <JsonLd data={breadcrumbJsonLd(cluster, { name: program.name, path: programPath(cluster, program) })} />
      <SongketBand />

      <header className={`relative pt-[116px] text-center text-(--cluster) lg:pt-[184px] ${stage}`}>
        <a href={clusterPath(cluster)} data-reveal="fade" className="inline-block text-[22px] leading-[normal] text-(--cluster-deep) underline-offset-[6px] hover:underline lg:text-[48px] lg:text-(--cluster)">
          Program Kerja {cluster.name}
        </a>
        <h1 data-reveal="rise" style={{ "--reveal-delay": "100ms" } as CSSProperties} className="mt-2 font-display text-[min(46px,10.4vw)] leading-[1.05] text-balance md:text-[72px] lg:mt-1 lg:text-[104px] lg:leading-[1.05]">
          {program.name}
        </h1>
        {program.fullName && (
          <p data-reveal="fade" style={{ "--reveal-delay": "200ms" } as CSSProperties} className="mx-auto mt-3 max-w-[26em] text-[19px] leading-[1.3] font-bold text-balance lg:text-[38px]">
            {program.fullName}
          </p>
        )}
      </header>

      <main id="konten">
        <div className={`grid grid-cols-[minmax(0,1fr)] gap-12 pt-10 pb-16 lg:gap-[72px] lg:pt-[60px] lg:pb-[90px] ${stage}`}>
          <div className="grid gap-8 md:grid-cols-[533fr_641fr] md:gap-[55px]">
            <figure className="self-start">
              <div data-reveal="frame" className="relative aspect-[533/298] overflow-hidden rounded-[16px]">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 45vw, 100vw" loading="eager" className="object-cover" style={{ objectPosition: program.photo ? "50% 50%" : cluster.photo.position }} />
              </div>
              {photo.stock && <figcaption className="mt-2 text-[14px] text-[#5c5c5c] lg:text-[19px]">Foto ilustrasi</figcaption>}
            </figure>
            <div data-reveal="fade" className="grid content-start gap-7 lg:gap-8">
              {program.summary && <p className="text-[18px] leading-[1.5] text-pretty text-[#3d3d3d] lg:text-[24px] lg:leading-[1.35]">{program.summary}</p>}
              <div>
                <Title>SDGs</Title>
                <div className="mt-4">
                  <SdgIcons sdgs={program.sdgs} className="size-16 lg:size-[92px]" />
                </div>
              </div>
              {!hasFacts && status}
            </div>
          </div>

          {hasFacts && (
            <div data-reveal="fade" className="grid gap-8 md:grid-cols-[1fr_1fr_auto] lg:grid-cols-[451fr_391fr_324fr]">
              {program.audience && (
                <div>
                  <Title>Sasaran</Title>
                  <List items={program.audience} />
                </div>
              )}
              {program.villages && (
                <div>
                  <Title>Desa Terkait</Title>
                  <List items={program.villages} />
                </div>
              )}
              {status}
            </div>
          )}

          {program.blocks.map((block) => (
            <ProgramBlock key={block.title} block={block} />
          ))}
          {program.gallery && <Gallery photos={program.gallery} />}
          <SupportProgram program={program} />
        </div>

        <section aria-labelledby="proker-lain" className={`pb-24 lg:pb-[130px] ${stage}`}>
          <h2 id="proker-lain" data-reveal="fade" className="text-[22px] leading-[normal] text-(--cluster-deep) lg:text-[32px] lg:text-(--cluster)">
            Program Kerja {cluster.name} lainnya
          </h2>
          <ProgramRows cluster={cluster} programs={following(cluster.programs, program, 3)} heading="h3" />
        </section>
      </main>
    </ClusterShell>
  );
}
