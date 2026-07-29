"use client";

import { useLayoutEffect, useRef } from "react";
import { ChevronRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Renders a chain of step nodes whose cards and connecting chevrons
 * animate in sequence as the section scrolls into view. Replaces a
 * static Reveal wrapper with a proper timeline for the site's key
 * "one path, nine steps" moment.
 */
export function WorkflowFlow({ nodes, size = "md" }: { nodes: string[]; size?: "md" | "sm" }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const cards = el.querySelectorAll<HTMLElement>("[data-flow-card]");
    const chevrons = el.querySelectorAll<HTMLElement>("[data-flow-chevron]");

    const ctx = gsap.context(() => {
      gsap.set(cards, { opacity: 0, y: 10, scale: 0.96 });
      gsap.set(chevrons, { opacity: 0, x: -4 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
      });

      cards.forEach((card, i) => {
        tl.to(
          card,
          { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power2.out" },
          i * 0.09
        );
        const chevron = chevrons[i];
        if (chevron) {
          tl.to(
            chevron,
            { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" },
            i * 0.09 + 0.2
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, [nodes]);

  const cardClass =
    size === "md"
      ? "whitespace-nowrap rounded-lg border border-ink-border bg-ink-raised px-4 py-3 text-[13.5px] text-[#D3D4DA]"
      : "rounded-lg border border-ink-border px-3.5 py-2.5 font-mono text-[12.5px] text-ink2";

  return (
    <div ref={ref} className="flex flex-wrap items-center gap-0">
      {nodes.map((n, i) => (
        <div key={n} className="flex items-center">
          <div data-flow-card className={cardClass}>
            {n}
          </div>
          {i < nodes.length - 1 && (
            <ChevronRight
              data-flow-chevron
              size={size === "md" ? 16 : 14}
              className={`mx-1.5 flex-shrink-0 ${size === "md" ? "text-[#3A3D48]" : "text-[#2E323C]"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
