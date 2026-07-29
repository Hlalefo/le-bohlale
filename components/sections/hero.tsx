import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { HeroOrb } from "@/components/three/hero-orb-loader";

export function Hero() {
  return (
    <section className="relative flex min-h-[80vh] flex-col justify-center overflow-hidden px-[6vw]">
      <HeroOrb />
      <div className="relative max-w-[880px]">
        <Reveal>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-ink-border px-[14px] py-[6px] font-mono text-xs uppercase tracking-[0.14em] text-ink2">
            {/* <span className="h-1.5 w-1.5 rounded-full bg-success" /> */}
            Le Bohlale Automation
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display text-[clamp(40px,6.4vw,80px)] font-medium leading-[1.04] tracking-tight text-[#F5F3EE]">
            Stop Chasing Unpaid Invoices.
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-7 max-w-[620px] text-[19px] leading-relaxed text-[#B7B9C2]">
            See how invoice reminders, payment tracking, overdue escalation and
            reporting can happen automatically — without spreadsheets or manual
            follow-ups.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-11 flex flex-wrap gap-3.5">
            <Link
              href="/demo"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-lg bg-gold px-7 text-[15px] font-medium text-gold-foreground hover:brightness-110 active:scale-[0.98]"
            >
              Try Interactive Workflow <ArrowRight size={16} />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-lg border border-ink-border px-7 text-[15px] font-medium text-[#F5F3EE] hover:bg-ink-raised active:scale-[0.98]"
            >
              See How It Works
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
