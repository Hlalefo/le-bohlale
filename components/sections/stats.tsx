"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { statHighlights } from "@/lib/mock-data";
import { StaggerGroup } from "@/components/gsap/stagger-group";

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let raf: number;
    const step = (t: number) => {
      if (start === null) start = t;
      const progress = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return [ref, value] as const;
}

function StatCard({ stat }: { stat: (typeof statHighlights)[number] }) {
  const [ref, value] = useCountUp(stat.value);
  return (
    <div ref={ref} className="border-l border-ink-border pl-5">
      <div className="font-display text-[44px] text-[#F5F3EE]">
        {Math.round(value)}
        {stat.suffix}
      </div>
      <div className="mt-2 max-w-[160px] text-[13.5px] text-ink2">{stat.label}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="border-t border-ink-borderSoft px-[6vw] py-20">
      <StaggerGroup className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-8">
        {statHighlights.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </StaggerGroup>
    </section>
  );
}
