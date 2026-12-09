import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { nav, serviceGroups, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line pb-20 lg:pb-0">
      <div className="container-x grid gap-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-[30ch] text-muted">{site.tagline}. Antreprenoriat general pentru proiecte rezidențiale, comerciale și industriale.</p>
        </div>
        <div className="lg:col-span-3">
          <p className="type-label mb-4 text-muted">Servicii</p>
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
          <p className="type-label mb-4 text-muted">Navigare</p>
          <ul className="grid gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-signal">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="type-label mb-4 text-muted">Contact</p>
          <ul className="grid gap-2">
            <li>
              <a href={site.phone.href} className="tabular hover:text-signal">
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

      <div className="border-t border-line">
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
