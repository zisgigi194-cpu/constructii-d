"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MOTION_OK, REDUCED } from "@/lib/motion";
import { Btn } from "@/components/ui/button";
import { Placeholder } from "@/components/ui/placeholder";
import { site } from "@/content/site";

const meta = [
  ["Domeniu", "Antreprenoriat general"],
  ["Proiecte", "Rezidențiale, comerciale, industriale"],
  ["Execuție", "Integrală, de la structură la finisaj"],
  ["Activitate", `Din ${site.founded}`],
] as const;

/** Hero: one statement, one sentence, two actions. Photo on the right half on desktop, dimmed behind the text on phones. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-hero-title]", { type: "lines", mask: "lines", linesClass: "split-line" });
        gsap.set("[data-hero-title]", { visibility: "visible" });

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "expo.out" }, 0.2)
          .to("[data-hero-img] [data-slat]", { scaleY: 0, duration: 0.8, stagger: 0.06, ease: "power3.inOut" }, 0.3)
          .fromTo("[data-hero-img] [data-shutter-inner]", { scale: 1.1 }, { scale: 1, duration: 1.8 }, 0.3)
          .fromTo("[data-hero-copy] > *", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.8)
          .from("[data-hero-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.1, ease: "power3.inOut" }, 0.9)
          .fromTo("[data-hero-meta] > *", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05 }, 1.05);

        return () => split.revert();
      });

      mm.add(REDUCED, () => {
        gsap.set("[data-hero-title], [data-hero-copy] > *, [data-hero-meta] > *", { visibility: "visible", autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden pt-[var(--header-h)]">
      <div className="absolute inset-0 -z-10 lg:top-[var(--header-h)] lg:left-auto lg:w-[44%]">
        <Placeholder
          data-hero-img
          shot="Șantier de amploare, structură de beton armat și macara, lumină difuză, fotografie documentară"
          src="/images/hero/hero-site.jpg"
          alt="Structură de beton armat în execuție"
          sizes="(min-width: 1024px) 44vw, 100vw"
          priority
          code="IMG-H01"
          ratio="auto"
          className="h-full w-full opacity-30 lg:opacity-100 [&_figcaption]:hidden lg:[&_figcaption]:flex"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/40 to-transparent lg:via-transparent" />
      </div>

      <div className="container-x flex flex-1 flex-col justify-end pt-16 pb-8 lg:pb-12">
        <div className="lg:max-w-[54%] lg:pr-10">
          <h1 id="hero-title" data-hero-title className="type-display [.js-motion_&]:invisible">
            Construcții la standarde <span className="text-signal">înalte.</span>
          </h1>

          <div data-hero-copy className="mt-8 grid gap-8 lg:mt-10">
            <p className="type-lead max-w-[42ch] text-paper/80">
              Antreprenor general pentru proiecte rezidențiale, comerciale și industriale. Acoperim integral execuția, cu echipă proprie și
              parteneri de specialitate.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Btn href="/#contact">Solicită o ofertă</Btn>
              <Btn href="/#servicii" variant="ghost">
                Servicii
              </Btn>
            </div>
          </div>
        </div>

        <div data-hero-rule className="mt-14 h-px bg-line-strong lg:mt-20" />
        <dl data-hero-meta className="grid grid-cols-2 gap-x-6 gap-y-5 pt-5 lg:grid-cols-4">
          {meta.map(([k, v]) => (
            <div key={k} className="grid gap-1">
              <dt className="type-label text-[0.6875rem] text-muted">{k}</dt>
              <dd className="text-sm font-medium sm:text-base">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
