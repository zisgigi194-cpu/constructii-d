"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Btn } from "@/components/ui/button";
import { Phone } from "@/components/ui/icons";
import { nav, site } from "@/content/site";
import { cn, pad2 } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

/**
 * Fixed bar. Transparent over the hero, solid asphalt once scrolled.
 * Hides on scroll down, returns on scroll up. Mobile: "Meniu" opens a full-screen sheet.
 */
export function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      const d = y - lastY.current;
      if (Math.abs(d) > 8) {
        setHidden(d > 0 && y > 200);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "theme-dark fixed inset-x-0 top-0 z-50 !bg-transparent transition-transform duration-500 ease-slide",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10 border-b border-line bg-asphalt transition-opacity duration-500",
            solid ? "opacity-100" : "opacity-0",
          )}
        />
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name}, acasă`} className="flex min-h-11 items-center text-paper">
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-baseline gap-1.5 px-3 py-2 text-[0.9375rem] font-semibold text-paper/85 transition-colors hover:text-signal"
                  >
                    <span className="type-label text-[0.625rem] text-steel-light group-hover:text-signal">{pad2(i + 1)}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={site.phone.href} className="hidden items-center gap-2 text-sm font-semibold text-paper xl:flex">
              <Phone className="size-4 text-signal" />
              <span className="tabular">{site.phone.label}</span>
            </a>
            <span className="hidden lg:block">
              <Btn href="/#oferta" size="sm">
                Cere ofertă
              </Btn>
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="meniu-mobil"
              className="flex min-h-11 items-center gap-3 px-1 text-sm font-bold uppercase text-paper lg:hidden"
            >
              Meniu
              <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
                <span className="h-[2.5px] w-full bg-current" />
                <span className="h-[2.5px] w-2/3 self-end bg-signal" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
