import { Nav } from "../components/nav/nav";
import { Hero } from "../components/hero/hero";
import { Marquee } from "../components/marquee";
import { HowItWorks } from "../components/how-it-works";
import { Features } from "../components/features";
import { UseCases } from "../components/use-cases";
import { SocialProof } from "../components/social-proof";
import { Pricing } from "../components/pricing/pricing";
import { FAQ } from "../components/faq";
import { CTA } from "../components/cta";
import { Footer } from "../components/footer/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Nav />
      <Hero />
      <Marquee />
      <HowItWorks />
      <Features />
      <UseCases />
      <SocialProof />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
