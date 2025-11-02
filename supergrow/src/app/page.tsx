import { BackgroundCanvas } from "@/components/background-canvas";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { SocialProof } from "@/components/social-proof";
import { Features } from "@/components/features";
import { GrowthMetrics } from "@/components/growth-metrics";
import { DemoReel } from "@/components/demo-reel";
import { Testimonials } from "@/components/testimonials";
import { Pricing } from "@/components/pricing";
import { CtaBanner } from "@/components/cta-banner";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <BackgroundCanvas />
      <Navbar />
      <main className="relative flex flex-col gap-8">
        <Hero />
        <SocialProof />
        <Features />
        <GrowthMetrics />
        <DemoReel />
        <Testimonials />
        <Pricing />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
