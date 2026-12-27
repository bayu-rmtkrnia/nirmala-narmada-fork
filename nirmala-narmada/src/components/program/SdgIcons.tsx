import Image from "next/image";
import { sdgNames, type SdgNumber } from "@/lib/programs";

// Official SDG tiles, copied from the previous site's assets.
export function SdgIcons({ sdgs, className }: { sdgs: SdgNumber[]; className: string }) {
  return (
    <ul aria-label="Tujuan Pembangunan Berkelanjutan (SDGs)" className="flex flex-wrap content-start gap-2">
      {sdgs.map((n) => (
        <li key={n}>
          <Image src={`/sdg/${n}.webp`} alt={`SDG ${n}: ${sdgNames[n]}`} title={sdgNames[n]} width={200} height={200} className={`rounded-[6px] ${className}`} />
        </li>
      ))}
    </ul>
  );
}
