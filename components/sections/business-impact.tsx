import { CheckCircle2, TrendingDown, TrendingUp } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { businessImpact } from "@/lib/mock-data";
import { TiltCard } from "@/components/gsap/tilt-card";

const VALUE_POINTS = [
  "Reduce admin time",
  "Improve cash flow",
  "Never forget follow-ups",
  "Professional communication",
  "Increase collections",
  "Better customer experience",
];

export function BusinessImpact() {
  const { before, after, adminHoursSaved } = businessImpact;
  return (
    <section id="impact" className="border-t border-ink-borderSoft px-[6vw] py-24">
      <div className="flex flex-wrap gap-14">
        <Reveal>
          <div className="max-w-[380px]">
            <SectionLabel>Business impact</SectionLabel>
            <h2 className="font-display text-[clamp(28px,3.2vw,40px)] text-[#F5F3EE]">
              Before and after Le Bohlale.
            </h2>
            <div className="mt-8 flex flex-col gap-3">
              {VALUE_POINTS.map((p) => (
                <div key={p} className="flex items-center gap-2.5 text-[14.5px] text-[#D3D4DA]">
                  <CheckCircle2 size={15} className="text-success" /> {p}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-xl border border-[#22322A] bg-[#141B17] px-5 py-4">
              <div className="font-display text-[28px] text-success">{adminHoursSaved} hours/month</div>
              <div className="mt-1 text-[12.5px] text-[#7FA592]">Estimated admin time saved</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex min-w-[300px] flex-1 gap-5">
            <TiltCard max={3} className="flex-1 rounded-card border border-ink-border p-6">
              <div className="mb-4 flex items-center gap-1.5 text-xs text-ink2">
                <TrendingDown size={14} /> Before
              </div>
              {[
                ["Collection time", before.collectionTime],
                ["Manual reminders", before.manualReminders],
                ["Outstanding invoices", before.outstandingInvoices],
                ["Cash flow visibility", before.cashFlowVisibility],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-t border-ink-borderSoft py-2.5 text-[13.5px]">
                  <span className="text-ink2">{k}</span>
                  <span className="font-mono text-[#D3D4DA]">{v}</span>
                </div>
              ))}
            </TiltCard>
            <TiltCard max={3} className="flex-1 rounded-card border border-[#22322A] bg-[#141B17] p-6">
              <div className="mb-4 flex items-center gap-1.5 text-xs text-success">
                <TrendingUp size={14} /> After
              </div>
              {[
                ["Collection time", after.collectionTime],
                ["Manual reminders", after.manualReminders],
                ["Outstanding invoices", after.outstandingInvoices],
                ["Cash flow visibility", after.cashFlowVisibility],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-t border-[#1E2A22] py-2.5 text-[13.5px]">
                  <span className="text-[#7FA592]">{k}</span>
                  <span className="font-mono text-[#F5F3EE]">{v}</span>
                </div>
              ))}
            </TiltCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
