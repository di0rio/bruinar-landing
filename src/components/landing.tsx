import { Bento } from "@/components/bento";
import { Cost } from "@/components/cost";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Nav } from "@/components/nav";
import { ReviewDemo } from "@/components/review-demo";
import {
  Compare,
  FinalCta,
  Footer,
  Install,
  Roadmap,
} from "@/components/sections";
import { I18nProvider } from "@/i18n/context";
import type { Dict, Lang } from "@/i18n/types";

export function Landing({ dict, lang }: { dict: Dict; lang: Lang }) {
  return (
    <I18nProvider dict={dict} lang={lang}>
      <Nav />
      <main>
        <div className="mx-auto max-w-[1200px] overflow-x-clip border-x border-line">
          <Hero />
          <ReviewDemo />
        </div>
        <Bento />
        <Cost />
        <HowItWorks />
        <Compare />
        <Install />
        <Roadmap />
        <FinalCta />
      </main>
      <Footer />
    </I18nProvider>
  );
}
