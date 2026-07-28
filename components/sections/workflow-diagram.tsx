import { ChevronRight } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";

const FLOW_NODES = [
  "Invoice Created",
  "Email Sent",
  "Waiting",
  "Reminder",
  "WhatsApp",
  "Manager Alert",
  "Payment",
  "Receipt",
  "Completed",
];

const ARCHITECTURE = [
  "Email Service",
  "Workflow Engine",
  "Invoice Database",
  "Notification Service",
  "Dashboard",
];

export function WorkflowDiagram() {
  return (
    <section id="workflow" className="border-t border-ink-borderSoft px-[6vw] py-24">
      <Reveal>
        <SectionLabel>The workflow</SectionLabel>
        <h2 className="mb-11 max-w-[560px] font-display text-[clamp(28px,3.4vw,42px)] text-[#F5F3EE]">
          One path, nine automatic steps.
        </h2>
      </Reveal>
      <Reveal delay={0.06}>
        <div className="flex flex-wrap items-center gap-0">
          {FLOW_NODES.map((n, i) => (
            <div key={n} className="flex items-center">
              <div className="whitespace-nowrap rounded-lg border border-ink-border bg-ink-raised px-4 py-3 text-[13.5px] text-[#D3D4DA]">
                {n}
              </div>
              {i < FLOW_NODES.length - 1 && (
                <ChevronRight size={16} className="mx-1.5 flex-shrink-0 text-[#3A3D48]" />
              )}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.14}>
        <div className="mt-16">
          <div className="mb-4.5 mb-[18px] text-[13px] text-ink3">Underlying architecture</div>
          <div className="flex flex-wrap items-center gap-0">
            {ARCHITECTURE.map((n, i) => (
              <div key={n} className="flex items-center">
                <div className="rounded-lg border border-ink-border px-3.5 py-2.5 font-mono text-[12.5px] text-ink2">
                  {n}
                </div>
                {i < ARCHITECTURE.length - 1 && (
                  <ChevronRight size={14} className="mx-1.5 text-[#2E323C]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
