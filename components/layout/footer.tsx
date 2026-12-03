import Link from "next/link";
import { Mark } from "@/components/brand/logo";
import { nav, serviceGroups, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="theme-dark relative overflow-hidden pb-20 lg:pb-0">
      <div className="hazard h-3" />
      <div className="container-x grid gap-12 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:pt-24">
        <div className="lg:col-span-4">
          <Mark className="size-10 text-paper" />
          <p className="type-lead mt-6 max-w-[26ch]">
            {site.tagline}. Pentru case, firme și tot ce e între ele.
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="type-label mb-4 text-signal">Servicii</p>
          <ul className="grid gap-2">
            {serviceGroups.map((g) => (
              <li key={g.code}>
                <Link href="/#servicii" className="hover:text-signal">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="type-label mb-4 text-signal">Navigare</p>
          <ul className="grid gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-signal">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/identitate" className="hover:text-signal">
                Identitate vizuală
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="type-label mb-4 text-signal">Contact</p>
          <ul className="grid gap-2">
            <li>
              <a href={site.phone.href} className="tabular text-xl font-bold hover:text-signal">
                {site.phone.label}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-signal">
                {site.email}
              </a>
            </li>
            <li className="text-muted">{site.address}</li>
            <li className="text-muted">{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-x" aria-hidden="true">
        <p className="-mb-[0.14em] text-center text-[23.5vw] leading-[0.8] font-extrabold uppercase text-paper [font-variation-settings:'wdth'_62] lg:text-[min(23.5vw,380px)]">
          {site.name}
        </p>
      </div>
      <div className="relative z-[1] border-t border-line bg-asphalt">
        <div className="container-x type-label flex flex-col gap-2 py-5 text-[0.6875rem] text-muted sm:flex-row sm:justify-between">
          <span>
            © {year} {site.legal} · CUI RO00000000 · J00/0000/{site.founded}
          </span>
          <span>Politica de confidențialitate · Cookie-uri · ANPC</span>
        </div>
      </div>
    </footer>
  );
}
