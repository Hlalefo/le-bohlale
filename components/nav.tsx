"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

const LINKS = [
  { href: "/", label: "Overview" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/demo", label: "Try the demo" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/impact", label: "Impact" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-30 bg-ink/85 backdrop-blur">
      <div className="flex items-center justify-between px-[6vw] py-[16px]">
        <Link href="/" className="font-display text-[17px] text-[#F5F3EE]">
          Le Bohlale
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-md px-3.5 py-2 text-[13.5px] transition-colors ${
                  active ? "bg-ink-raised text-[#F5F3EE]" : "text-ink2 hover:text-[#F5F3EE]"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/impact#book-call"
          className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-4 py-2.5 text-[13.5px] font-medium text-gold-foreground hover:brightness-110"
        >
          Book Discovery Call <ArrowRight size={14} />
        </Link>
      </div>

      <div className="flex gap-1 overflow-x-auto px-[6vw] pb-3 md:hidden">
        {LINKS.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] ${
                active ? "bg-ink-raised text-[#F5F3EE]" : "text-ink2"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
