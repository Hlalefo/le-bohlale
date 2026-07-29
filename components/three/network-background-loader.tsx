"use client";

import dynamic from "next/dynamic";

export const NetworkBackground = dynamic(
  () => import("./network-background").then((m) => m.NetworkBackground),
  { ssr: false }
);
