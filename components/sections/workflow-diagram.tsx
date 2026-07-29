import { Reveal, SectionLabel } from "@/components/reveal";
import { WorkflowFlow } from "@/components/gsap/workflow-flow";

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
      <WorkflowFlow nodes={FLOW_NODES} />

      <div className="mt-16">
        <div className="mb-4.5 mb-[18px] text-[13px] text-ink3">Underlying architecture</div>
        <WorkflowFlow nodes={ARCHITECTURE} size="sm" />
      </div>
    </section>
  );
}
