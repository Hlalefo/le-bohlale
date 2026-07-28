import { Reveal, SectionLabel } from "@/components/reveal";

const CURRENT_STEPS = [
  "Invoice sent",
  "Wait",
  "No payment",
  "Employee checks spreadsheet",
  "Reminder email",
  "Phone call",
  "Reminder again",
  "Manager follows up",
  "Payment finally received",
];

const FUTURE_STEPS = [
  "Invoice created",
  "Automatic email",
  "Reminder — day 3",
  "Reminder — day 7",
  "WhatsApp reminder",
  "Manager notified",
  "Dashboard updated",
  "Paid",
];

function ProcessColumn({
  title,
  steps,
  future,
  metrics,
}: {
  title: string;
  steps: string[];
  future?: boolean;
  metrics: { label: string; value: string }[];
}) {
  const accent = future ? "text-success" : "text-ink2";
  const dot = future ? "bg-success" : "bg-ink2";
  return (
    <div
      className={`min-w-[280px] flex-1 rounded-card border p-7 pb-8 ${
        future ? "border-[#22322A] bg-[#171C22]" : "border-ink-border bg-[#171519]"
      }`}
    >
      <div className={`mb-5 font-mono text-xs uppercase tracking-[0.1em] ${accent}`}>{title}</div>
      <div>
        {steps.map((s, i) => (
          <div key={s} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div className={`mt-1.5 h-[7px] w-[7px] flex-shrink-0 rounded-full ${dot}`} />
              {i < steps.length - 1 && <div className="min-h-[22px] w-px flex-1 bg-ink-border" />}
            </div>
            <div className="pb-3.5 text-[14.5px] text-[#D3D4DA]">{s}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-5">
        {metrics.map((m) => (
          <div key={m.label}>
            <div className={`font-display text-[26px] ${future ? "text-success" : "text-[#F5F3EE]"}`}>
              {m.value}
            </div>
            <div className="text-xs text-ink2">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Comparison() {
  return (
    <section className="border-t border-ink-borderSoft px-[6vw] py-24">
      <Reveal>
        <SectionLabel>Current vs future</SectionLabel>
        <h2 className="mb-10 max-w-[640px] font-display text-[clamp(28px,3.4vw,42px)] text-[#F5F3EE]">
          The same invoice, two very different journeys.
        </h2>
      </Reveal>
      <div className="flex flex-wrap gap-6">
        <Reveal delay={0.05}>
          <ProcessColumn
            title="Current process"
            steps={CURRENT_STEPS}
            metrics={[
              { label: "days average", value: "18" },
              { label: "manual follow-ups", value: "12" },
              { label: "spreadsheets", value: "Multiple" },
            ]}
          />
        </Reveal>
        <Reveal delay={0.15}>
          <ProcessColumn
            title="Le Bohlale workflow"
            steps={FUTURE_STEPS}
            future
            metrics={[
              { label: "days average", value: "6" },
              { label: "manual work", value: "0" },
              { label: "tracked", value: "100%" },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}
