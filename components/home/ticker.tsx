"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";

const words = ["Fundații", "Structuri", "Acoperișuri", "Fațade", "Instalații", "Gips-carton", "Gresie", "Faianță", "Parchet", "Zugrăveli", "Scări", "Montaj"];

/**
 * Hazard-tape band. Runs on its own, speeds up with scroll velocity and turns with scroll direction,
 * the way a site never quite stops moving.
 */
export function Ticker() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const track = ref.current!.querySelector<HTMLElement>(".marquee-track")!;
        const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        let dir = 1;
        const st = ScrollTrigger.create({
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate(self) {
            const v = self.getVelocity();
            if (Math.abs(v) > 30) dir = v > 0 ? 1 : -1;
            const boost = Math.min(Math.abs(v) / 250, 6);
            gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
          },
        });
        return () => st.kill();
      });
    },
    { scope: ref },
  );

  const row = (
    <ul className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center gap-6 pr-6 lg:gap-10 lg:pr-10">
          <span className="text-[clamp(1.75rem,5vw,3.5rem)] leading-none font-extrabold uppercase [font-variation-settings:'wdth'_70]">{w}</span>
          <span aria-hidden="true" className="size-3 rotate-45 bg-signal lg:size-4" />
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={ref} className="theme-dark relative overflow-hidden" aria-label="Servicii">
      <div className="hazard h-3" />
      <div className="py-5 lg:py-7">
        <div className="marquee-track">
          {row}
          <div aria-hidden="true">{row}</div>
        </div>
      </div>
      <div className="hazard h-3" />
    </div>
  );
}
