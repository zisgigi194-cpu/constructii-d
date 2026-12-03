"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";

const text =
  "Nu suntem doar firma de beton și nici doar cea de zugrăveli. Suntem amândouă, plus instalatorul, electricianul, faianțarul și omul care montează ultima plintă. Un singur contract, de la groapa de fundație la cheia în ușă.";
const strong = new Set(["amândouă,", "singur", "contract,"]);

/** Words fill in as you read, like a wall going up row by row. Scrubbed to scroll. */
export function Statement() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "[data-words]", start: "top 80%", end: "bottom 45%", scrub: 0.4 } },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="theme-light section-y relative" aria-label="Despre noi">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="flex items-start gap-4 lg:col-span-3">
          <span className="axis">01</span>
          <span className="type-label pt-2.5 text-muted">Un singur partener</span>
        </div>
        <p data-words className="text-[clamp(1.75rem,1rem+3.2vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.025em] [font-variation-settings:'wdth'_82] lg:col-span-9">
          {text.split(" ").map((w, i) => (
            <span key={i} data-word className={strong.has(w) ? "bg-signal box-decoration-clone px-1" : undefined}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
