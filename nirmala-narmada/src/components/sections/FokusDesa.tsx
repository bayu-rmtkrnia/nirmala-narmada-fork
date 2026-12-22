import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { SiteMap } from "@/components/map/Map";
import { places } from "@/lib/site";

// Figma: "Proker Section" (1050:2609), the "Fokus Desa" frame.
// Each village card is a fixed 1512px-design composition (artwork overlapping the card edges),
// scaled down as a whole on tablets; phones get a stacked version of the same content.

const shadow = "text-shadow-[0px_5.515px_5.515px_#000000a3]";

function Ornament({ src, w, h, className }: { src: string; w: number; h: number; className: string }) {
  return (
    <div className="flex items-center justify-center" style={{ width: h, height: w }}>
      <Image src={src} alt="" width={w} height={h} className={`max-w-none ${className}`} />
    </div>
  );
}

function Ribbon({ src, w, h, box }: { src: string; w: number; h: number; box: { w: number; h: number } }) {
  return (
    <div className="flex items-center justify-center" style={{ width: box.w, height: box.h }}>
      <Image src={src} alt="" width={w} height={h} className="max-w-none rotate-90" />
    </div>
  );
}

function Header({ title, subtitle, titleAt, subtitleAt, dividerAt }: {
  title: string;
  subtitle: string;
  titleAt: [number, number, number];
  subtitleAt: [number, number, number];
  dividerAt: [number, number, number];
}) {
  return (
    <>
      <h3
        className="text-gradient-plaque text-stroke [--stroke-w:2px] [--stroke-c:#fff] absolute font-display text-[30.4px] leading-none whitespace-nowrap drop-shadow-[0_5.5px_2.75px_#000000b3]"
        style={{ left: titleAt[0], top: titleAt[1], width: titleAt[2] }}
      >
        {title}
      </h3>
      <span
        aria-hidden
        className="absolute w-[5.17px] bg-[#f8e9aa]"
        style={{ left: dividerAt[0], top: dividerAt[1], height: dividerAt[2] }}
      />
      <p
        className="absolute text-[18px] leading-[0.9] font-medium text-white"
        style={{ left: subtitleAt[0], top: subtitleAt[1], width: subtitleAt[2] }}
      >
        {subtitle}
      </p>
    </>
  );
}

function At({ x, y, children, className = "" }: { x: number; y: number; children: ReactNode; className?: string }) {
  return (
    <div className={`absolute ${className}`} style={{ left: x, top: y }}>
      {children}
    </div>
  );
}

// Figma: "Informasi Desa Keru" (1437:8179). Origin = top-left of the left ornaments.
function KeruCard() {
  return (
    <article aria-labelledby="desa-keru" className="relative h-[378px] w-[992px]">
      <div className="absolute top-[49.16px] left-[98.3px] h-[328.84px] w-[893.21px] rounded-[6.89px] border-[4.167px] border-bright-yellow bg-royal-green" />
      <div className="absolute top-[49.16px] left-[626.1px] isolate h-[328.84px] w-[365.4px] overflow-hidden rounded-tl-[41.36px] rounded-tr-[6.89px] rounded-br-[6.89px] rounded-bl-[39.98px] border-[2.757px] border-bright-yellow bg-umber">
        <SiteMap label="Peta Desa Keru, Narmada" center={places.keru.position} zoom={14} markers={[{ position: places.keru.position, label: "Keru" }]} />
      </div>

      {/* Artwork, clipped to the card's bottom edge as in Figma's mask. */}
      <div aria-hidden className="pointer-events-none absolute top-[41.58px] left-[55.66px] h-[336.42px] w-[929.76px] overflow-hidden">
        <Image src="/fokus/padi.png" alt="" width={263.266} height={263.266} sizes="264px" className="absolute top-[77.7px] left-[14.17px] max-w-none object-cover" />
        <Image src="/fokus/ayam.png" alt="" width={205.973} height={308.922} sizes="206px" className="absolute top-[41.57px] left-[115.29px] h-[308.922px] w-[205.973px] max-w-none object-cover" />
        <Image src="/fokus/kelapa.png" alt="" width={170.024} height={170.024} sizes="170px" className="absolute top-[192.95px] left-[-1.19px] max-w-none object-cover" />
      </div>

      <At x={357.62} y={97.57}>
        <Image src="/fokus/icon-people-keru.svg" alt="" width={60.4477} height={67.5054} className="max-w-none" />
      </At>
      <div className={`text-white ${shadow}`}>
        <At x={427.9} y={116.5} className="text-[18px] leading-none whitespace-nowrap">
          <b>5.694</b> jiwa <b className="ml-4">1.809</b> KK
        </At>
        <At x={364.61} y={170.18} className="text-[27.573px] leading-none font-bold">106,42 ha</At>
        <At x={534.73} y={178.25} className="text-[21.357px] leading-none">Sawah</At>
        <At x={369.4} y={230.69} className="text-[27.573px] leading-none font-bold">97,59 ha</At>
        <At x={534.73} y={234.73} className="text-[21.357px] leading-none">Kelapa</At>
        <At x={364.66} y={291.2} className="text-[27.573px] leading-none font-bold">680</At>
        <At x={442.41} y={289.5} className="w-[184px] text-[17px] leading-none">
          Keluarga memelihara ternak kecil
        </At>
      </div>

      <At x={72.56} y={6.55}>
        <Ribbon src="/fokus/ribbon-keru.svg" w={62.2852} h={695.719} box={{ w: 685.03, h: 55.59 }} />
      </At>
      <At x={0} y={0}>
        <Ornament src="/fokus/ornament-keru-a.svg" w={34.6694} h={72.1773} className="-scale-y-100 rotate-90" />
        <Ornament src="/fokus/ornament-keru-b.svg" w={34.6694} h={72.1773} className="-rotate-90" />
      </At>
      <At x={756.23} y={0}>
        <Ornament src="/fokus/ornament-keru-a.svg" w={34.6694} h={72.1773} className="rotate-90" />
        <Ornament src="/fokus/ornament-keru-b.svg" w={34.6694} h={72.1773} className="-rotate-90 -scale-y-100" />
      </At>
      <div id="desa-keru">
        <Header
          title="Desa Keru"
          subtitle="Basis produksi padi, kelapa, dan ternak kecil"
          titleAt={[159.85, 16.59, 247.2]}
          subtitleAt={[424.11, 16.59, 263.66]}
          dividerAt={[404.47, 5.57, 57.29]}
        />
      </div>
    </article>
  );
}

// Figma: "Informasi Desa Mekarsari" (1437:8217). Origin = top-left of the left ornaments' bounds.
function MekarsariCard() {
  return (
    <article aria-labelledby="desa-mekarsari" className="relative h-[412px] w-[995px]">
      <div className="absolute top-[43.77px] left-[13.13px] h-[328.04px] w-[888.48px] rounded-[8.19px] border-[4.181px] border-bright-yellow bg-royal-green" />
      <div className="absolute top-[41.83px] left-[13.13px] isolate h-[328.04px] w-[344.5px] overflow-hidden rounded-tl-[8.19px] rounded-tr-[49.16px] rounded-br-[47.53px] rounded-bl-[8.19px] border-[3.278px] border-bright-yellow bg-umber">
        <SiteMap label="Peta Desa Mekarsari, Narmada" center={places.mekarsari.position} zoom={15} markers={[{ position: places.mekarsari.position, label: "Mekarsari" }]} />
      </div>

      <div className="text-white text-shadow-[0px_6.555px_6.555px_#000000a3]">
        <At x={399.72} y={82.17}>
          <Image src="/fokus/icon-people-mekarsari.svg" alt="" width={62.2674} height={64.3171} className="max-w-none" />
        </At>
        <At x={470.18} y={100.46} className="text-[19.665px] leading-none whitespace-nowrap">
          <b>2.252</b> jiwa
        </At>
        <At x={402.98} y={140.69}>
          <Image src="/fokus/icon-map.svg" alt="" width={52.4408} height={58.5221} className="max-w-none" />
        </At>
        <At x={469.57} y={145.09} className="w-[143.78px] text-[19.665px] leading-none">
          Luas wilayah <b>97,53 ha</b>
        </At>
        <At x={400.48} y={219.02} className="text-[45.886px] leading-none font-bold">50</At>
        <At x={466.16} y={224.47} className="w-[178.44px] text-[19.665px] leading-none">
          jenis usaha pangan rumah tangga
        </At>
        <At x={397.47} y={270.94} className="w-[216.94px] text-[19.665px] leading-none">
          dengan nilai produksi sekitar
        </At>
        <At x={465.59} y={293.2} className="text-[34.414px] leading-none font-bold whitespace-nowrap text-shadow-[0px_6.883px_6.883px_#000000a3]">
          Rp10,87 M
        </At>
      </div>
      <Image
        src="/fokus/cassava.png"
        alt=""
        width={362.59}
        height={241.727}
        sizes="363px"
        className="pointer-events-none absolute top-[169.95px] left-[632.36px] max-w-none object-cover"
      />

      <At x={236.39} y={7.33}>
        <Ribbon src="/fokus/ribbon-mekarsari.svg" w={68.9775} h={697.545} box={{ w: 687.48, h: 62.26 }} />
      </At>
      <At x={163.57} y={0}>
        <Ornament src="/fokus/ornament-mekarsari-a.svg" w={38.8282} h={72.4356} className="-scale-y-100 rotate-90" />
        <Ornament src="/fokus/ornament-mekarsari-b.svg" w={38.8282} h={72.4356} className="-rotate-90" />
      </At>
      <At x={922.51} y={0}>
        <Ornament src="/fokus/ornament-mekarsari-a.svg" w={38.8282} h={72.4356} className="rotate-90" />
        <Ornament src="/fokus/ornament-mekarsari-b.svg" w={38.8282} h={72.4356} className="-rotate-90 -scale-y-100" />
      </At>
      <div id="desa-mekarsari">
        <Header
          title="Desa Mekarsari"
          subtitle="Sentra industri pangan rumah tangga"
          titleAt={[276.48, 18.59, 295.6]}
          subtitleAt={[604.93, 18.59, 238.86]}
          dividerAt={[584.97, 6.24, 64.17]}
        />
      </div>
    </article>
  );
}

// Phones: same content, stacked.
const mobileVillages = [
  {
    id: "keru",
    title: "Desa Keru",
    subtitle: "Basis produksi padi, kelapa, dan ternak kecil",
    place: places.keru,
    zoom: 14,
    stats: [
      ["5.694 jiwa · 1.809 KK", "Penduduk"],
      ["106,42 ha", "Sawah"],
      ["97,59 ha", "Kelapa"],
      ["680", "Keluarga memelihara ternak kecil"],
    ],
  },
  {
    id: "mekarsari",
    title: "Desa Mekarsari",
    subtitle: "Sentra industri pangan rumah tangga",
    place: places.mekarsari,
    zoom: 15,
    stats: [
      ["2.252 jiwa", "Penduduk"],
      ["97,53 ha", "Luas wilayah"],
      ["50", "Jenis usaha pangan rumah tangga"],
      ["Rp10,87 M", "Nilai produksi sekitar"],
    ],
  },
];

function MobileVillage({ v }: { v: (typeof mobileVillages)[number] }) {
  return (
    <article data-reveal="card" className="overflow-hidden rounded-lg border-4 border-bright-yellow bg-royal-green text-white">
      <div className="border-b-2 border-bright-yellow bg-umber px-4 py-3">
        <h3 className="text-gradient-plaque text-stroke [--stroke-w:2px] [--stroke-c:#fff] font-display text-[28px] leading-tight">{v.title}</h3>
        <p className="text-sm font-medium">{v.subtitle}</p>
      </div>
      <div className="isolate aspect-[4/3] w-full border-b-2 border-bright-yellow bg-umber">
        <SiteMap label={`Peta ${v.title}, Narmada`} center={v.place.position} zoom={v.zoom} markers={[{ position: v.place.position, label: v.title.replace("Desa ", "") }]} />
      </div>
      <dl className="grid grid-cols-2 gap-4 p-4">
        {v.stats.map(([value, label]) => (
          <div key={label}>
            <dt className="text-sm opacity-85">{label}</dt>
            <dd className="text-xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function FokusDesa() {
  return (
    <section id="lokasi" data-scrollbar="dark" data-scrollbar-track="#d69a4f" aria-labelledby="lokasi-judul" className="relative flex min-h-svh bg-linear-to-b from-teracota to-cream max-md:flex-col">
      <h2 id="lokasi-judul" className="sr-only md:hidden">
        Fokus Desa
      </h2>
      <p aria-hidden data-reveal="rise" className="text-gradient-silver text-stroke [--stroke-w:2px] [--stroke-c:var(--color-ivory)] px-6 pt-16 font-display text-[64px] leading-none md:hidden">
        Fokus Desa
      </p>

      {/* Tablet and up: the Figma composition. */}
      <div className="flex min-w-0 flex-1 items-center justify-center overflow-hidden max-md:hidden">
        <div className="ds-zoom-md relative h-[930px] w-[1233px] shrink-0">
          <div data-reveal="left" className="absolute top-[84px] left-[42px]">
            <KeruCard />
          </div>
          <div data-reveal="right" style={{ "--reveal-delay": "180ms" } as CSSProperties} className="absolute top-[506px] left-[225px]">
            <MekarsariCard />
          </div>
        </div>
      </div>
      <div className="ds-zoom-md flex w-[279px] shrink-0 items-center justify-center max-md:hidden">
        <h2
          data-reveal="rise"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
          className="text-gradient-silver text-stroke [--stroke-w:2px] [--stroke-c:var(--color-ivory)] font-display text-[100px] leading-[0.8316] [writing-mode:vertical-rl] drop-shadow-[0_4px_3.8px_#0000008a]"
        >
          Fokus Desa
        </h2>
      </div>

      {/* Phones. */}
      <div data-reveal-stagger="120" className="grid gap-8 px-6 pt-8 pb-16 md:hidden">
        {mobileVillages.map((v) => (
          <MobileVillage key={v.id} v={v} />
        ))}
      </div>
    </section>
  );
}
