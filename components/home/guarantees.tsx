import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { guarantees } from "@/content/site";
import { pad2 } from "@/lib/utils";

export function Guarantees() {
  return (
    <Reveal className="theme-light section-y" aria-labelledby="garantii-title">
      <div className="container-x">
        <SectionHead axis="06" label="Ce semnăm" title={<span id="garantii-title">Patru lucruri pe care le scriem în contract.</span>} />
        <ul className="mt-14 grid border-t-2 border-asphalt sm:grid-cols-2 lg:mt-20 lg:grid-cols-4" data-build>
          {guarantees.map((g, i) => (
            <li key={g.title} className="row-hover grid content-start gap-4 border-b border-line-strong p-6 sm:border-r lg:min-h-[22rem] lg:p-8">
              <span className="type-label text-muted">{pad2(i + 1)}</span>
              <h3 className="text-[clamp(1.75rem,1rem+2vw,2.75rem)] leading-[0.92] font-extrabold uppercase [font-variation-settings:'wdth'_70]">{g.title}</h3>
              <p className="text-muted">{g.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
