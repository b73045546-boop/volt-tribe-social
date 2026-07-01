import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/ev/site-header";
import { Hero } from "@/components/ev/hero";
import { Features } from "@/components/ev/features";
import { CostCalculator } from "@/components/ev/cost-calculator";
import { RangeChargeCalculator } from "@/components/ev/range-charge-calculator";
import { Blog } from "@/components/ev/blog";
import { SiteFooter } from "@/components/ev/site-footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <Features />
      <CostCalculator />
      <RangeChargeCalculator />
      <Blog />
      <SiteFooter />
    </main>
  );
}
