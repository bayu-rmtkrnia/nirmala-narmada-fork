import Image from "next/image";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Design System — Nirmala Narmada", robots: { index: false } };

const colors = [
  { name: "teracota", className: "bg-teracota", hex: "#B86226" },
  { name: "royal-green", className: "bg-royal-green", hex: "#143311" },
  { name: "cream", className: "bg-cream", hex: "#F3D278" },
  { name: "bright-yellow", className: "bg-bright-yellow", hex: "#FFEFAE" },
  { name: "earth", className: "bg-earth", hex: "#5E5229" },
  { name: "moss", className: "bg-moss", hex: "#5E6B18" },
  { name: "honey", className: "bg-honey", hex: "#FFDB8E" },
  { name: "bronze", className: "bg-bronze", hex: "#917231" },
  { name: "ivory", className: "bg-ivory", hex: "#F0ECE4" },
];

const typeScale = [
  { name: "h1 · 112px", className: "font-display text-h1", sample: "Header 1" },
  { name: "h2 · 80px", className: "font-display text-h2", sample: "Header 2" },
  { name: "subheader · 48px", className: "font-display text-subheader", sample: "subheader" },
  { name: "body · 32px", className: "font-sans text-body", sample: "body" },
];

export default function DesignSystemPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-6 py-16 text-royal-green">
      <header className="flex items-center gap-6">
        <Image src="/brand/logo-emblem.svg" alt="Logo Nirmala Narmada" width={130} height={133} />
        <div>
          <h1 className="font-display text-subheader">Nirmala Narmada</h1>
          <p className="text-lg">Design system web.</p>
        </div>
      </header>

      <section className="space-y-6">
        <h2 className="font-display text-4xl">Color</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {colors.map((c) => (
            <li key={c.name} className="overflow-hidden rounded-lg border border-black/10">
              <div className={`h-20 ${c.className}`} />
              <div className="p-3 text-sm">
                <p className="font-semibold">{c.name}</p>
                <p className="opacity-70">{c.hex}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-6 rounded-lg bg-royal-green p-8 text-ivory">
        <h2 className="font-display text-4xl">Typography</h2>
        {typeScale.map((t) => (
          <div key={t.name} className="flex flex-col gap-1 border-b border-ivory/15 pb-4 last:border-0">
            <span className="text-sm opacity-60">{t.name}</span>
            <span className={t.className}>{t.sample}</span>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-4xl">Button</h2>
        <div className="flex flex-wrap gap-6">
          <Button href="#">Tentang Kami</Button>
          <Button variant="secondary" href="#">
            Tentang Kami
          </Button>
        </div>
        <p className="text-sm opacity-70">Hover untuk melihat state hover.</p>
      </section>
    </main>
  );
}
