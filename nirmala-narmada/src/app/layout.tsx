import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { RevealObserver } from "@/components/site/RevealObserver";
import { ScrollbarTone } from "@/components/site/ScrollbarTone";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const against = localFont({
  src: "./fonts/against-regular.otf",
  variable: "--font-against",
  weight: "400",
  display: "swap",
});

// Before first paint: sets --ds and --dsw (and on resize; see globals.css) and arms entrance
// motion. If the app never hydrates (script blocked, very slow device), the entrance is
// disarmed after 6s so no content stays hidden.
const designScaleScript = `(function(){var r=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches){r.classList.add("reveal");setTimeout(function(){if(!r.hasAttribute("data-reveal-ready"))r.classList.remove("reveal")},6000)}function f(){var d=Math.min(innerWidth/1512,Math.max(innerHeight/982,0.7));r.style.setProperty("--ds",String(Math.min(d,1.25)));r.style.setProperty("--dsw",String(Math.min(innerWidth/1512,1.25)))}f();addEventListener("resize",f)})();`;

export const metadata: Metadata = {
  title: "Nirmala Narmada — KKN-PPM UGM Periode II 2027",
  description: "KKN-PPM UGM Periode II 2027, Kecamatan Narmada, Kab. Lombok Barat, NTB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${against.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: designScaleScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
        <ScrollbarTone />
        <RevealObserver />
      </body>
    </html>
  );
}
