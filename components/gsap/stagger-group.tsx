"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Staggers its direct children in on scroll using GSAP + ScrollTrigger.
 * Restrained motion (8px lift, quick stagger) — built for corporate/dense
 * layouts like the workflow chain and stat/feature grids.
 */
export function StaggerGroup({
  children,
  className,
  selector = ":scope > *",
  y = 14,
  stagger = 0.06,
  start = "top 82%",
}: {
  children: ReactNode;
  className?: string;
  selector?: string;
  y?: number;
  stagger?: number;
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll(selector);
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [selector, y, stagger, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
