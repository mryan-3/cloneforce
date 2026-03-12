"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "@phosphor-icons/react";

export function HeroCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.6 }}
      className="mt-10 flex flex-col gap-4 sm:flex-row"
    >
      <a
        href="#cta"
        className="group flex items-center gap-3 bg-lime px-8 py-4 font-[family-name:var(--font-heading)] text-sm font-semibold tracking-wide text-black uppercase transition-all hover:bg-lime-dark"
      >
        Start Cloning
        <ArrowRight weight="bold" size={18} className="transition-transform group-hover:translate-x-1" />
      </a>
      <a
        href="#how-it-works"
        className="group flex items-center gap-3 border border-[#333] px-8 py-4 font-[family-name:var(--font-heading)] text-sm font-semibold tracking-wide text-white uppercase transition-all hover:border-[#555] hover:bg-white/5"
      >
        <Play weight="fill" size={16} className="text-lime" />
        See How It Works
      </a>
    </motion.div>
  );
}
