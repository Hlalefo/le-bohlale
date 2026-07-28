"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function WhatsAppPreview({ to, message }: { to: string; message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-[#22322A] bg-[#141B17] p-4"
    >
      <div className="mb-3 flex items-center gap-2 text-[#7FA592]">
        <MessageCircle size={14} />
        <span className="text-[11px] uppercase tracking-[0.08em]">WhatsApp preview</span>
      </div>
      <div className="text-[12.5px] text-[#7FA592]">To: {to}</div>
      <div className="mt-2 inline-block rounded-lg rounded-tl-none bg-[#1B2A22] px-3 py-2 text-[13px] text-[#D3D4DA]">
        {message}
      </div>
    </motion.div>
  );
}
