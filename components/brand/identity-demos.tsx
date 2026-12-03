"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Drag the Archivo width axis to see the family go from condensed (display) to wide. */
export function WidthAxis() {
  const [w, setW] = useState(66);
  return (
    <div className="grid gap-6">
      <p className="overflow-hidden text-[clamp(3rem,1rem+8vw,8.5rem)] leading-[0.9] font-extrabold whitespace-nowrap uppercase" style={{ fontVariationSettings: `"wdth" ${w}` }}>
        Fundație
      </p>
      <label className="grid gap-3">
        <span className="type-label flex justify-between text-muted">
          <span>Axa wdth</span>
          <span className="tabular text-fg">{w}</span>
        </span>
        <input type="range" min={62} max={125} value={w} onChange={(e) => setW(Number(e.target.value))} className="w-full accent-[var(--signal)]" />
      </label>
    </div>
  );
}

/** Replays the three core moves side by side: course-lift, land, shutter. */
export function MotionDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: ref });
  const play = contextSafe(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline();
    tl.fromTo("[data-d-lift] span", { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 })
      .fromTo("[data-d-land] span", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.65, ease: "power4.out", stagger: 0.06 }, 0)
      .fromTo("[data-d-shutter] span", { scaleY: 1 }, { scaleY: 0, duration: 0.65, ease: "power3.inOut", stagger: 0.07 }, 0);
  });

  return (
    <div ref={ref} className="grid gap-6">
      <div className="grid gap-px bg-line sm:grid-cols-3">
        <div className="grid content-between gap-6 bg-bg p-6">
          <p className="type-label text-muted">01 · Ridicare (text)</p>
          <div data-d-lift className="grid text-4xl font-extrabold uppercase [font-variation-settings:'wdth'_68]">
            {["Rând", "peste", "rând"].map((t) => (
              <div key={t} className="overflow-hidden">
                <span className="block">{t}</span>
              </div>
            ))}
          </div>
          <p className="type-label text-[0.625rem] text-muted">expo.out · 0.9s · stagger 0.08</p>
        </div>
        <div className="grid content-between gap-6 bg-bg p-6">
          <p className="type-label text-muted">02 · Așezare (blocuri)</p>
          <div data-d-land className="flex h-[7.5rem] items-end gap-2">
            {[40, 70, 100, 55].map((h) => (
              <span key={h} className="w-full bg-signal" style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="type-label text-[0.625rem] text-muted">power4.out · 0.65s · y 28px</p>
        </div>
        <div className="grid content-between gap-6 bg-bg p-6">
          <p className="type-label text-muted">03 · Cofraj (imagini)</p>
          <div className="hatch relative h-[7.5rem]">
            <div data-d-shutter className="absolute inset-0 grid grid-rows-5">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="origin-top scale-y-0 bg-[var(--mark)]" />
              ))}
            </div>
          </div>
          <p className="type-label text-[0.625rem] text-muted">power3.inOut · 0.65s · 5 lamele</p>
        </div>
      </div>
      <button type="button" onClick={play} className="btn btn-sm justify-self-start">
        <span className="btn-label">Rulează demo</span>
        <span className="btn-arrow">▶</span>
      </button>
    </div>
  );
}
