import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Placeholder } from "@/components/ui/placeholder";
import { projects } from "@/content/site";
import { pad2 } from "@/lib/utils";

/** Selected work on a plain grid: photo, title, three facts. */
export function Projects() {
  return (
    <Reveal id="proiecte" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-x">
        <SectionHead
          index="03"
          label="Proiecte"
          title="Proiecte selectate."
          aside="Lucrări executate pentru dezvoltatori, companii și investitori privați."
        />

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-24">
          {projects.map((p, i) => (
            <article key={p.title} data-fade data-delay={(i % 2) * 0.1}>
              <Placeholder
                shot={p.img}
                src={p.src}
                alt={`${p.title}, ${p.place}`}
                sizes="(min-width: 640px) 50vw, 100vw"
                code={`IMG-W${pad2(i + 1)}`}
                ratio="4 / 3"
                shutter={false}
              />
              <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-line pt-4">
                <h3 className="type-h3">{p.title}</h3>
                <span className="type-label shrink-0 text-signal">{p.kind}</span>
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["Suprafață", p.area],
                  ["Durată", p.time],
                  ["Locație", p.place],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="type-label text-[0.625rem] text-muted">{k}</dt>
                    <dd className="mt-1 text-sm tabular">{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
