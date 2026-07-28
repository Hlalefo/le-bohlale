import { Plug } from "lucide-react";
import { Reveal } from "@/components/reveal";

const INTEGRATIONS = ["Resend", "Twilio", "n8n", "QuickBooks", "Xero", "Supabase", "Stripe"];

export function Integrations() {
  return (
    <section className="border-t border-ink-borderSoft px-[6vw] py-16">
      <Reveal>
        <div className="mb-5 flex items-center gap-2">
          <Plug size={14} className="text-ink3" />
          <span className="text-[12.5px] text-ink3">
            Connects to the tools already running your business
          </span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {INTEGRATIONS.map((n) => (
            <span key={n} className="rounded-full border border-ink-border px-4 py-2 text-[13px] text-ink2">
              {n}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
