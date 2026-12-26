import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

// Opening of the program pages: the homepage's Soshum card (teracota into honey, the books and the
// quill) opened up to the full width of the screen. Small text stays on the text-safe teracota end.
// It runs 40px beneath the rounded section that follows.
export function ProgramHero({ back, title, titleClass, children }: {
  back: { href: string; label: string };
  title: string;
  titleClass: string;
  children: ReactNode;
}) {
  return (
    <header
      data-scrollbar="dark"
      data-scrollbar-track="#a3551f"
      className="relative overflow-hidden bg-linear-to-b from-teracota-deep from-55% to-[#ffdf95] pb-10 text-ivory lg:bg-linear-to-r lg:from-50%"
    >
      <div className="ds-zoom relative mx-auto flex max-w-[1512px] flex-col justify-center px-6 pt-32 pb-[300px] md:px-12 lg:h-[760px] lg:w-[1512px] lg:max-w-none lg:px-[124px] lg:pt-[120px] lg:pb-0">
        <div aria-hidden data-reveal="right" className="pointer-events-none absolute right-[-40px] bottom-[-150px] w-[400px] lg:top-[70px] lg:right-[20px] lg:bottom-auto lg:w-[760px]">
          <div data-parallax="64">
            <Image
              src="/proker/books.png"
              alt=""
              width={1061}
              height={1008}
              sizes="(min-width: 1024px) 760px, 400px"
              loading="eager"
              className="h-auto w-full rotate-[-14.7deg]"
            />
          </div>
        </div>
        <div className="relative lg:max-w-[760px]">
          <a href={back.href} data-reveal="fade" className="group inline-flex min-h-11 items-center gap-3 text-[17px] underline-offset-4 hover:underline lg:text-[24px]">
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-[1em] transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none">
              <path d="M20 12H4M11 5l-7 7 7 7" />
            </svg>
            {back.label}
          </a>
          <h1 data-reveal="rise" style={{ "--reveal-delay": "100ms" } as CSSProperties} className={`mt-4 font-display leading-[1] text-balance ${titleClass}`}>
            {title}
          </h1>
          <div data-reveal="fade" style={{ "--reveal-delay": "220ms" } as CSSProperties} className="mt-6">
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}
