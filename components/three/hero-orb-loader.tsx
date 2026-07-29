"use client";

import dynamic from "next/dynamic";

export const HeroOrb = dynamic(() => import("./hero-orb").then((m) => m.HeroOrb), {
  ssr: false,
});
