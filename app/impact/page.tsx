import type { Metadata } from "next";
import { BusinessImpact } from "@/components/sections/business-impact";
import { Integrations } from "@/components/sections/integrations";
import { FinalCTA } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: "Business impact — Le Bohlale Automation",
};

export default function ImpactPage() {
  return (
    <main className="min-h-screen bg-ink">
      <BusinessImpact />
      <Integrations />
      <div id="book-call">
        <FinalCTA />
      </div>
    </main>
  );
}
