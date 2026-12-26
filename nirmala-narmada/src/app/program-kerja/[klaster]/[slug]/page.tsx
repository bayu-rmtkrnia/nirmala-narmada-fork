import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ProgramHero } from "@/components/program/ProgramHero";
import { SdgIcons } from "@/components/program/SdgIcons";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { PageMotion } from "@/components/site/PageMotion";
import { SkipLink } from "@/components/site/SkipLink";
import { Button } from "@/components/ui/Button";
import { clusterPath, getCluster, getClusters, programPath, type Block } from "@/lib/programs";
import { site } from "@/lib/site";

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
  const { program } = found;
  return {
    title: `${program.name} — Nirmala Narmada`,
    description: program.summary ?? `${program.fullName}. ${program.highlights.join(", ")}.`,
  };
}

function ProgramBlock({ block }: { block: Block }) {
  return (
    <section data-reveal="fade">
      <h2 className="font-display text-[34px] leading-[1.1] text-teracota-deep lg:text-[52px]">{block.title}</h2>
      {block.type === "list" ? (
        <ul className="mt-5 grid list-disc gap-3 pl-[1.1em] text-[18px] leading-[1.45] marker:text-teracota lg:mt-7 lg:text-[28px]">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <dl className="mt-5 grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:mt-7 lg:gap-y-10">
          {block.items.map((item) => (
            <div key={item.name}>
              <dt className="text-[19px] leading-[1.3] font-semibold lg:text-[28px]">{item.name}</dt>
              <dd className="mt-2 text-[17px] leading-[1.5] text-pretty lg:text-[24px]">{item.text}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[16px] text-teracota-deep lg:text-[20px]">{label}</dt>
      <dd className="mt-1 text-[18px] leading-[1.4] font-semibold lg:text-[24px]">{children}</dd>
    </div>
  );
}

export default async function ProgramPage({ params }: Props) {
  const found = await find(params);
  if (!found) notFound();
  const { cluster, program } = found;
  const others = cluster.programs.filter((p) => p !== program);

  return (
    <>
      <SkipLink />
      <Navbar />
      <ProgramHero
        back={{ href: clusterPath(cluster), label: `Semua proker ${cluster.name}` }}
        title={program.name}
        titleClass="text-[60px] lg:text-[128px]"
      >
        <p className="max-w-[22em] text-[21px] leading-[1.35] font-semibold text-balance lg:text-[32px]">{program.fullName}</p>
        {program.summary && <p className="mt-4 max-w-[27em] text-[17px] leading-[1.5] text-pretty lg:text-[24px]">{program.summary}</p>}
      </ProgramHero>

      <main id="konten" data-scrollbar="light" className="relative z-10 -mt-10 rounded-[24px] bg-paper py-16 text-royal-green md:rounded-[40px] lg:py-28">
        <div className="ds-zoom mx-auto max-w-[1512px] px-6 md:px-12 lg:w-[1512px] lg:max-w-none lg:px-[124px]">
          <div className="grid gap-14 lg:grid-cols-[1fr_360px] lg:gap-24">
            <div className="grid content-start gap-14 lg:gap-20">
              {program.blocks.map((block) => (
                <ProgramBlock key={block.title} block={block} />
              ))}
            </div>
            <aside aria-label={`Ringkasan ${program.name}`} data-reveal="fade">
              <dl className="grid gap-6 lg:gap-8">
                <Fact label="Status">{program.status === "Rencana" ? "Rencana, bisa berubah" : program.status}</Fact>
                {program.villages && <Fact label="Desa">{program.villages}</Fact>}
                {program.audience && <Fact label="Sasaran">{program.audience}</Fact>}
                <Fact label="Mendukung SDGs">
                  <div className="mt-2">
                    <SdgIcons sdgs={program.sdgs} className="size-16 lg:size-[76px]" />
                  </div>
                </Fact>
              </dl>
              <Button href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-10">
                Dukung proker ini
              </Button>
            </aside>
          </div>

          <nav aria-labelledby="proker-lain" data-reveal="fade" className="mt-20 border-t border-teracota/35 pt-10 lg:mt-32 lg:pt-14">
            <h2 id="proker-lain" className="text-[19px] font-semibold lg:text-[28px]">
              Proker {cluster.name} lainnya
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-1 lg:mt-6 lg:gap-x-14 lg:gap-y-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <a href={programPath(cluster, p)} className="inline-flex min-h-11 items-center font-display text-[30px] text-teracota-deep decoration-2 underline-offset-[6px] hover:underline lg:text-[48px]">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
