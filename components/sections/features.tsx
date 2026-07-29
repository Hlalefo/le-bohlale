import { LayoutDashboard, Bell, Sparkles, Wallet, AlertTriangle, BarChart3 } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { TiltCard } from "@/components/gsap/tilt-card";

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Invoice Dashboard",
    desc: "Real-time payment status across every client, in one view.",
  },
  {
    icon: Bell,
    title: "Automatic Reminder Engine",
    desc: "Scheduled email and WhatsApp reminders, sent without anyone typing them.",
  },
  {
    icon: Sparkles,
    title: "AI Priority Detection",
    desc: "Detects invoices likely to become overdue before they do.",
  },
  {
    icon: Wallet,
    title: "Cash Flow Dashboard",
    desc: "Upcoming income projections, based on what's actually outstanding.",
  },
  {
    icon: AlertTriangle,
    title: "Manager Notifications",
    desc: "Escalates to a person only when the workflow actually needs one.",
  },
  {
    icon: BarChart3,
    title: "Reporting",
    desc: "Average payment days, late-payer analysis, collection rate.",
  },
];

export function Features() {
  return (
    <section className="border-t border-ink-borderSoft px-[6vw] py-24">
      <Reveal>
        <SectionLabel>The system</SectionLabel>
        <h2 className="mb-12 max-w-[560px] font-display text-[clamp(28px,3.4vw,42px)] text-[#F5F3EE]">
          Six parts. One quiet workflow.
        </h2>
      </Reveal>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-px border border-ink-borderSoft bg-ink-borderSoft">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.04}>
            <TiltCard className="h-full bg-ink px-7 py-8" max={4}>
              <f.icon size={20} className="text-gold" strokeWidth={1.6} />
              <div className="mt-4.5 mt-[18px] text-[16px] font-medium text-[#F5F3EE]">{f.title}</div>
              <div className="mt-2 text-sm leading-relaxed text-ink2">{f.desc}</div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
