import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="border-t border-ink-borderSoft px-[6vw] pb-[120px] pt-[140px]">
      <Reveal>
        <div className="max-w-[720px]">
          <h2 className="font-display text-[clamp(30px,4.4vw,54px)] font-medium leading-[1.12] text-[#F5F3EE]">
            Every unpaid invoice costs more than money.
            <br />
            <span className="text-ink2">It costs time, momentum and growth.</span>
          </h2>
          <p className="mt-6 max-w-[520px] text-[16.5px] text-ink2">
            Book a Workflow Review with Le Bohlale and discover how your
            finance processes can run themselves.
          </p>
          <div className="mt-10 flex flex-wrap gap-3.5">
            <Button>
              Book Discovery Call <ArrowRight size={16} />
            </Button>
            <Button variant="secondary">Explore More Workflow Demos</Button>
          </div>
        </div>
      </Reveal>
      <div className="mt-24 text-[12.5px] text-[#44464F]">
        Le Bohlale Automation — Business Improvement Through Better Workflows.
      </div>
    </section>
  );
}
