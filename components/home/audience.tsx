"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Placeholder } from "@/components/ui/placeholder";
import { Btn } from "@/components/ui/button";
import { Check } from "@/components/ui/icons";
import { audiences, scale } from "@/content/site";
import { cn } from "@/lib/utils";

type Key = keyof typeof audiences;

/** Two doors into the same company (home / business), then a measuring tape that proves size doesn't matter. */
export function Audience() {
  const [who, setWho] = useState<Key>("pf");
  const [size, setSize] = useState(1);
  const panel = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLDivElement>(null);

  const swap = (k: Key) => {
    if (k === who) return;
    if (prefersReducedMotion() || !panel.current) return setWho(k);
    gsap.to(panel.current.children, {
      autoAlpha: 0,
      y: -12,
      duration: 0.2,
      stagger: 0.03,
      ease: "power2.in",
      onComplete: () => {
        setWho(k);
        requestAnimationFrame(() =>
          gsap.fromTo(panel.current!.children, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power4.out" }),
        );
      },
    });
  };

  const pickSize = (i: number) => {
    setSize(i);
    if (!prefersReducedMotion() && sizeRef.current)
      gsap.fromTo(sizeRef.current.children, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, stagger: 0.04, ease: "power4.out" });
  };

  const a = audiences[who];

  return (
    <Reveal id="pentru-cine" className="theme-light section-y relative scroll-mt-[var(--header-h)]">
      <div className="container-x">
        <SectionHead axis="04" label="Pentru cine construim" title={<>Pentru casa ta. Și pentru afacerea ta.</>} />

        {/* segmented switch */}
        <div role="tablist" aria-label="Tip client" className="mt-12 inline-grid grid-cols-2 p-1 shadow-[inset_0_0_0_1.5px_var(--line-strong)] lg:mt-16" data-fade>
          {(Object.keys(audiences) as Key[]).map((k) => (
            <button
              key={k}
              role="tab"
              id={`tab-${k}`}
              aria-selected={who === k}
              aria-controls="audience-panel"
              onClick={() => swap(k)}
              className={cn(
                "min-h-12 px-5 text-sm font-bold uppercase transition-colors duration-300 sm:px-8",
                who === k ? "bg-asphalt text-signal" : "text-asphalt hover:bg-concrete-2",
              )}
            >
              {audiences[k].label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div ref={panel} id="audience-panel" role="tabpanel" aria-labelledby={`tab-${who}`} className="grid content-start gap-6 lg:col-span-6">
            <h3 className="type-h2 !text-[clamp(2rem,1rem+3vw,3.75rem)]">{a.title}</h3>
            <p className="type-lead max-w-[46ch] text-muted">{a.body}</p>
            <ul className="grid gap-px bg-line-strong sm:grid-cols-2">
              {a.points.map((p) => (
                <li key={p} className="flex items-center gap-3 bg-concrete py-3 pr-3 font-semibold">
                  <span className="grid size-6 shrink-0 place-items-center bg-signal">
                    <Check className="size-4" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div>
              <Btn href="/#oferta" variant="dark">
                {a.cta}
              </Btn>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Placeholder
              key={who}
              shot={who === "pf" ? "Familie în fața casei noi finalizate, zi senină, fără poze regizate" : "Responsabil tehnic cu cască și tabletă într-o hală în construcție"}
              src={who === "pf" ? "/images/audience/p01-rezidential.jpg" : "/images/audience/p02-companii.jpg"}
              sizes="(min-width: 1024px) 50vw, 100vw"
              code={who === "pf" ? "IMG-P01 · REZIDENȚIAL" : "IMG-P02 · COMPANII"}
              ratio="4 / 3"
              shutter={false}
            />
          </div>
        </div>

        {/* scale tape */}
        <div className="mt-24 border-t-2 border-asphalt pt-8 lg:mt-36">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="type-label text-muted">Scara lucrării</p>
              <p className="type-h3 mt-3 max-w-[22ch]">Nicio lucrare nu e prea mică. Nici prea mare.</p>
            </div>
            <div ref={sizeRef} className="lg:col-span-7" aria-live="polite">
              <p className="text-[clamp(4rem,2rem+9vw,10rem)] leading-[0.85] font-extrabold tabular [font-variation-settings:'wdth'_64]">
                {scale[size].size}
              </p>
              <p className="mt-3 font-bold">
                <span className="bg-signal px-1.5">{scale[size].label}</span> <span className="text-muted">{scale[size].eg}</span>
              </p>
            </div>
          </div>

          <div className="relative mt-10">
            <label htmlFor="scale-range" className="sr-only">
              Alege mărimea lucrării
            </label>
            {/* ruler ticks */}
            <div aria-hidden="true" className="pointer-events-none flex h-8 items-start justify-between">
              {Array.from({ length: 41 }, (_, i) => (
                <span key={i} className={cn("w-px bg-asphalt", i % 10 === 0 ? "h-8" : i % 5 === 0 ? "h-5" : "h-3")} />
              ))}
            </div>
            <input
              id="scale-range"
              type="range"
              min={0}
              max={scale.length - 1}
              step={1}
              value={size}
              onChange={(e) => pickSize(Number(e.target.value))}
              className="scale-range absolute inset-x-0 top-0 h-8 w-full cursor-ew-resize appearance-none bg-transparent"
              aria-valuetext={`${scale[size].size}, ${scale[size].label}`}
            />
            <div className="mt-3 grid grid-cols-5">
              {scale.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => pickSize(i)}
                  className={cn(
                    "type-label py-2 text-left text-[0.625rem] transition-colors sm:text-[0.6875rem]",
                    i === scale.length - 1 && "text-right",
                    i > 0 && i < scale.length - 1 && "text-center",
                    i === size ? "text-asphalt" : "text-muted hover:text-asphalt",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
