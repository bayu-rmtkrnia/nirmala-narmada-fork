import type { Program } from "@/lib/programs";
import { partnershipPage, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";

// Not in Figma: the next step for a visitor who wants to back the program. "Detail Dukungan" leads
// to the partnership page, which is not built yet (see partnershipPage).
export function SupportProgram({ program }: { program: Program }) {
  const message = `Halo Nirmala Narmada, saya ingin tahu lebih lanjut tentang program ${program.name}.`;
  return (
    <section aria-labelledby="dukung" data-reveal="fade" className="grid gap-7 rounded-[24px] bg-(--cluster-deep) px-6 py-9 text-ivory md:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:rounded-[32px] lg:px-14 lg:py-12">
      <div>
        <h2 id="dukung" className="font-display text-[34px] leading-[1.15] text-balance lg:text-[56px]">
          Dukung {program.name}
        </h2>
        <p className="mt-3 max-w-[36em] text-[17px] leading-[1.45] text-pretty lg:text-[24px] lg:leading-[1.35]">
          Dana, tenaga, atau ilmu, setiap dukungan membantu rencana ini terwujud bersama warga Narmada.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 lg:gap-5">
        <Button variant="secondary" href={`${site.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="max-md:min-w-32!">
          Hubungi
        </Button>
        <Button variant="outline" href={partnershipPage} className="px-4!">
          Detail Dukungan
        </Button>
      </div>
    </section>
  );
}
