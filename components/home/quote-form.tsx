"use client";

import { useRef, useState, type FormEvent } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { Reveal } from "@/components/motion/reveal";
import { Arrow, Check, Phone } from "@/components/ui/icons";
import { site, workTypes } from "@/content/site";
import { cn, pad2 } from "@/lib/utils";

const steps = ["Cine ești", "Ce lucrare", "Detalii", "Contact"] as const;

type Data = {
  who: "pf" | "pj" | "";
  works: string[];
  city: string;
  area: string;
  when: string;
  notes: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  consent: boolean;
};

const empty: Data = { who: "", works: [], city: "", area: "", when: "", notes: "", name: "", company: "", phone: "", email: "", consent: false };

/**
 * Four short steps instead of one long form: each screen asks one thing.
 * FRONT-END ONLY for now: submit shows the success state. Wire `send()` to an API route / email service.
 */
export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(empty);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const body = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));
  const toggleWork = (w: string) => set("works", d.works.includes(w) ? d.works.filter((x) => x !== w) : [...d.works, w]);

  const validate = (s: number) => {
    if (s === 0 && !d.who) return "Alege o variantă ca să știm cum te ajutăm.";
    if (s === 1 && d.works.length === 0) return "Alege cel puțin o lucrare.";
    if (s === 3 && (!d.name.trim() || d.phone.replace(/\D/g, "").length < 9)) return "Avem nevoie de nume și un număr de telefon valid.";
    if (s === 3 && !d.consent) return "Bifează acordul ca să te putem contacta.";
    return "";
  };

  const go = (to: number) => {
    if (to > step) {
      const e = validate(step);
      if (e) return setError(e);
    }
    setError("");
    const el = body.current;
    if (!el || prefersReducedMotion()) return setStep(to);
    const dir = to > step ? 1 : -1;
    gsap.to(el, {
      autoAlpha: 0,
      x: -24 * dir,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        setStep(to);
        requestAnimationFrame(() => gsap.fromTo(el, { autoAlpha: 0, x: 24 * dir }, { autoAlpha: 1, x: 0, duration: 0.45, ease: "power4.out" }));
      },
    });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (step < steps.length - 1) return go(step + 1);
    const err = validate(3);
    if (err) return setError(err);
    // TODO: send(d) to backend
    setDone(true);
  };

  return (
    <Reveal id="oferta" className="theme-dark section-y relative scroll-mt-[var(--header-h)] overflow-hidden">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="mb-8 flex items-center gap-4">
            <span className="axis border-signal text-signal" data-fade>
              08
            </span>
            <span className="type-label text-muted" data-fade>
              Ofertă gratuită
            </span>
          </div>
          <h2 className="type-h2 !text-[clamp(2.75rem,1.5rem+4.5vw,6rem)]" data-split>
            Spune-ne ce <span className="text-signal">construim.</span>
          </h2>
          <p className="type-lead mt-6 max-w-[38ch] text-paper/75" data-fade>
            Două minute aici, un telefon de la noi în 24 de ore lucrătoare. Apoi o vizită gratuită și un deviz pe articole.
          </p>
          <ol className="mt-10 grid gap-px bg-line" data-build>
            {["Ne suni sau completezi formularul", "Venim la vizită și măsurăm", "Primești devizul detaliat", "Semnăm și începem"].map((t, i) => (
              <li key={t} className="flex items-center gap-4 bg-asphalt py-3">
                <span className="type-label text-signal">{pad2(i + 1)}</span>
                <span className="font-semibold">{t}</span>
              </li>
            ))}
          </ol>
          <a href={site.phone.href} className="mt-10 inline-flex items-center gap-3 text-2xl font-extrabold tabular hover:text-signal" data-fade>
            <Phone className="size-6 text-signal" /> {site.phone.label}
          </a>
        </div>

        <div className="lg:col-span-6 lg:col-start-7" data-fade>
          <div className="bg-paper text-asphalt theme-paper">
            <div className="hazard-thin" />
            {done ? (
              <div className="grid gap-6 p-6 sm:p-10" role="status">
                <span className="grid size-14 place-items-center bg-signal">
                  <Check className="size-8" />
                </span>
                <h3 className="type-h2">Mulțumim, {d.name.split(" ")[0]}.</h3>
                <p className="type-lead text-muted">
                  Am primit cererea. Te sunăm la {d.phone} în cel mult 24 de ore lucrătoare ca să stabilim vizita.
                </p>
                <button type="button" className="link-line justify-self-start font-bold" onClick={() => (setD(empty), setStep(0), setDone(false))}>
                  Trimite altă cerere
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-8 p-6 sm:p-10">
                {/* step ruler */}
                <div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {steps.map((s, i) => (
                      <span key={s} className={cn("h-1.5 transition-colors duration-500", i <= step ? "bg-asphalt" : "bg-concrete-2")} />
                    ))}
                  </div>
                  <p className="type-label mt-3 flex justify-between text-muted">
                    <span>
                      Pasul {step + 1} din {steps.length}
                    </span>
                    <span className="text-asphalt">{steps[step]}</span>
                  </p>
                </div>

                <div ref={body} className="min-h-[18rem]">
                  {step === 0 && (
                    <fieldset className="grid gap-4">
                      <legend className="type-h3 mb-5">Pentru cine e lucrarea?</legend>
                      {(
                        [
                          ["pf", "Pentru mine", "Casă, apartament, baie, mici lucrări"],
                          ["pj", "Pentru o firmă", "Hale, birouri, spații comerciale, dezvoltări"],
                        ] as const
                      ).map(([v, t, sub]) => (
                        <label
                          key={v}
                          className={cn(
                            "flex cursor-pointer items-center gap-4 p-5 shadow-[inset_0_0_0_1.5px_var(--line-strong)] transition-colors",
                            d.who === v && "bg-asphalt text-paper shadow-none",
                          )}
                        >
                          <input type="radio" name="who" value={v} checked={d.who === v} onChange={() => set("who", v)} className="sr-only" />
                          <span className={cn("grid size-6 shrink-0 place-items-center border-2", d.who === v ? "border-signal bg-signal text-asphalt" : "border-asphalt/40")}>
                            {d.who === v && <Check className="size-4" />}
                          </span>
                          <span className="grid">
                            <span className="text-lg font-bold">{t}</span>
                            <span className={cn("type-small", d.who === v ? "text-paper/70" : "text-muted")}>{sub}</span>
                          </span>
                        </label>
                      ))}
                    </fieldset>
                  )}

                  {step === 1 && (
                    <fieldset>
                      <legend className="type-h3 mb-5">Ce trebuie făcut? Alege oricâte.</legend>
                      <div className="flex flex-wrap gap-2">
                        {workTypes.map((w) => (
                          <button key={w} type="button" className="chip" aria-pressed={d.works.includes(w)} onClick={() => toggleWork(w)}>
                            {w}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 2 && (
                    <div className="grid gap-6 sm:grid-cols-2">
                      <p className="type-h3 sm:col-span-2">Câteva detalii, cât știi.</p>
                      <label className="field">
                        <span className="type-label text-muted">Localitate</span>
                        <input value={d.city} onChange={(e) => set("city", e.target.value)} placeholder="ex. Voluntari" autoComplete="address-level2" />
                      </label>
                      <label className="field">
                        <span className="type-label text-muted">Suprafață aprox. (m²)</span>
                        <input value={d.area} onChange={(e) => set("area", e.target.value)} inputMode="numeric" placeholder="ex. 120" />
                      </label>
                      <label className="field sm:col-span-2">
                        <span className="type-label text-muted">Când vrei să începi?</span>
                        <select value={d.when} onChange={(e) => set("when", e.target.value)}>
                          <option value="">Alege</option>
                          <option>Cât mai repede</option>
                          <option>În 1–3 luni</option>
                          <option>În 3–6 luni</option>
                          <option>Doar mă informez</option>
                        </select>
                      </label>
                      <label className="field sm:col-span-2">
                        <span className="type-label text-muted">Descriere (opțional)</span>
                        <textarea value={d.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Ce ai acum, ce vrei să ai la final." />
                      </label>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="grid gap-6 sm:grid-cols-2">
                      <p className="type-h3 sm:col-span-2">Unde te găsim?</p>
                      <label className="field">
                        <span className="type-label text-muted">Nume *</span>
                        <input value={d.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" required />
                      </label>
                      <label className="field">
                        <span className="type-label text-muted">Telefon *</span>
                        <input value={d.phone} onChange={(e) => set("phone", e.target.value)} type="tel" autoComplete="tel" inputMode="tel" required />
                      </label>
                      {d.who === "pj" && (
                        <label className="field">
                          <span className="type-label text-muted">Firmă</span>
                          <input value={d.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" />
                        </label>
                      )}
                      <label className={cn("field", d.who !== "pj" && "sm:col-span-2")}>
                        <span className="type-label text-muted">Email</span>
                        <input value={d.email} onChange={(e) => set("email", e.target.value)} type="email" autoComplete="email" />
                      </label>
                      <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
                        <input type="checkbox" checked={d.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 size-5 accent-asphalt" />
                        <span className="type-small text-muted">Sunt de acord să fiu contactat în legătură cu această cerere. Datele nu sunt folosite în alt scop.</span>
                      </label>
                    </div>
                  )}
                </div>

                <p aria-live="assertive" className={cn("type-small -mt-4 font-semibold text-oxide", !error && "sr-only")}>
                  {error}
                </p>

                <div className="flex items-center justify-between gap-4">
                  <button type="button" onClick={() => go(step - 1)} className={cn("link-line font-bold", step === 0 && "invisible")}>
                    Înapoi
                  </button>
                  <button type="submit" className="btn btn-dark">
                    <span className="btn-label">{step < steps.length - 1 ? "Continuă" : "Trimite cererea"}</span>
                    <span className="btn-arrow">
                      <Arrow />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
