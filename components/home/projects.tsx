"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP, MOTION_OK } from "@/lib/motion";
import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Placeholder } from "@/components/ui/placeholder";
import { projects } from "@/content/site";
import { pad2 } from "@/lib/utils";

/**
 * Work, big next to small on purpose. Desktop: section pins and the rail slides sideways with scroll.
 * Phones: native swipe rail with snap, no scroll hijack.
 */
export function Projects() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const rail = ref.current!.querySelector<HTMLElement>("[data-rail]")!;
        const distance = () => rail.scrollWidth - rail.clientWidth;
        gsap.to(rail.children, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo("[data-rail-progress]", { scaleX: 0 }, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} id="proiecte" className="theme-paper scroll-mt-[var(--header-h)] overflow-hidden">
      <Reveal className="flex min-h-svh flex-col justify-center gap-10 pt-[calc(var(--header-h)+48px)] pb-16 lg:gap-14 lg:pb-12">
        <div className="container-x">
          <SectionHead
            axis="05"
            label="Proiecte"
            title={
              <>
                Hale de 2.400 <span className="normal-case">m²</span>. <span className="text-muted">Băi de 6 <span className="normal-case">m²</span>.</span>
              </>
            }
            aside="Aceleași echipe, același deviz, aceeași garanție. Exemple de lucrări predate în ultimii doi ani."
          />
        </div>

        <div
          data-rail
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] lg:gap-6 lg:overflow-visible"
        >
          {projects.map((p, i) => (
            <article key={p.title} className="w-[82vw] shrink-0 snap-start sm:w-[46vw] lg:w-[min(30vw,480px)]">
              <Placeholder
                shot={p.img}
                src={p.src}
                alt={`${p.title}, ${p.place}`}
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 46vw, 82vw"
                code={`IMG-W${pad2(i + 1)} · ${p.kind}`}
                ratio="4 / 5"
                shutter={false}
              />
              <div className="mt-4 flex items-start justify-between gap-4 border-t-2 border-asphalt pt-3">
                <h3 className="type-h3">{p.title}</h3>
                <span className="type-label shrink-0 bg-signal px-1.5 py-1 text-[0.625rem]">{p.kind}</span>
              </div>
              <dl className="mt-3 grid grid-cols-3 gap-3">
                {[
                  ["Suprafață", p.area],
                  ["Durată", p.time],
                  ["Loc", p.place.split(",")[0]],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="type-label text-[0.625rem] text-muted">{k}</dt>
                    <dd className="text-sm font-semibold tabular">{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="container-x hidden lg:block" aria-hidden="true">
          <div className="relative h-1 bg-line">
            <div data-rail-progress className="absolute inset-0 origin-left bg-asphalt" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
