"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Placeholder } from "@/components/ui/placeholder";
import { Plus } from "@/components/ui/icons";
import { serviceGroups } from "@/content/site";
import { cn, pad2 } from "@/lib/utils";

/**
 * Services as a drawing index: five groups A–E (the structural axes), each opens into its trades.
 * Desktop: the photo for the open group sits sticky beside the list.
 */
export function Services() {
  const [open, setOpen] = useState(0);
  const total = serviceGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <Reveal id="servicii" className="theme-paper section-y relative scroll-mt-[var(--header-h)]">
      <div className="container-x">
        <SectionHead
          axis="02"
          label={`Servicii · ${total} lucrări în 5 grupe`}
          title={
            <>
              Tot ce ține de o clădire. <span className="text-muted">Pe dinafară, pe dinăuntru și în detalii.</span>
            </>
          }
          aside="Poți lua tot pachetul, de la proiect la predare, sau doar o singură lucrare. Prețul și seriozitatea nu depind de mărime."
        />

        <div className="mt-14 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--header-h)+24px)]">
              <div className="relative">
                {serviceGroups.map((g, i) => (
                  <div key={g.code} className={cn("transition-opacity duration-500", i === open ? "relative opacity-100" : "absolute inset-0 opacity-0")}>
                    <Placeholder
                      shot={g.img}
                      src={g.src}
                      sizes="(min-width: 1024px) 40vw, 1px"
                      code={`IMG-S0${i + 1} · ${g.title}`}
                      ratio="4 / 5"
                      shutter={i === 0}
                    />
                  </div>
                ))}
              </div>
              <div className="dim type-label mt-4 text-[0.6875rem]">
                <span>
                  Grupa {serviceGroups[open].code} · {serviceGroups[open].items.length} lucrări
                </span>
              </div>
            </div>
          </div>

          <ul className="border-t-2 border-asphalt lg:col-span-7" data-build>
            {serviceGroups.map((g, i) => {
              const isOpen = i === open;
              return (
                <li key={g.code} className="border-b border-line-strong">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`grupa-${g.code}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="row-hover flex w-full items-center gap-4 px-1 py-5 text-left lg:gap-6 lg:py-7"
                    >
                      <span className="axis">{g.code}</span>
                      <span className="grid flex-1 gap-1">
                        <span className="type-h3 !text-[clamp(1.5rem,1rem+1.6vw,2.5rem)] font-extrabold uppercase [font-variation-settings:'wdth'_72]">
                          {g.title}
                        </span>
                        <span className="type-small text-muted">{g.lead}</span>
                      </span>
                      <span className="type-label hidden text-muted sm:block">{pad2(g.items.length)}</span>
                      <Plus className={cn("size-6 shrink-0 transition-transform duration-500 ease-slide", isOpen && "rotate-45")} />
                    </button>
                  </h3>
                  <div
                    id={`grupa-${g.code}`}
                    className={cn("grid transition-[grid-template-rows] duration-500 ease-slide", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                    inert={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <div className="mb-6 lg:hidden">
                        <Placeholder shot={g.img} src={g.src} code={`IMG-S0${i + 1}`} ratio="16 / 10" shutter={false} />
                      </div>
                      <ul className="grid gap-px bg-line pb-6 sm:grid-cols-2">
                        {g.items.map((s, j) => (
                          <li key={s.name} className="grid gap-1 bg-paper py-4 pr-4 sm:pl-0">
                            <span className="flex items-baseline gap-3">
                              <span className="type-label text-[0.6875rem] text-muted">
                                {g.code}
                                {pad2(j + 1)}
                              </span>
                              <span className="font-bold">{s.name}</span>
                            </span>
                            <span className="type-small pl-[2.6rem] text-muted">{s.detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
