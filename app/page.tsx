import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Explore } from "@/components/sections/explore";
import { Integrations } from "@/components/sections/integrations";
import { Reveal } from "@/components/reveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink">
      <Hero />
      <Stats />
      <Explore />
      <Integrations />
      <section className="border-t border-ink-borderSoft px-[6vw] py-20">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-card border border-ink-border bg-ink-surface px-9 py-9">
            <div>
              <div className="font-display text-[22px] text-[#F5F3EE]">
                Ready to see it running against your own numbers?
              </div>
              <div className="mt-1.5 text-[14px] text-ink2">
                Book a Workflow Review — no obligation, just a conversation.
              </div>
            </div>
            <Link
              href="/impact#book-call"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-gold px-6 py-3.5 text-[14.5px] font-medium text-gold-foreground hover:brightness-110"
            >
              Book Discovery Call <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
