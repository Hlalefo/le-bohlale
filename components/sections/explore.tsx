import Link from "next/link";
import { ArrowRight, GitCompare, PlaySquare, LayoutDashboard, TrendingUp } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";

const DESTINATIONS = [
  {
    href: "/how-it-works",
    icon: GitCompare,
    title: "How it works",
    desc: "The manual process next to the automated one, step by step.",
  },
  {
    href: "/demo",
    icon: PlaySquare,
    title: "Try the interactive demo",
    desc: "Create a real invoice and run it through the workflow yourself.",
  },
  {
    href: "/dashboard",
    icon: LayoutDashboard,
    title: "See the dashboard",
    desc: "The executive view a manager checks each morning.",
  },
  {
    href: "/impact",
    icon: TrendingUp,
    title: "Business impact",
    desc: "Before and after, in hours saved and days collected.",
  },
];

export function Explore() {
  return (
    <section className="border-t border-ink-borderSoft px-[6vw] py-24">
      <Reveal>
        <SectionLabel>Where to start</SectionLabel>
        <h2 className="mb-12 max-w-[560px] font-display text-[clamp(26px,3vw,38px)] text-[#F5F3EE]">
          Four ways to see it for yourself.
        </h2>
      </Reveal>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
        {DESTINATIONS.map((d, i) => (
          <Reveal key={d.href} delay={i * 0.05}>
            <Link
              href={d.href}
              className="group flex h-full flex-col justify-between rounded-card border border-ink-border bg-ink-surface p-7 transition-colors hover:border-[#3A3F4C]"
            >
              <div>
                <d.icon size={20} className="text-gold" strokeWidth={1.6} />
                <div className="mt-5 text-[16px] font-medium text-[#F5F3EE]">{d.title}</div>
                <div className="mt-2 text-sm leading-relaxed text-ink2">{d.desc}</div>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-[13px] text-ink3 group-hover:text-gold">
                Open <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
