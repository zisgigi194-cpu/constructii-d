import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { pillars, stats } from "@/content/site";
import { pad2 } from "@/lib/utils";

/** Who delivers: founder-led, a settled core team, a specialist network that scales with the project. */
export function Company() {
  return (
    <Reveal id="companie" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-x">
        <SectionHead
          index="01"
          label="Companie"
          title="Capacitate de execuție pentru proiecte majore."
          aside="Un nucleu tehnic stabil, condus direct de fondator, și o rețea de parteneri care permite extinderea capacității odată cu proiectul."
        />

        <ul className="mt-16 grid border-t border-line md:grid-cols-3 lg:mt-24" data-build>
          {pillars.map((p, i) => (
            <li key={p.title} className="grid content-start gap-4 border-b border-line py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
              <span className="type-label text-signal">{pad2(i + 1)}</span>
              <h3 className="type-h3">{p.title}</h3>
              <p className="type-small max-w-[36ch] text-muted">{p.body}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-line pt-10 lg:mt-24 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="grid gap-2 pr-4">
              <dt className="type-label order-2 text-muted">{s.label}</dt>
              <dd className="order-1 text-[clamp(3rem,2rem+4vw,6rem)] leading-none font-bold tracking-[-0.03em] tabular">
                <span data-count={s.value} data-delay={i * 0.1}>
                  {s.value}
                </span>
                <span className="text-signal">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}
