import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { nav, serviceGroups, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-asphalt/15 bg-paper pb-20 text-asphalt lg:pb-0">
      <div className="container-x grid gap-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-4">
          <Logo size="footer" />
          <p className="mt-6 max-w-[30ch] text-steel">{site.tagline}. Antreprenoriat general pentru proiecte rezidențiale, comerciale și industriale.</p>
        </div>
        <div className="lg:col-span-3">
          <p className="type-label mb-4 text-steel">Servicii</p>
          <ul className="grid gap-2">
            {serviceGroups.map((g) => (
              <li key={g.code}>
                <Link href="/#servicii" className="underline-offset-4 hover:underline">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="type-label mb-4 text-steel">Navigare</p>
          <ul className="grid gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="underline-offset-4 hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="type-label mb-4 text-steel">Contact</p>
          <ul className="grid gap-2">
            <li>
              <a href={site.phone.href} className="tabular underline-offset-4 hover:underline">
                {site.phone.label}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                {site.email}
              </a>
            </li>
            <li className="text-steel">{site.address}</li>
            <li className="text-steel">{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-asphalt/15">
        <div className="container-x type-label flex flex-col gap-2 py-5 text-[0.6875rem] text-steel sm:flex-row sm:justify-between">
          <span>
            © {year} {site.legal} · CUI RO00000000 · J00/0000/{site.founded}
          </span>
          <span>Politica de confidențialitate · Cookie-uri · ANPC</span>
        </div>
      </div>
    </footer>
  );
}
