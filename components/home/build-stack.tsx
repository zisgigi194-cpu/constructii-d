"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK, REDUCED } from "@/lib/motion";
import { phases } from "@/content/site";

/**
 * Signature section. Pinned while you scroll; each step of scroll builds the next phase of a house
 * in elevation: survey, project, foundation, structure, roof, installations, walls, finishes, details.
 * The topping-out flag goes up last. Snaps to each phase so it never stops between two.
 */
export function BuildStack() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const groups = gsap.utils.toArray<SVGGElement>("[data-phase-g]", root);
        const texts = gsap.utils.toArray<HTMLElement>("[data-phase-t]", root);
        gsap.set(groups.slice(1), { autoAlpha: 0 });
        gsap.set(texts.slice(1), { autoAlpha: 0, yPercent: 30 });

        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${phases.length * window.innerHeight * 0.55}`,
            pin: true,
            scrub: 0.6,
            snap: { snapTo: "labels", duration: { min: 0.2, max: 0.6 }, delay: 0.05, ease: "power2.inOut" },
            invalidateOnRefresh: true,
          },
        });

        tl.addLabel("p0", 0);
        groups.forEach((g, i) => {
          if (i === 0) return;
          const at = i - 0.5;
          const parts = g.querySelectorAll("[data-part]");
          const grows = g.querySelectorAll("[data-grow]");
          tl.set(g, { autoAlpha: 1 }, at)
            .from(parts, { autoAlpha: 0, y: -26, duration: 0.45, stagger: 0.05 }, at)
            .from(grows, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, stagger: 0.06, ease: "power3.out" }, at)
            .to(texts[i - 1], { autoAlpha: 0, yPercent: -30, duration: 0.25, ease: "power2.in" }, at)
            .to(texts[i], { autoAlpha: 1, yPercent: 0, duration: 0.4 }, at + 0.25)
            .addLabel(`p${i}`, i);
        });
        tl.fromTo("[data-progress]", { scaleX: 1 / phases.length }, { scaleX: 1, ease: "none", duration: phases.length - 1 }, 0);
        tl.to({}, { duration: 0.01 }, phases.length - 1);
      });

      mm.add(REDUCED, () => {
        gsap.set("[data-phase-t]", { position: "relative", autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="etape" aria-labelledby="etape-title" className="theme-dark relative flex min-h-svh flex-col overflow-hidden pt-[var(--header-h)]">
      <div className="container-x grid flex-1 grid-rows-[auto_1fr_auto] gap-4 pt-6 pb-20 lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-10 lg:py-10">
        {/* elevation drawing */}
        <div className="relative order-1 flex items-center justify-center lg:order-2 lg:col-span-7 lg:row-span-2">
          <BuildingSvg />
        </div>

        {/* phase copy */}
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-5 lg:justify-center">
          <div className="mb-4 flex items-center gap-4 lg:mb-10">
            <span className="axis border-signal text-signal">03</span>
            <h2 id="etape-title" className="type-label text-muted">
              De la A la Z · 9 etape
            </h2>
          </div>
          <div className="relative min-h-[11.5rem] sm:min-h-[13rem] lg:min-h-[22rem]">
            {phases.map((p) => (
              <article key={p.n} data-phase-t className="absolute inset-x-0 top-0">
                <p className="type-label mb-2 text-signal">
                  Etapa {p.n} / {String(phases.length).padStart(2, "0")} · {p.days}
                </p>
                <h3 className="type-h1">{p.name}</h3>
                <p className="type-lead mt-3 max-w-[32ch] text-paper/75 lg:mt-6">{p.note}</p>
              </article>
            ))}
          </div>
        </div>

        {/* progress ruler */}
        <div className="order-3 lg:col-span-5 lg:self-end">
          <div className="relative h-1.5 bg-line">
            <div data-progress className="absolute inset-0 origin-left bg-signal" />
          </div>
          <ol className="mt-2 grid grid-cols-9" aria-hidden="true">
            {phases.map((p) => (
              <li key={p.n} className="type-label border-l border-line-strong pl-1 text-[0.625rem] text-muted">
                {p.n}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Elevation of a one-storey house, one <g> per phase. Strokes and fills come from the theme. */
function BuildingSvg() {
  const paper = "var(--paper)";
  const signal = "var(--signal)";
  const steel = "var(--steel-light)";
  return (
    <svg
      viewBox="0 0 400 350"
      className="h-[38svh] w-full max-w-[640px] overflow-visible lg:h-auto lg:max-h-[70svh]"
      role="img"
      aria-label="Desen în elevație al unei case care se construiește etapă cu etapă"
    >
      {/* 01 survey: ground, stakes, overall dimension */}
      <g data-phase-g>
        <line x1="8" y1="300" x2="392" y2="300" stroke={steel} strokeWidth="1.5" />
        {Array.from({ length: 24 }, (_, i) => (
          <line key={i} x1={14 + i * 16} y1="300" x2={6 + i * 16} y2="308" stroke={steel} strokeWidth="1" />
        ))}
        <line x1="44" y1="328" x2="356" y2="328" stroke={signal} strokeWidth="1.25" />
        <line x1="44" y1="320" x2="44" y2="336" stroke={signal} strokeWidth="1.25" />
        <line x1="356" y1="320" x2="356" y2="336" stroke={signal} strokeWidth="1.25" />
        <rect x="170" y="321" width="60" height="14" fill="var(--asphalt)" />
        <text x="200" y="332" textAnchor="middle" fill={signal} fontSize="10" fontFamily="var(--font-mono)">
          12,40 m
        </text>
        <path d="M44 300v-14M356 300v-14" stroke={signal} strokeWidth="2" />
      </g>

      {/* 02 project: dashed ghost of the house */}
      <g data-phase-g fill="none" stroke={steel} strokeWidth="1" strokeDasharray="4 4">
        <rect data-part x="44" y="140" width="312" height="148" />
        <polyline data-part points="30,140 200,58 370,140" />
        <line data-part x1="200" y1="40" x2="200" y2="300" strokeDasharray="10 4 2 4" />
      </g>

      {/* 03 foundation (signal, like the mark) */}
      <g data-phase-g fill={signal}>
        <rect data-part x="44" y="288" width="312" height="12" />
        <rect data-grow x="44" y="300" width="26" height="20" />
        <rect data-grow x="187" y="300" width="26" height="20" />
        <rect data-grow x="330" y="300" width="26" height="20" />
      </g>

      {/* 04 structure: columns + slab */}
      <g data-phase-g fill={paper}>
        <rect data-grow x="50" y="152" width="14" height="136" />
        <rect data-grow x="193" y="152" width="14" height="136" />
        <rect data-grow x="336" y="152" width="14" height="136" />
        <rect data-part x="44" y="140" width="312" height="12" />
      </g>

      {/* 05 roof */}
      <g data-phase-g>
        <polygon data-part points="26,141 200,56 374,141" fill="var(--asphalt-3)" stroke={paper} strokeWidth="2" strokeLinejoin="miter" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} data-part x1={60 + i * 10} y1={124 - i * 5} x2={340 - i * 10} y2={124 - i * 5} stroke={steel} strokeWidth="0.75" />
        ))}
      </g>

      {/* 06 installations */}
      <g data-phase-g fill="none" strokeWidth="2">
        <polyline data-part points="86,160 86,250 172,250 172,214" stroke={signal} strokeDasharray="5 3" />
        <rect data-part x="166" y="206" width="12" height="10" fill={signal} stroke="none" />
        <polyline data-part points="226,282 226,196 318,196 318,240" stroke={steel} />
        <polyline data-part points="240,282 240,212 304,212" stroke={steel} strokeDasharray="1 0" opacity="0.7" />
      </g>

      {/* 07 walls + plaster */}
      <g data-phase-g>
        <rect data-part x="64" y="152" width="129" height="136" fill={paper} opacity="0.14" />
        <rect data-part x="207" y="152" width="129" height="136" fill={paper} opacity="0.14" />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} data-part x1="64" y1={166 + i * 14} x2="336" y2={166 + i * 14} stroke={paper} strokeWidth="0.5" opacity="0.18" />
        ))}
      </g>

      {/* 08 finishes: window, tiles, parquet */}
      <g data-phase-g>
        <rect data-part x="232" y="168" width="78" height="52" fill="var(--asphalt)" stroke={paper} strokeWidth="2" />
        <line data-part x1="271" y1="168" x2="271" y2="220" stroke={paper} strokeWidth="1.5" />
        <g data-part stroke={steel} strokeWidth="0.75">
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`v${i}`} x1={214 + i * 26} y1="236" x2={214 + i * 26} y2="280" />
          ))}
          {Array.from({ length: 3 }, (_, i) => (
            <line key={`h${i}`} x1="207" y1={236 + i * 15} x2="336" y2={236 + i * 15} />
          ))}
        </g>
        <rect data-part x="64" y="280" width="272" height="8" fill="var(--signal-deep)" opacity="0.85" />
        <g data-part stroke="var(--asphalt)" strokeWidth="0.75">
          {Array.from({ length: 17 }, (_, i) => (
            <line key={i} x1={64 + i * 16} y1="280" x2={64 + i * 16 + (i % 2 ? 8 : 0)} y2="288" />
          ))}
        </g>
      </g>

      {/* 09 details: door, plinth, topping-out flag */}
      <g data-phase-g>
        <rect data-grow x="104" y="206" width="46" height="74" fill="var(--asphalt)" stroke={signal} strokeWidth="2" />
        <rect data-part x="140" y="242" width="5" height="5" fill={signal} />
        <line data-part x1="64" y1="279" x2="336" y2="279" stroke={paper} strokeWidth="2" />
        <line data-grow x1="200" y1="58" x2="200" y2="18" stroke={paper} strokeWidth="2" />
        <polygon data-part points="200,18 232,25 200,32" fill={signal} />
        <text data-part x="200" y="12" textAnchor="middle" fill={signal} fontSize="9" fontFamily="var(--font-mono)" letterSpacing="1">
          PREDAT
        </text>
      </g>
    </svg>
  );
}
