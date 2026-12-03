import { Reveal } from "@/components/motion/reveal";
import { stats } from "@/content/site";

/** Numbers measured, not boasted: each sits on a dimension line that draws as it counts. */
export function Stats() {
  return (
    <Reveal className="theme-dark relative py-20 lg:py-32" aria-label="În cifre">
      <div className="container-x grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="grid gap-4 sm:pr-8">
            <p className="text-[clamp(4.5rem,3rem+6vw,9rem)] leading-[0.8] font-extrabold tabular [font-variation-settings:'wdth'_62]">
              <span data-count={s.value} data-delay={i * 0.1}>
                {s.value}
              </span>
              <span className="text-signal">{s.suffix}</span>
            </p>
            <div className="relative h-3" aria-hidden="true">
              <span data-draw data-delay={i * 0.1} className="absolute inset-x-0 top-1/2 h-px bg-signal" />
              <span className="absolute top-0 left-0 h-3 w-px bg-signal" />
            </div>
            <p className="type-label text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
