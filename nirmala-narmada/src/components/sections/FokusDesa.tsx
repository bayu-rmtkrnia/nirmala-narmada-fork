import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { SiteMap } from "@/components/map/Map";
import { places } from "@/lib/site";

// Figma: "Proker Section" (1050:2609), the "Fokus Desa" frame.
// 1280px and up: the Figma composition on a 1512px stage, scaled as a whole.
// Below that: the same content stacked.

const shadow = "text-shadow-[0px_4.625px_4.625px_#000000a3]";
const shadowM = "text-shadow-[0px_5.498px_5.498px_#000000a3]";

function At({ x, y, w, children, className = "" }: { x: number; y: number; w?: number; children: ReactNode; className?: string }) {
  return (
    <div className={`absolute ${className}`} style={{ left: x, top: y, width: w }}>
      {children}
    </div>
  );
}

// The plaque ribbon is drawn vertical in Figma and turned a quarter.
function Ribbon({ src, w, h, x, y }: { src: string; w: number; h: number; x: number; y: number }) {
  return (
    <div aria-hidden className="absolute flex items-center justify-center" style={{ left: x, top: y, width: h, height: w }}>
      <Image src={src} alt="" width={w} height={h} className="max-w-none rotate-90" />
    </div>
  );
}

function Plaque({ id, title, subtitle, titleAt, subtitleAt, dividerAt, subtitleClass }: {
  id: string;
  title: string;
  subtitle: string;
  titleAt: [number, number, number];
  subtitleAt: [number, number, number];
  dividerAt: [number, number, number, number];
  subtitleClass: string;
}) {
  return (
    <>
      <h3
        id={id}
        className="absolute font-display leading-none whitespace-nowrap text-white text-stroke [--stroke-w:1px] [--stroke-c:var(--color-ivory)]"
        style={{ left: titleAt[0], top: titleAt[1], width: titleAt[2], fontSize: 25.5 }}
      >
        {title}
      </h3>
      <span aria-hidden className="absolute bg-[#f8e9aa]" style={{ left: dividerAt[0], top: dividerAt[1], width: dividerAt[2], height: dividerAt[3] }} />
      <p className={`absolute leading-[0.8] font-medium text-white ${subtitleClass}`} style={{ left: subtitleAt[0], top: subtitleAt[1], width: subtitleAt[2] }}>
        {subtitle}
      </p>
    </>
  );
}

// Figma: "Informasi Desa Keru" (1437:8179), in frame coordinates.
function KeruCard() {
  return (
    <article aria-labelledby="desa-keru">
      <div className="absolute top-[200.46px] left-[107.78px] h-[275.81px] w-[814.04px] rounded-[5.782px] border-[3.495px] border-[#ffeeae] bg-royal-green" />
      <div className="absolute top-[200.46px] left-[588.81px] isolate h-[275.81px] w-[333.01px] overflow-hidden rounded-tl-[34.69px] rounded-tr-[5.782px] rounded-br-[5.782px] rounded-bl-[33.534px] border-[2.313px] border-[#ffeeae] bg-umber">
        <SiteMap label="Peta Desa Keru, Narmada" center={places.keru.position} zoom={14} markers={[{ position: places.keru.position, label: "Keru" }]} />
      </div>

      {/* Figma's mask group: artwork and figures clipped to the card. */}
      <div className="pointer-events-none absolute top-[194.1px] left-[68.92px] h-[282.17px] w-[847.35px] overflow-hidden rounded-[5.8px]">
        <Image src="/fokus/padi.png" alt="" width={199.114} height={199.114} sizes="200px" className="absolute top-[95.46px] left-[13.61px] max-w-none object-cover" />
        <Image src="/fokus/ayam.png" alt="" width={155.782} height={233.645} sizes="156px" className="absolute top-[68.55px] left-[92.41px] h-[233.645px] w-[155.782px] max-w-none object-cover" />
        <Image src="/fokus/kelapa.png" alt="" width={128.593} height={128.593} sizes="129px" className="absolute top-[180.52px] left-0 max-w-none object-cover" />
        <At x={248.75} y={48.9}>
          <Image src="/fokus/icon-people-keru.svg" alt="" width={54.289} height={56.6199} className="max-w-none -translate-x-[3.12px]" />
        </At>
        <div className={`text-white ${shadow}`}>
          <At x={309.28} y={52} className="text-[18px] leading-[1.15] whitespace-nowrap">
            <b>5.694</b> jiwa
            <br />
            <b>1.809</b> KK
          </At>
          <At x={251.6} y={109.8} className="text-[23.127px] leading-none font-bold">106,42 ha</At>
          <At x={406.65} y={113.5} className="text-[19px] leading-none">Sawah</At>
          <At x={255.97} y={160.55} className="text-[23.127px] leading-none font-bold">97,59 ha</At>
          <At x={406.65} y={163} className="text-[19px] leading-none">Kelapa</At>
          <At x={251.65} y={211.31} className="text-[23.127px] leading-none font-bold">680</At>
          <At x={322.51} y={207} w={190} className="text-[18px] leading-[1.1]">
            Keluarga memelihara ternak kecil
          </At>
        </div>
      </div>

      <Ribbon src="/fokus/ribbon-keru.svg" w={52.2414} h={633.757} x={79.6} y={161.53} />
      <Plaque
        id="desa-keru"
        title="Desa Keru"
        subtitle="Basis produksi padi, kelapa, dan ternak kecil"
        titleAt={[163.87, 173.15, 225.29]}
        subtitleAt={[404.71, 171, 280]}
        dividerAt={[386.81, 163.9, 4.707, 48.054]}
        subtitleClass="text-[18px]"
      />
    </article>
  );
}

// Figma: "Informasi Desa Mekarsari" (1437:8217), in frame coordinates.
function MekarsariCard() {
  return (
    <article aria-labelledby="desa-mekarsari">
      <div className="absolute top-[585.36px] left-[317.67px] h-[275.14px] w-[946.69px] rounded-[6.873px] border-[3.507px] border-[#ffeeae] bg-royal-green" />
      <div className="absolute top-[583.73px] left-[317.67px] isolate h-[275.14px] w-[367.07px] overflow-hidden rounded-tl-[6.873px] rounded-tr-[41.235px] rounded-br-[39.861px] rounded-bl-[6.873px] border-[2.749px] border-[#ffeeae] bg-umber">
        <SiteMap label="Peta Desa Mekarsari, Narmada" center={places.mekarsari.position} zoom={15} markers={[{ position: places.mekarsari.position, label: "Mekarsari" }]} />
      </div>

      <div className="pointer-events-none absolute top-[579.59px] left-[303.68px] h-[271.19px] w-[954.22px] overflow-hidden rounded-[6.93px]">
        <At x={431.13} y={37.98}>
          <Image src="/fokus/icon-people-mekarsari.svg" alt="" width={63.3737} height={53.9457} className="max-w-none -translate-x-[3.75px]" />
        </At>
        <At x={429.39} y={87.07}>
          <Image src="/fokus/icon-map.svg" alt="" width={55.8764} height={49.0851} className="max-w-none" />
        </At>
        <div className={`text-white ${shadowM}`}>
          <At x={500.98} y={52} className="text-[19px] leading-none whitespace-nowrap">
            <b>2.252</b> jiwa
          </At>
          <At x={500.34} y={92} w={200} className="text-[19px] leading-none whitespace-nowrap">
            Luas wilayah <b>97,53 ha</b>
          </At>
          <At x={429.39} y={147.38} className="text-[38.486px] leading-none font-bold">50</At>
          <At x={499.37} y={146} w={200} className="text-[19px] leading-[1.1]">
            jenis usaha pangan rumah tangga
          </At>
          <At x={429.39} y={199} w={280} className="text-[19px] leading-none whitespace-nowrap">
            dengan nilai produksi sekitar
          </At>
          <At x={429.39} y={224} className="text-[28.865px] leading-none font-bold whitespace-nowrap text-shadow-[0px_5.773px_5.773px_#000000a3]">
            Rp10,87 M
          </At>
        </div>
        <Image src="/fokus/cassava.png" alt="" width={278.023} height={185.348} sizes="278px" className="absolute top-[118.38px] left-[715.03px] max-w-none object-cover" />
      </div>

      <Ribbon src="/fokus/ribbon-mekarsari.svg" w={57.8545} h={742.293} x={550.67} y={551.98} />
      <Plaque
        id="desa-mekarsari"
        title="Desa Mekarsari"
        subtitle="Sentra industri pangan rumah tangga"
        titleAt={[638.96, 567.51, 247.58]}
        subtitleAt={[952.23, 564.91, 251.07]}
        dividerAt={[926.97, 553.88, 5.523, 53.819]}
        subtitleClass="text-[20px]"
      />
    </article>
  );
}

// Village figures are still being verified (PRODUCT.md): say so wherever they appear.
const dataNote = "2 Desa di Kecamatan Narmada";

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
    <article data-reveal="card" data-parallax="36" className="overflow-hidden rounded-lg border-4 border-bright-yellow bg-royal-green text-white">
      <div className="border-b-2 border-bright-yellow bg-umber px-4 py-3">
        <h3 className="text-stroke [--stroke-w:1px] [--stroke-c:var(--color-ivory)] font-display text-[28px] leading-tight text-white">{v.title}</h3>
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
    <section id="lokasi" data-scrollbar="dark" data-scrollbar-track="#d69a4f" aria-labelledby="lokasi-judul" className="relative -my-10 flex min-h-[calc(100svh+80px)] scroll-mt-[-40px] flex-col bg-linear-to-b py-10 from-teracota to-cream xl:items-center xl:justify-center xl:overflow-hidden xl:pt-[calc(117px*var(--ds)+48px)] xl:pb-[56px]">
      <h2 id="lokasi-judul" className="sr-only">
        Fokus Desa
      </h2>
      <p
        aria-hidden
        data-reveal="rise"
        className="text-stroke [--stroke-w:2px] [--stroke-c:var(--color-ivory)] px-6 pt-28 font-display text-[64px] leading-[1.08] text-ivory md:text-[88px] xl:hidden"
      >
        Fokus Desa
      </p>
      <p className="mx-6 mt-4 w-fit rounded-full bg-royal-green/85 px-3 py-1 text-[15px] text-ivory xl:hidden">{dataNote}</p>

      {/* 1280px and up: the Figma composition. The 982px frame is trimmed to its content (y 124 to 924). */}
      <div className="ds-zoom-fokus relative h-[800px] w-[1512px] shrink-0 max-xl:hidden">
        <div className="absolute inset-x-0 top-[-124px] h-[982px]">
          <p
            aria-hidden
            data-reveal="rise"
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
            className="text-stroke [--stroke-w:2px] [--stroke-c:var(--color-ivory)] absolute top-[194.1px] right-[127.21px] w-[432.56px] text-right font-display text-[111.307px] leading-[0.95] text-ivory"
          >
            Fokus Desa
          </p>
          <p data-reveal="fade" style={{ "--reveal-delay": "260ms" } as CSSProperties} className="absolute top-[424px] right-[127.21px] rounded-full bg-royal-green/85 px-4 py-1.5 text-[18px] text-ivory">
            {dataNote}
          </p>
          <div data-reveal="left" data-parallax="36" className="pointer-events-none absolute inset-0 [&_.isolate]:pointer-events-auto">
            <KeruCard />
          </div>
          <div data-reveal="right" data-parallax="84" style={{ "--reveal-delay": "180ms" } as CSSProperties} className="pointer-events-none absolute inset-0 [&_.isolate]:pointer-events-auto">
            <MekarsariCard />
          </div>
        </div>
      </div>

      {/* Phones, tablets and small laptops. */}
      <div data-reveal-stagger="120" className="mx-auto grid w-full max-w-[640px] gap-8 px-6 pt-8 pb-16 lg:max-w-[1100px] lg:grid-cols-2 xl:hidden">
        {mobileVillages.map((v) => (
          <MobileVillage key={v.id} v={v} />
        ))}
      </div>
    </section>
  );
}
