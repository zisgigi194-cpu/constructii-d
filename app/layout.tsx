import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileBar } from "@/components/layout/mobile-bar";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { site } from "@/content/site";

/* Archivo: one variable family, width axis 62–125. Condensed + heavy shouts, normal width reads. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

/* IBM Plex Mono: the drawing hand. Measurements, codes, labels. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description:
    "Construcții complete, de la fundație la finisaje: structură, acoperișuri, instalații, gresie, faianță, parchet, zugrăveli. Pentru persoane fizice și companii. Lucrări mari și mici.",
  formatDetection: { telephone: false },
  metadataBase: new URL(site.url),
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: site.name,
    images: [{ url: "/images/og/og-default.jpg", width: 1200, height: 630, alt: "Șantier de construcții" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og/og-default.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#121211",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* Hide reveal targets before first paint only when motion is allowed; unhide after 4s if JS never booted. */
const motionBoot = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!window.__motion)d.classList.remove('js-motion')},4000)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro-RO" className={`${archivo.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body>
        <a href="#continut" className="fixed top-2 left-2 z-[100] -translate-y-24 bg-signal px-4 py-3 font-bold text-asphalt focus:translate-y-0">
          Sari la conținut
        </a>
        <Header />
        {children}
        <Footer />
        <MobileBar />
        <SmoothScroll />
      </body>
    </html>
  );
}
