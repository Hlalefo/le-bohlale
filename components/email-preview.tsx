"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export function EmailPreview({
  to,
  subject,
  body,
}: {
  to: string;
  subject: string;
  body: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-ink-border bg-ink-raised p-4"
    >
      <div className="mb-3 flex items-center gap-2 text-ink3">
        <Mail size={14} />
        <span className="text-[11px] uppercase tracking-[0.08em]">Email preview</span>
      </div>
      <div className="text-[12.5px] text-ink2">To: {to}</div>
      <div className="mt-1 text-[13.5px] font-medium text-[#F5F3EE]">{subject}</div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-ink2">{body}</p>
    </motion.div>
  );
}
