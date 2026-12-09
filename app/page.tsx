import { Hero } from "@/components/home/hero";
import { Company } from "@/components/home/company";
import { Services } from "@/components/home/services";
import { Projects } from "@/components/home/projects";
import { QuoteForm } from "@/components/home/quote-form";

export default function Home() {
  return (
    <main id="continut" tabIndex={-1}>
      <Hero />
      <Company />
      <Services />
      <Projects />
      <QuoteForm />
    </main>
  );
}
