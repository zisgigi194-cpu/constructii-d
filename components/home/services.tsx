import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { serviceGroups } from "@/content/site";

/** Services as a plain index: five groups A–E, one line each. No accordions, nothing hidden. */
export function Services() {
  return (
    <Reveal id="servicii" className="section-y scroll-mt-[var(--header-h)] bg-asphalt-2">
      <div className="container-x">
        <SectionHead
          index="02"
          label="Servicii"
          title="Servicii complete de construcții."
          aside="Executăm toate etapele unui proiect, de la structură la echiparea finală, sub un singur contract."
        />

        <ul className="mt-16 border-t border-line-strong lg:mt-24" data-build>
          {serviceGroups.map((g) => (
            <li key={g.code} className="group grid gap-3 border-b border-line py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
              <span className="type-label text-signal lg:col-span-3">{g.code}</span>
              <h3 className="type-h3 uppercase lg:col-span-4">{g.title}</h3>
              <p className="max-w-[52ch] text-muted lg:col-span-5">{g.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
