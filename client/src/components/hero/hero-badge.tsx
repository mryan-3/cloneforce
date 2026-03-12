"use client";

import { motion } from "framer-motion";

export function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="mb-8 flex items-center gap-2 border border-lime/20 bg-lime/5 px-4 py-1.5"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-pulse-ring bg-lime" />
        <span className="relative inline-flex h-2 w-2 bg-lime" />
      </span>
      <span className="font-[family-name:var(--font-body)] text-xs font-medium tracking-widest text-lime uppercase">
        Now in Private Beta
      </span>
    </motion.div>
  );
}
