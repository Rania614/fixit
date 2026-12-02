import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyUs } from "@/components/home/WhyUs";
import { CoverageSection } from "@/components/home/CoverageSection";
import { PricingTable } from "@/components/home/PricingTable";
import { CtaBanner } from "@/components/home/CtaBanner";

/** Home page — composed of presentation sections; data lives in src/data. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <HowItWorks />
      <WhyUs />
      <CoverageSection />
      <PricingTable />
      <CtaBanner />
    </>
  );
}
