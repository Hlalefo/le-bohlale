import type { Metadata } from "next";
import { Comparison } from "@/components/sections/comparison";
import { WorkflowDiagram } from "@/components/sections/workflow-diagram";
import { Features } from "@/components/sections/features";

export const metadata: Metadata = {
  title: "How it works — Le Bohlale Automation",
};

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-ink">
      <Comparison />
      <WorkflowDiagram />
      <Features />
    </main>
  );
}
