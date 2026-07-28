"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Mail,
  Bell,
  MessageCircle,
  Receipt,
  Send,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { EmailPreview } from "@/components/email-preview";
import { WhatsAppPreview } from "@/components/whatsapp-preview";
import { Confetti } from "@/components/confetti";
import { sendEmail } from "@/lib/integrations/resend";
import { sendWhatsApp } from "@/lib/integrations/twilio";
import { triggerWorkflow } from "@/lib/integrations/n8n";
import { collectPayment } from "@/lib/integrations/stripe";
import { updateInvoiceStatus } from "@/lib/integrations/supabase";
import { syncInvoiceToQuickBooks } from "@/lib/integrations/quickbooks";

type Status = "draft" | "sent" | "reminded" | "escalated" | "paid";

const STAMP: Record<Status, { color: string; label: string }> = {
  draft: { color: "#8B8D97", label: "Draft" },
  sent: { color: "#F0B429", label: "Sent" },
  reminded: { color: "#F0B429", label: "Pending" },
  escalated: { color: "#EF6461", label: "Overdue" },
  paid: { color: "#34D399", label: "Paid" },
};

export function InteractiveDemo() {
  const [step, setStep] = useState(0); // 0 form, 1 sent, 2 reminded, 3 escalated, 4 paid
  const [created, setCreated] = useState(false);
  const [busy, setBusy] = useState(false);
  const [invoice, setInvoice] = useState({
    company: "Le Bohlale Client Co.",
    client: "Kagiso Fittings",
    email: "accounts@kagisofittings.co.za",
    number: "INV-1024",
    amount: "14 500",
    due: "2026-08-09",
    description: "Site electrical supplies — August order",
  });

  const status: Status = (["draft", "sent", "reminded", "escalated", "paid"] as Status[])[step];

  const handleCreate = () => setCreated(true);

  const advance = async () => {
    if (busy || step >= 4) return;
    setBusy(true);
    await triggerWorkflow({ workflowId: "invoice-followup", invoiceId: invoice.number, event: "invoice.created" });

    if (step === 0) {
      await sendEmail({
        to: invoice.email,
        subject: `Invoice ${invoice.number} from ${invoice.company}`,
        template: "invoice",
        data: { amount: invoice.amount },
      });
    } else if (step === 1) {
      await sendEmail({
        to: invoice.email,
        subject: `Reminder: ${invoice.number} is due`,
        template: "reminder",
        data: { amount: invoice.amount },
      });
    } else if (step === 2) {
      await sendWhatsApp({
        to: invoice.email,
        message: `Hi ${invoice.client.split(" ")[0]}, ${invoice.number} for R${invoice.amount} is still outstanding. Reply here if you need the invoice resent.`,
      });
    } else if (step === 3) {
      await collectPayment({ invoiceNumber: invoice.number, amount: Number(invoice.amount.replace(/\s/g, "")) });
      await updateInvoiceStatus(invoice.number, "paid");
      await syncInvoiceToQuickBooks({
        invoiceNumber: invoice.number,
        amount: Number(invoice.amount.replace(/\s/g, "")),
        status: "paid",
      });
      await sendEmail({
        to: invoice.email,
        subject: `Receipt for ${invoice.number}`,
        template: "receipt",
        data: { amount: invoice.amount },
      });
    }

    setStep((s) => Math.min(s + 1, 4));
    setBusy(false);
  };

  const reset = () => {
    setStep(0);
    setCreated(false);
  };

  const timeline = [
    { icon: FileText, label: "Invoice created", detail: `${invoice.number} logged automatically`, active: created },
    { icon: Mail, label: "Day 1 — invoice sent", detail: `Delivered to ${invoice.email}`, active: step >= 1 },
    { icon: Bell, label: "Day 7 — still unpaid", detail: "Reminder email sent automatically", active: step >= 2 },
    { icon: MessageCircle, label: "Day 14 — still unpaid", detail: "WhatsApp reminder sent, manager notified", active: step >= 3 },
    { icon: Receipt, label: "Paid", detail: "Receipt and confirmation email generated", active: step >= 4 },
  ];

  const nextLabel = ["Send Invoice", "Advance to day 7", "Advance to day 14", "Mark as paid"][step] ?? "Done";

  return (
    <section id="demo" className="border-t border-ink-borderSoft px-[6vw] py-24">
      <Reveal>
        <SectionLabel>Interactive demo</SectionLabel>
        <h2 className="mb-3 max-w-[620px] font-display text-[clamp(28px,3.4vw,42px)] text-[#F5F3EE]">
          Run one invoice through the workflow yourself.
        </h2>
        <p className="mb-12 max-w-[560px] text-[15.5px] text-ink2">
          Create one real invoice below, then step it forward day by day and
          watch the workflow act on your behalf — no spreadsheets, no manual
          follow-up.
        </p>
      </Reveal>

      <div className="flex flex-wrap items-start gap-7">
        <Reveal delay={0.05}>
          <div className="relative w-[360px] rounded-card border border-ink-border bg-ink-raised p-6">
            {step === 4 && <Confetti />}
            <div className="mb-5 flex items-center justify-between">
              <div className="font-mono text-xs text-ink2">{invoice.number}</div>
              <motion.div
                key={status}
                initial={{ scale: 1.25, opacity: 0, rotate: -8 }}
                animate={{ scale: 1, opacity: 1, rotate: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="inline-flex items-center gap-1.5 rounded-md border-[1.5px] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em]"
                style={{ color: STAMP[status].color, borderColor: STAMP[status].color }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: STAMP[status].color }} />
                {STAMP[status].label}
              </motion.div>
            </div>

            {!created ? (
              <div className="flex flex-col gap-3">
                {(
                  [
                    ["company", "Company"],
                    ["client", "Client"],
                    ["email", "Client email"],
                    ["amount", "Amount (ZAR)"],
                    ["due", "Due date"],
                    ["description", "Description"],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="text-xs text-ink2">
                    {label}
                    <input
                      value={invoice[key]}
                      onChange={(e) => setInvoice({ ...invoice, [key]: e.target.value })}
                      type={key === "due" ? "date" : "text"}
                      className="mt-1.5 block w-full rounded-md border border-ink-border bg-ink px-2.5 py-2 text-[13.5px] text-[#F5F3EE] outline-none focus:border-gold"
                    />
                  </label>
                ))}
                <Button onClick={handleCreate} size="sm" className="mt-2 h-11">
                  <Send size={15} /> Create Invoice
                </Button>
              </div>
            ) : (
              <div>
                <div className="font-display text-[30px] text-[#F5F3EE]">R {invoice.amount}</div>
                <div className="mt-1 text-[13.5px] text-[#B7B9C2]">{invoice.client}</div>
                <div className="mt-2.5 text-[12.5px] leading-relaxed text-ink3">
                  {invoice.description}
                  <br />
                  Due {invoice.due}
                </div>
                <div className="mt-4 border-t border-ink-border pt-4">
                  <Button
                    onClick={advance}
                    disabled={busy || step >= 4}
                    className="h-11 w-full"
                    variant={step >= 4 ? "secondary" : "primary"}
                  >
                    {busy ? (
                      <>
                        <Clock size={15} className="animate-spin" /> Processing…
                      </>
                    ) : step >= 4 ? (
                      "Workflow complete"
                    ) : (
                      nextLabel
                    )}
                  </Button>
                  {step >= 4 && (
                    <button
                      onClick={reset}
                      className="mt-2.5 w-full rounded-lg border border-ink-border py-2.5 text-[13px] text-ink2 hover:text-[#F5F3EE]"
                    >
                      Run another invoice
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="min-w-[320px] flex-1">
            <div className="flex flex-col">
              {timeline.map((t, i) => (
                <div key={t.label} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors"
                      style={{
                        background: t.active ? "#1B2A22" : "#171A21",
                        borderColor: t.active ? "#34D399" : "#262B36",
                      }}
                    >
                      <t.icon size={16} color={t.active ? "#34D399" : "#5B5D66"} />
                    </div>
                    {i < timeline.length - 1 && (
                      <div
                        className="min-h-[34px] w-[1.5px] flex-1"
                        style={{ background: t.active ? "#2E4438" : "#1E222C" }}
                      />
                    )}
                  </div>
                  <div className="pb-7 pt-1.5">
                    <div
                      className="text-[14.5px] font-medium"
                      style={{ color: t.active ? "#F5F3EE" : "#5B5D66" }}
                    >
                      {t.label}
                    </div>
                    <div className="mt-0.5 text-[13px]" style={{ color: t.active ? "#8B8D97" : "#44464F" }}>
                      {t.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 2 && (
                <EmailPreview
                  to={invoice.email}
                  subject={`Reminder: ${invoice.number} is due`}
                  body={`Hi ${invoice.client}, this is a friendly reminder that ${invoice.number} for R${invoice.amount} is now 7 days overdue. You can pay securely using the link in your original invoice.`}
                />
              )}
              {step === 3 && (
                <div className="flex flex-col gap-3">
                  <WhatsAppPreview
                    to={invoice.email}
                    message={`Hi, just a nudge — ${invoice.number} (R${invoice.amount}) is now 14 days overdue.`}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 rounded-xl border border-[#3A2E1A] bg-[#1F1810] px-4 py-3"
                  >
                    <Bell size={16} className="text-pending" />
                    <div className="text-[13px] text-[#D3D4DA]">
                      Manager notified: "{invoice.number} has not been paid."
                    </div>
                  </motion.div>
                </div>
              )}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 rounded-xl border border-[#22322A] bg-[#171C22] px-5 py-4.5"
                >
                  <CheckCircle2 size={18} className="text-success" />
                  <div className="text-[13.5px] text-[#D3D4DA]">
                    R {invoice.amount} collected — receipt generated, dashboard updated, zero manual follow-up.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
