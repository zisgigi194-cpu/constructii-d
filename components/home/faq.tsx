"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Plus } from "@/components/ui/icons";
import { faq } from "@/content/site";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number>(0);
  return (
    <Reveal id="intrebari" className="theme-paper section-y scroll-mt-[var(--header-h)]">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead axis="07" label="Întrebări" title="Întrebări puse des pe șantier." className="lg:!grid-cols-1" />
        </div>
        <ul className="border-t-2 border-asphalt lg:col-span-7" data-build>
          {faq.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-line-strong">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold lg:py-6 lg:text-xl"
                  >
                    {f.q}
                    <span className={cn("grid size-9 shrink-0 place-items-center transition-colors", isOpen ? "bg-signal" : "bg-concrete")}>
                      <Plus className={cn("size-5 transition-transform duration-500 ease-slide", isOpen && "rotate-45")} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className={cn("grid transition-[grid-template-rows] duration-500 ease-slide", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")} inert={!isOpen}>
                  <div className="overflow-hidden">
                    <p className="max-w-[60ch] pb-6 text-muted">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}
