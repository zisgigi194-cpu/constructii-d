import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Btn } from "@/components/ui/button";
import { Placeholder } from "@/components/ui/placeholder";
import { Logo, Mark } from "@/components/brand/logo";
import { MotionDemo, WidthAxis } from "@/components/brand/identity-demos";

export const metadata: Metadata = { title: "Identitate vizuală" };

const colors = [
  { name: "Asfalt", token: "--asphalt", hex: "#121211", rgb: "18 18 17", role: "Text, fundaluri grele, structură", share: 30, cls: "bg-asphalt text-paper" },
  { name: "Beton", token: "--concrete", hex: "#E3E0D8", rgb: "227 224 216", role: "Fundal principal, calm, cald", share: 34, cls: "bg-concrete text-asphalt" },
  { name: "Hârtie", token: "--paper", hex: "#F3F1EC", rgb: "243 241 236", role: "Fundal secundar, formulare, carduri", share: 22, cls: "bg-paper text-asphalt" },
  { name: "Oțel", token: "--steel", hex: "#78756E", rgb: "120 117 110", role: "Text secundar, linii, cote", share: 6, cls: "bg-steel text-paper" },
  { name: "Semnal", token: "--signal", hex: "#FFBE0B", rgb: "255 190 11", role: "Acțiune, atenție, fundația din logo", share: 7, cls: "bg-signal text-asphalt" },
  { name: "Oxid", token: "--oxide", hex: "#B4471F", rgb: "180 71 31", role: "Doar erori și avertizări", share: 1, cls: "bg-oxide text-paper" },
];

const principles = [
  ["Construit, nu decorat", "Fiecare element are o funcție. Liniile sunt cote, cercurile sunt axe, hașura e material tăiat. Nimic nu stă acolo doar ca să fie frumos."],
  ["Galbenul înseamnă acțiune", "Semnalul marchează ce poți apăsa și ce trebuie văzut. Ca vopseaua pe șantier: puțin, dar imposibil de ratat. Maxim ~8% din ecran."],
  ["Măsurabil", "Cifre reale, suprafețe, termene. Tipografia mono le dă greutate de document tehnic, nu de reclamă."],
  ["Spus direct", "Propoziții scurte, verbe active, fără superlative. Un meseriaș bun nu se laudă, arată lucrarea."],
];

const motifs = [
  ["Grila de coloane", "4 coloane pe mobil, 12 pe desktop, vizibile ca linii fine în hero. Planșa pe care se desenează tot."],
  ["Axe structurale", "Litere și cifre în cerc, ca axele de pe un plan. Numerotează secțiunile și grupele de servicii."],
  ["Linie de cotă", "Separă și măsoară. Se desenează la scroll, de la stânga la dreapta."],
  ["Hașură 45°", "Materialul tăiat dintr-o secțiune. Toate placeholderele de imagine o poartă."],
  ["Bandă de avertizare", "Galben-asfalt la 45°. Doar la praguri: început de ticker, footer, formular."],
  ["Colțuri de decupaj", "Încadrează imaginile ca pe o planșă printată."],
];

const voice = [
  ["Deviz fix. Orice modificare se semnează înainte.", "Cele mai bune prețuri garantate din piață!"],
  ["Venim, măsurăm, îți trimitem devizul în 5 zile.", "Contactați-ne pentru o experiență de neuitat."],
  ["Și o priză. Și o hală de 2.400 m².", "Soluții integrate pentru toate nevoile dumneavoastră."],
];

const imagery = [
  ["IMG-H01", "Hero", "auto (½ ecran)", "Șantier real, structură, schelă, cer acoperit"],
  ["IMG-S01–05", "Grupe servicii", "4:5", "Prim-plan pe meserie: armătură, fațadă, instalații, gresie, montaj"],
  ["IMG-P01–02", "Pentru cine", "4:3", "Familie la casă finalizată · responsabil tehnic în hală"],
  ["IMG-W01–06", "Proiecte", "4:5", "Lucrări predate, interior și exterior, fără oameni pozați"],
];

export default function Identity() {
  return (
    <main id="continut" tabIndex={-1}>
      <Reveal className="theme-dark relative overflow-hidden pt-[calc(var(--header-h)+64px)] pb-20 lg:pb-28">
        <div className="grid-lines" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <div className="container-x relative">
          <p className="type-label mb-8 text-signal" data-fade="load">
            Identitate vizuală · v0.1 · ciornă de lucru
          </p>
          <h1 className="type-display max-w-[10ch]" data-split="load">
            Beton, asfalt, <span className="text-signal">semnal.</span>
          </h1>
          <p className="type-lead mt-10 max-w-[52ch] text-paper/75" data-fade="load" data-delay="0.4">
            Un sistem pentru o firmă care construiește tot, de la fundație la ultima plintă. Serios ca un șantier bine condus, clar ca un
            plan, cu mișcare care se simte mecanică și sigură, nu decorativă. Numele „Temelia” e provizoriu.
          </p>
        </div>
      </Reveal>

      <Reveal className="theme-light section-y">
        <div className="container-x">
          <SectionHead axis="A" label="Principii" title="Patru reguli care decid tot restul." />
          <ul className="mt-14 grid border-t-2 border-asphalt sm:grid-cols-2 lg:grid-cols-4" data-build>
            {principles.map(([t, b], i) => (
              <li key={t} className="grid content-start gap-4 border-b border-line-strong p-6 sm:border-r lg:p-8">
                <span className="type-label text-muted">0{i + 1}</span>
                <h3 className="type-h3 font-extrabold">{t}</h3>
                <p className="text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="theme-paper section-y">
        <div className="container-x">
          <SectionHead axis="B" label="Culoare" title="Materiale, nu nuanțe." aside="Paleta vine din ce vezi pe un șantier: asfalt, beton, oțel și vopseaua de marcaj. Bara de jos arată proporția pe un ecran tipic." />
          <div className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3" data-build>
            {colors.map((c) => (
              <div key={c.token} className={`grid min-h-[15rem] content-between gap-8 p-6 ${c.cls}`}>
                <div className="flex items-start justify-between">
                  <p className="text-3xl font-extrabold uppercase [font-variation-settings:'wdth'_70]">{c.name}</p>
                  <p className="type-label">{c.share}%</p>
                </div>
                <div className="grid gap-1">
                  <p className="type-label">{c.hex} · RGB {c.rgb}</p>
                  <p className="type-label opacity-70">var({c.token})</p>
                  <p className="mt-2 text-sm font-medium">{c.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex h-6" aria-label="Proporția culorilor">
            {colors.map((c) => (
              <span key={c.token} className={c.cls} style={{ width: `${c.share}%` }} title={`${c.name} ${c.share}%`} />
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["Asfalt pe beton", "14.2 : 1", "AAA"],
              ["Hârtie pe asfalt", "16.6 : 1", "AAA"],
              ["Asfalt pe semnal", "11.3 : 1", "AAA"],
            ].map(([k, v, r]) => (
              <div key={k} className="border-t-2 border-asphalt pt-3">
                <p className="type-label text-muted">Contrast · {k}</p>
                <p className="text-2xl font-bold tabular">
                  {v} <span className="type-label bg-signal px-1">{r}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="type-small mt-4 text-muted">Galbenul nu se folosește niciodată ca text pe fundal deschis. Pe beton și hârtie apare doar ca suprafață.</p>
        </div>
      </Reveal>

      <Reveal className="theme-light section-y">
        <div className="container-x">
          <SectionHead axis="C" label="Tipografie" title="O familie, două voci." aside="Archivo (variabilă, axa de lățime 62–125) duce tot textul. IBM Plex Mono e mâna care scrie cotele. Ambele gratuite, cu diacritice românești." />
          <div className="mt-14 grid gap-px bg-line-strong">
            {[
              ["Display", "Archivo 800 · wdth 66 · UPPERCASE · 0.9", <p key="d" className="type-display">Șantier</p>],
              ["Titlu H2", "Archivo 800 · wdth 72 · UPPERCASE · 0.95", <p key="h" className="type-h2">Structură și finisaje</p>],
              ["Titlu H3", "Archivo 700 · wdth 88 · 1.1", <p key="h3" className="type-h3">Gresie, faianță și parchet</p>],
              ["Text", "Archivo 400 · wdth 100 · 17px / 1.6", <p key="b" className="max-w-[60ch]">Venim la vizită, măsurăm și îți trimitem un deviz pe articole, cu cantități și prețuri fixe. Știi de la început cât costă și cât durează.</p>],
              ["Etichetă", "IBM Plex Mono 500 · 12px · +8% · UPPERCASE", <p key="l" className="type-label">Etapa 04 / 09 · 12,40 m · IMG-S02</p>],
            ].map(([k, spec, el]) => (
              <div key={k as string} className="grid gap-4 bg-concrete py-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <p className="font-bold">{k}</p>
                  <p className="type-label mt-1 text-[0.6875rem] text-muted">{spec}</p>
                </div>
                <div className="min-w-0 overflow-hidden lg:col-span-9">{el}</div>
              </div>
            ))}
          </div>
          <div className="theme-dark mt-14 p-6 lg:p-10">
            <WidthAxis />
          </div>
        </div>
      </Reveal>

      <Reveal className="theme-paper section-y">
        <div className="container-x">
          <SectionHead axis="D" label="Marcă și motive grafice" title="Desenat ca un plan." />
          <div className="mt-14 grid gap-px bg-line lg:grid-cols-3" data-build>
            <div className="grid min-h-[16rem] place-items-center gap-6 bg-asphalt p-8 text-paper">
              <Logo className="scale-[1.6]" />
              <p className="type-label text-center text-[0.6875rem] text-steel-light">Marcă provizorie · trilit pe fundație</p>
            </div>
            <div className="grid min-h-[16rem] place-items-center bg-concrete p-8">
              <Mark className="size-28 text-asphalt" />
            </div>
            <div className="grid min-h-[16rem] place-items-center bg-signal p-8">
              <Mark className="size-28 text-asphalt" />
            </div>
          </div>
          <ul className="mt-px grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3" data-build>
            {motifs.map(([t, b], i) => (
              <li key={t} className="grid content-start gap-5 bg-paper p-6 lg:p-8">
                <div className="flex h-16 items-center">
                  {i === 0 && (
                    <div className="grid h-full w-full grid-cols-6">
                      {Array.from({ length: 6 }, (_, j) => (
                        <span key={j} className="border-l border-line-strong last:border-r" />
                      ))}
                    </div>
                  )}
                  {i === 1 && (
                    <div className="flex gap-2">
                      {["A", "B", "03"].map((a) => (
                        <span key={a} className="axis">
                          {a}
                        </span>
                      ))}
                    </div>
                  )}
                  {i === 2 && (
                    <div className="dim type-label w-full">
                      <span>12,40 m</span>
                    </div>
                  )}
                  {i === 3 && <div className="hatch h-full w-full" />}
                  {i === 4 && <div className="hazard h-6 w-full" />}
                  {i === 5 && <div className="corners hatch h-full w-full" />}
                </div>
                <h3 className="font-bold">{t}</h3>
                <p className="type-small text-muted">{b}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap items-center gap-4">
            <Btn href="/#oferta">Buton principal</Btn>
            <Btn href="/#oferta" variant="dark">
              Buton închis
            </Btn>
            <Btn href="/#oferta" variant="ghost">
              Buton contur
            </Btn>
            <button type="button" className="chip" aria-pressed="true">
              Chip activ
            </button>
            <button type="button" className="chip">
              Chip
            </button>
          </div>
          <p className="type-small mt-4 text-muted">Colțuri drepte peste tot, raza 0. Blocul cu săgeată e mânerul butonului; la hover, culoarea urcă de jos ca nivelul unui lichid.</p>
        </div>
      </Reveal>

      <Reveal className="theme-dark section-y">
        <div className="container-x">
          <SectionHead
            axis="E"
            label="Mișcare"
            title="Mecanic, sigur, scurt."
            aside="Lucrurile aterizează și se fixează, ca o grindă pusă pe reazem. Fără plutire, fără ricoșeu. Totul respectă prefers-reduced-motion."
          />
          <div className="mt-14">
            <MotionDemo />
          </div>
          <dl className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Scroll", "Lenis pe desktop, scroll nativ pe telefon"],
              ["Semnătura", "Casa care se construiește în 9 etape, fixată la scroll"],
              ["Hero", "Grila cade, axele apar, titlul se ridică, poza se deschide ca un cofraj"],
              ["Reacție", "Ticker-ul accelerează și își schimbă sensul după viteza scroll-ului"],
            ].map(([k, v]) => (
              <div key={k} className="bg-asphalt p-6">
                <dt className="type-label text-signal">{k}</dt>
                <dd className="mt-2 text-paper/80">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <Reveal className="theme-light section-y">
        <div className="container-x">
          <SectionHead
            axis="F"
            label="Imagini"
            title="Șantiere reale, lumină reală."
            aside="Fotografie documentară: cer acoperit sau lumină laterală, culori naturale, materiale în prim-plan. Fără zâmbete de stoc, fără căști strălucitoare pozate."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Placeholder shot="Exemplu de placeholder: textul descrie exact cadrul de generat sau de fotografiat" code="IMG-XX · EXEMPLU" ratio="4 / 5" />
            </div>
            <div className="lg:col-span-7">
              <div className="theme-dark p-6 lg:p-8">
                <p className="type-label text-signal">Prompt de bază pentru generare AI</p>
                <p className="mt-4 font-mono text-sm leading-relaxed text-paper/85">
                  documentary photograph of [SUBIECT], real Romanian construction site, overcast daylight, natural muted colors, concrete, steel
                  and timber textures, shot on 35mm, eye level, shallow depth of field, no text, no logos, no posed smiling workers, realistic,
                  slightly desaturated
                </p>
              </div>
              <table className="mt-6 w-full text-left text-sm">
                <thead>
                  <tr className="type-label border-b-2 border-asphalt text-[0.6875rem] text-muted">
                    <th className="py-2 pr-3 font-medium">Cod</th>
                    <th className="py-2 pr-3 font-medium">Unde</th>
                    <th className="py-2 pr-3 font-medium">Format</th>
                    <th className="hidden py-2 font-medium sm:table-cell">Subiect</th>
                  </tr>
                </thead>
                <tbody>
                  {imagery.map(([c, w, r, s]) => (
                    <tr key={c} className="border-b border-line-strong align-top">
                      <td className="type-label py-3 pr-3 text-[0.6875rem]">{c}</td>
                      <td className="py-3 pr-3 font-semibold">{w}</td>
                      <td className="py-3 pr-3 tabular">{r}</td>
                      <td className="hidden py-3 text-muted sm:table-cell">{s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="theme-paper section-y">
        <div className="container-x">
          <SectionHead axis="G" label="Ton" title="Cum vorbim." />
          <div className="mt-14 grid gap-px bg-line-strong">
            <div className="type-label grid grid-cols-2 gap-6 bg-paper pb-3 text-muted">
              <span>Da</span>
              <span>Nu</span>
            </div>
            {voice.map(([y, n]) => (
              <div key={y} className="grid grid-cols-2 gap-6 bg-paper py-5">
                <p className="font-bold">{y}</p>
                <p className="text-muted line-through decoration-oxide decoration-2">{n}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </main>
  );
}
