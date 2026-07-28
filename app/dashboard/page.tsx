import type { Metadata } from "next";
import { Dashboard } from "@/components/sections/dashboard";

export const metadata: Metadata = {
  title: "Dashboard — Le Bohlale Automation",
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-ink">
      <Dashboard />
    </main>
  );
}
