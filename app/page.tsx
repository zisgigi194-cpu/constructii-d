import { Hero } from "@/components/home/hero";
import { Ticker } from "@/components/home/ticker";
import { Statement } from "@/components/home/statement";
import { Services } from "@/components/home/services";
import { BuildStack } from "@/components/home/build-stack";
import { Audience } from "@/components/home/audience";
import { Stats } from "@/components/home/stats";
import { Projects } from "@/components/home/projects";
import { Guarantees } from "@/components/home/guarantees";
import { Faq } from "@/components/home/faq";
import { QuoteForm } from "@/components/home/quote-form";

export default function Home() {
  return (
    <main id="continut" tabIndex={-1}>
      <Hero />
      <Ticker />
      <Statement />
      <Services />
      <BuildStack />
      <Audience />
      <Stats />
      <Projects />
      <Guarantees />
      <Faq />
      <QuoteForm />
    </main>
  );
}
