import type { Metadata } from "next";
import { InteractiveDemo } from "@/components/sections/interactive-demo";

export const metadata: Metadata = {
  title: "Try the demo — Le Bohlale Automation",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-ink">
      <InteractiveDemo />
    </main>
  );
}
