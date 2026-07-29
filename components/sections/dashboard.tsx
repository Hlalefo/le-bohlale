import { Reveal, SectionLabel } from "@/components/reveal";
import { dashboardMetrics, mockInvoices } from "@/lib/mock-data";
import { StaggerGroup } from "@/components/gsap/stagger-group";
import { TiltCard } from "@/components/gsap/tilt-card";

const STATUS_LABEL: Record<string, string> = {
  draft: "Draft",
  sent: "Pending",
  reminded: "Pending",
  escalated: "Overdue",
  paid: "Paid",
};

const STATUS_COLOR: Record<string, string> = {
  Paid: "#34D399",
  Pending: "#F0B429",
  Overdue: "#EF6461",
  Draft: "#8B8D97",
};

function formatZAR(n: number) {
  return `R ${n.toLocaleString("en-ZA")}`;
}

export function Dashboard() {
  const metrics = [
    { label: "Invoices Sent", value: dashboardMetrics.invoicesSent.toString(), tone: "neutral" },
    { label: "Paid", value: dashboardMetrics.paid.toString(), tone: "success" },
    { label: "Overdue", value: dashboardMetrics.overdue.toString(), tone: "danger" },
    { label: "Collected This Month", value: formatZAR(dashboardMetrics.collectedThisMonth), tone: "neutral" },
    { label: "Avg. Days To Pay", value: dashboardMetrics.avgDaysToPay.toString(), tone: "neutral" },
    { label: "Cash Expected This Week", value: formatZAR(dashboardMetrics.cashExpectedThisWeek), tone: "neutral" },
    { label: "Outstanding Balance", value: formatZAR(dashboardMetrics.outstandingBalance), tone: "neutral" },
  ];

  return (
    <section id="dashboard" className="border-t border-ink-borderSoft px-[6vw] py-24">
      <Reveal>
        <SectionLabel>Admin dashboard</SectionLabel>
        <h2 className="mb-10 max-w-[560px] font-display text-[clamp(28px,3.4vw,42px)] text-[#F5F3EE]">
          Everything a manager needs, at a glance.
        </h2>
      </Reveal>

      <StaggerGroup className="mb-9 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5" y={10}>
        {metrics.map((m) => (
          <TiltCard
            key={m.label}
            max={3}
            className="rounded-xl border border-ink-border bg-ink-raised px-4.5 py-4.5 p-[18px]"
          >
            <div className="mb-2 text-xs text-ink2">{m.label}</div>
            <div
              className="font-mono text-[21px]"
              style={{
                color: m.tone === "success" ? "#34D399" : m.tone === "danger" ? "#EF6461" : "#F5F3EE",
              }}
            >
              {m.value}
            </div>
          </TiltCard>
        ))}
      </StaggerGroup>

      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-xl border border-ink-border">
          <table className="w-full border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-ink-raised">
                {["Customer", "Amount", "Status", "Due Date", "Reminder Sent", "Actions"].map((h) => (
                  <th key={h} className="px-[18px] py-3 text-left text-xs font-medium text-ink2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockInvoices.map((r) => {
                const label = STATUS_LABEL[r.status];
                return (
                  <tr key={r.id} className="border-t border-ink-borderSoft">
                    <td className="px-[18px] py-3.5 text-[#F5F3EE]">{r.client}</td>
                    <td className="px-[18px] py-3.5 font-mono text-[#D3D4DA]">{formatZAR(r.amount)}</td>
                    <td className="px-[18px] py-3.5">
                      <span className="font-mono text-[12.5px]" style={{ color: STATUS_COLOR[label] }}>
                        {label}
                      </span>
                    </td>
                    <td className="px-[18px] py-3.5 text-ink2">{r.dueDate}</td>
                    <td className="px-[18px] py-3.5 text-ink2">{r.reminderSent}</td>
                    <td className="px-[18px] py-3.5 text-ink2">
                      <button className="text-gold hover:underline">Review</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}
