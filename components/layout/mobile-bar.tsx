"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Arrow, Phone } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** Phones only: call + quote always one thumb away once the hero is passed. Hides at the form itself. */
export function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById("contact");
    let atForm = false;
    const io = form
      ? new IntersectionObserver(([e]) => {
          atForm = e.isIntersecting;
          onScroll();
        })
      : null;
    if (form) io?.observe(form);
    function onScroll() {
      setShow(window.scrollY > window.innerHeight * 0.7 && !atForm);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-[auto_1fr] border-t border-line bg-asphalt pb-[env(safe-area-inset-bottom)] transition-transform duration-500 ease-slide lg:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
      inert={!show}
    >
      <a href={site.phone.href} className="flex min-h-14 items-center gap-2 px-5 font-semibold uppercase text-paper">
        <Phone className="size-5 text-signal" /> Sună
      </a>
      <Link href="/#contact" className="flex min-h-14 items-center justify-between bg-signal px-5 font-semibold uppercase text-asphalt">
        Solicită ofertă <Arrow />
      </Link>
    </div>
  );
}
