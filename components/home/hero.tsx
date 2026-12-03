"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { DESKTOP, MOTION_OK, REDUCED } from "@/lib/motion";
import { Btn } from "@/components/ui/button";
import { Phone } from "@/components/ui/icons";
import { Placeholder } from "@/components/ui/placeholder";
import { site } from "@/content/site";

const meta = [
  ["Pentru", "Persoane fizice și companii"],
  ["Lucrări", "De la o priză la o hală"],
  ["Zona", "București, Ilfov, național"],
  ["Din", String(site.founded)],
] as const;

/**
 * The drawing board comes alive: column grid drops in, axes appear, the headline is laid
 * course by course, the photo opens like formwork. A survey crosshair tracks the pointer (desktop).
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-hero-title]", { type: "lines", mask: "lines", linesClass: "split-line" });
        gsap.set("[data-hero-title]", { visibility: "visible" });

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".grid-lines > span", { scaleY: 0, transformOrigin: "top", duration: 1, stagger: 0.04, ease: "power3.inOut" })
          .from("[data-hero-axis]", { autoAlpha: 0, scale: 0.6, duration: 0.5, stagger: 0.06 }, 0.3)
          .from(split.lines, { yPercent: 110, duration: 1, stagger: 0.09, ease: "expo.out" }, 0.45)
          .to("[data-hero-img] [data-slat]", { scaleY: 0, duration: 0.7, stagger: 0.07, ease: "power3.inOut" }, 0.7)
          .fromTo("[data-hero-img] [data-shutter-inner]", { scale: 1.15 }, { scale: 1, duration: 1.6 }, 0.7)
          .fromTo("[data-hero-copy] > *", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07 }, 1.05)
          .fromTo("[data-hero-meta] > *", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05 }, 1.2)
          .from("[data-hero-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.1, ease: "power3.inOut" }, 1.1);

        // scroll: headline lifts away, image pushes in
        const st = { trigger: root, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-title]", { yPercent: -18, ease: "none", scrollTrigger: st });
        gsap.to("[data-hero-img] [data-parallax-inner]", { yPercent: 12, ease: "none", scrollTrigger: st });
        return () => split.revert();
      });

      // survey crosshair, desktop pointers only
      mm.add(`${MOTION_OK} and ${DESKTOP} and (hover: hover)`, () => {
        const cx = root.querySelector<HTMLElement>("[data-cross-x]")!;
        const cy = root.querySelector<HTMLElement>("[data-cross-y]")!;
        const label = root.querySelector<HTMLElement>("[data-cross-label]")!;
        const xTo = gsap.quickTo(cx, "x", { duration: 0.35, ease: "power3" });
        const yTo = gsap.quickTo(cy, "y", { duration: 0.35, ease: "power3" });
        const lx = gsap.quickTo(label, "x", { duration: 0.35, ease: "power3" });
        const ly = gsap.quickTo(label, "y", { duration: 0.35, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = root.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          xTo(x);
          yTo(y);
          lx(x + 14);
          ly(y + 14);
          label.textContent = `X ${String(Math.round(x)).padStart(4, "0")} · Y ${String(Math.round(y)).padStart(4, "0")}`;
        };
        const enter = () => gsap.to("[data-cross]", { autoAlpha: 1, duration: 0.3 });
        const leave = () => gsap.to("[data-cross]", { autoAlpha: 0, duration: 0.3 });
        root.addEventListener("pointermove", move);
        root.addEventListener("pointerenter", enter);
        root.addEventListener("pointerleave", leave);
        return () => {
          root.removeEventListener("pointermove", move);
          root.removeEventListener("pointerenter", enter);
          root.removeEventListener("pointerleave", leave);
        };
      });

      mm.add(REDUCED, () => {
        gsap.set("[data-hero-title], [data-hero-copy] > *, [data-hero-meta] > *", { visibility: "visible", autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="hero-title" className="theme-dark relative isolate flex min-h-svh flex-col overflow-hidden pt-[var(--header-h)]">
      <div className="grid-lines -z-10" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} />
        ))}
      </div>

      {/* survey crosshair */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
        <span data-cross data-cross-x className="invisible absolute top-0 left-0 h-full w-px bg-signal/50 opacity-0" />
        <span data-cross data-cross-y className="invisible absolute top-0 left-0 h-px w-full bg-signal/50 opacity-0" />
        <span data-cross data-cross-label className="type-label invisible absolute top-0 left-0 text-[0.625rem] text-signal opacity-0" />
      </div>

      {/* photo: right half on desktop, full bleed and dimmed on mobile */}
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[50%] lg:pt-[var(--header-h)]">
        <Placeholder
          data-hero-img
          shot="Șantier de casă în lucru, structură de beton finalizată, schelă, cer acoperit, lumină difuză, fotografie documentară"
          src="/images/hero/hero-site.jpg"
          alt="Casă în construcție, structură de beton și schelă"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          code="IMG-H01 · HERO"
          ratio="auto"
          dark
          captionTop
          className="h-full w-full opacity-45 lg:opacity-100 [&_figcaption]:hidden lg:[&_figcaption]:flex"
        />
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-end pb-8 lg:pb-12">
        <div className="mb-6 flex gap-3 lg:mb-8" aria-hidden="true">
          {["A", "B", "C"].map((a) => (
            <span key={a} data-hero-axis className="axis border-signal text-signal">
              {a}
            </span>
          ))}
        </div>

        <h1 id="hero-title" data-hero-title className="type-display max-w-[11ch] !text-[min(clamp(3.4rem,1.2rem+9vw,11rem),15svh)] sm:max-w-[16ch] lg:max-w-none [.js-motion_&]:invisible">
          Construim de la fundație <span className="text-signal">la ultima plintă.</span>
        </h1>

        <div data-hero-copy className="mt-8 grid gap-6 lg:mt-10 lg:max-w-[46%]">
          <p className="type-lead max-w-[44ch] text-paper/85">
            Case, hale, birouri, apartamente și băi. Structură, instalații și finisaje, făcute de aceleași echipe, cu un singur deviz și un
            singur om care răspunde.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Btn href="/#oferta">Cere o ofertă gratuită</Btn>
            <Btn href={site.phone.href} variant="ghost" icon={<Phone />}>
              {site.phone.label}
            </Btn>
          </div>
        </div>

        <div data-hero-rule className="mt-10 h-px bg-line-strong lg:mt-14" />
        <dl data-hero-meta className="grid grid-cols-2 gap-x-6 gap-y-4 pt-5 lg:grid-cols-4">
          {meta.map(([k, v]) => (
            <div key={k} className="grid gap-1">
              <dt className="type-label text-[0.6875rem] text-signal">{k}</dt>
              <dd className="text-sm font-semibold sm:text-base">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
