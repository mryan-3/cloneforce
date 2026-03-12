"use client";

import { motion } from "framer-motion";

const STats = [
  { value: "2,400+", label: "AI Agents Deployed" },
  { value: "97.3%", label: "Knowledge Accuracy" },
  { value: "< 4min", label: "Setup Time" },
];

export function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.7 }}
      className="mt-20 grid w-full max-w-3xl grid-cols-3 divide-x divide-[#222] border border-[#222] bg-[#111]"
    >
      {STats.map((stat) => (
        <div key={stat.label} className="px-6 py-6 text-center">
          <div className="font-[family-name:var(--font-heading)] text-2xl font-bold text-lime sm:text-3xl">
            {stat.value}
          </div>
          <div className="mt-1 font-[family-name:var(--font-body)] text-xs text-[#666] sm:text-sm">
            {stat.label}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
