import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-ink-borderSoft px-[6vw] py-14">
      <div className="flex flex-wrap items-start justify-between gap-10">
        <div>
          <div className="font-display text-[16px] text-[#F5F3EE]">Le Bohlale Automation</div>
          <div className="mt-2 max-w-[320px] text-[13px] text-ink3">
            Business Improvement Through Better Workflows.
          </div>
        </div>

        <div className="flex flex-wrap gap-10">
          <div>
            <div className="mb-3 text-[12px] uppercase tracking-[0.08em] text-ink3">Explore</div>
            <div className="flex flex-col gap-2 text-[13.5px] text-ink2">
              <Link href="/how-it-works" className="hover:text-[#F5F3EE]">How it works</Link>
              <Link href="/demo" className="hover:text-[#F5F3EE]">Try the demo</Link>
              <Link href="/dashboard" className="hover:text-[#F5F3EE]">Dashboard</Link>
              <Link href="/impact" className="hover:text-[#F5F3EE]">Business impact</Link>
            </div>
          </div>
          <div>
            <div className="mb-3 text-[12px] uppercase tracking-[0.08em] text-ink3">Next step</div>
            <Link
              href="/impact#book-call"
              className="inline-flex items-center gap-1.5 text-[13.5px] text-gold hover:underline"
            >
              Book a Workflow Review <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-12 text-[12px] text-[#44464F]">
        This is an interactive sales demonstration, not accounting software. All data shown is mocked.
      </div>
    </footer>
  );
}
