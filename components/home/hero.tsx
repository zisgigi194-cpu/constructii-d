"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MOTION_OK, REDUCED } from "@/lib/motion";
import { Btn } from "@/components/ui/button";
import { Placeholder } from "@/components/ui/placeholder";
import { hero } from "@/content/site";

/** Hero text stack from the client reference. Photo stays: dimmed behind the type on phones, on the right from lg. */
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
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col pt-[var(--header-h)]">
      {/* Photo is clipped on its own so a tall text stack can still scroll. */}
      <div className="absolute inset-0 -z-10 overflow-hidden lg:top-[var(--header-h)] lg:left-auto lg:w-[44%]">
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

      <div className="container-x flex flex-1 flex-col pb-8">
        {/* Sits at the bottom when the viewport is tall; starts under the bar when the stack is taller than the screen. */}
        {/* Phones start under the bar, like the reference. From lg the stack drops to the bottom when the screen is tall. */}
        <div className="pt-8 lg:mt-auto lg:max-w-[54%] lg:pr-10 lg:pt-10">
          <h1 id="hero-title" data-hero-title className="type-hero [.js-motion_&]:invisible">
            {hero.lines.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i === hero.lines.length - 1 && <span className="text-signal">.</span>}
              </span>
            ))}
          </h1>

          <div data-hero-copy className="mt-6 grid gap-6 lg:mt-8">
            <p className="type-lead max-w-[42ch] text-paper/80">{hero.lead}</p>
            <div className="grid gap-3">
              <Btn href="/#contact" band>
                Solicită o ofertă
              </Btn>
              <Btn href="/#servicii" variant="ghost" band>
                Servicii
              </Btn>
            </div>
          </div>

          <dl data-hero-meta className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 lg:mt-10">
            {hero.facts.map(([k, v]) => (
              <div key={k} className="grid content-start gap-1.5">
                <dt className="type-label text-[0.6875rem] text-muted">{k}</dt>
                <dd className="text-[0.9375rem] leading-snug font-medium sm:text-base">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
