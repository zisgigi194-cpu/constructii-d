"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Arrow, Check } from "@/components/ui/icons";
import { projectTypes, site } from "@/content/site";
import { cn } from "@/lib/utils";

type Data = {
  company: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  type: string;
  location: string;
  notes: string;
  consent: boolean;
};

const empty: Data = { company: "", name: "", role: "", email: "", phone: "", type: "", location: "", notes: "", consent: false };

/**
 * B2B project request: one screen, formal tone.
 * FRONT-END ONLY for now: submit shows the success state. Wire `send()` to an API route / email service.
 */
export function QuoteForm() {
  const [d, setD] = useState<Data>(empty);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));

  const validate = () => {
    if (!d.company.trim() || !d.name.trim()) return "Completați compania și persoana de contact.";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) return "Introduceți o adresă de email validă.";
    if (d.phone.replace(/\D/g, "").length < 9) return "Introduceți un număr de telefon valid.";
    if (!d.consent) return "Este necesar acordul pentru prelucrarea datelor.";
    return "";
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);
    setError("");
    // TODO: send(d) to backend
    setDone(true);
  };

  return (
    <Reveal id="contact" className="section-y scroll-mt-[var(--header-h)] bg-asphalt-2">
      <div className="container-x">
        <SectionHead
          index="04"
          label="Contact"
          title="Discutăm proiectul dumneavoastră."
          aside="Transmiteți datele proiectului. Revenim în cel mult două zile lucrătoare."
        />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <dl className="grid content-start gap-8 lg:col-span-3" data-build>
            {[
              ["Telefon", <a key="t" href={site.phone.href} className="link-line tabular">{site.phone.label}</a>],
              ["Email", <a key="e" href={`mailto:${site.email}`} className="link-line">{site.email}</a>],
              ["Sediu", site.address],
              ["Program", site.hours],
            ].map(([k, v]) => (
              <div key={k as string} className="grid gap-1.5">
                <dt className="type-label text-muted">{k}</dt>
                <dd className="text-lg">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="lg:col-span-9" data-fade>
            {done ? (
              <div className="grid gap-6 border-t border-line-strong pt-10" role="status">
                <span className="grid size-12 place-items-center bg-signal text-asphalt">
                  <Check className="size-6" />
                </span>
                <h3 className="type-h2">Mulțumim.</h3>
                <p className="type-lead max-w-[48ch] text-muted">
                  Am primit solicitarea pentru {d.company}. Vă contactăm la {d.email} sau {d.phone} în cel mult două zile lucrătoare.
                </p>
                <button type="button" className="link-line justify-self-start font-semibold" onClick={() => (setD(empty), setDone(false))}>
                  Trimiteți o altă solicitare
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                <label className="field">
                  <span className="type-label text-muted">Companie *</span>
                  <input value={d.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" required />
                </label>
                <label className="field">
                  <span className="type-label text-muted">Persoană de contact *</span>
                  <input value={d.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" required />
                </label>
                <label className="field">
                  <span className="type-label text-muted">Email *</span>
                  <input value={d.email} onChange={(e) => set("email", e.target.value)} type="email" autoComplete="email" required />
                </label>
                <label className="field">
                  <span className="type-label text-muted">Telefon *</span>
                  <input value={d.phone} onChange={(e) => set("phone", e.target.value)} type="tel" autoComplete="tel" inputMode="tel" required />
                </label>
                <label className="field">
                  <span className="type-label text-muted">Tip proiect</span>
                  <select value={d.type} onChange={(e) => set("type", e.target.value)}>
                    <option value="">Selectați</option>
                    {projectTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span className="type-label text-muted">Locație</span>
                  <input value={d.location} onChange={(e) => set("location", e.target.value)} autoComplete="address-level2" />
                </label>
                <label className="field sm:col-span-2">
                  <span className="type-label text-muted">Descrierea proiectului</span>
                  <textarea
                    value={d.notes}
                    onChange={(e) => set("notes", e.target.value)}
                    placeholder="Suprafață, etapă, termene estimate, documentație disponibilă."
                  />
                </label>
                <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
                  <input type="checkbox" checked={d.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 size-5 accent-signal" />
                  <span className="type-small text-muted">
                    Sunt de acord cu prelucrarea datelor în scopul acestei solicitări. Datele nu sunt folosite în alt scop.
                  </span>
                </label>

                <p aria-live="assertive" className={cn("type-small font-medium text-oxide sm:col-span-2", !error && "sr-only")}>
                  {error}
                </p>

                <div className="sm:col-span-2">
                  <button type="submit" className="btn w-full sm:w-auto">
                    <span className="btn-label">Trimiteți solicitarea</span>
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
