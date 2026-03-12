"use client";

import { motion } from "framer-motion";

export function HeroHeadline() {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7 }}
      className="max-w-5xl font-[family-name:var(--font-heading)] text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-8xl"
    >
      Clone your best people.
      <br />
      <span className="text-lime">Scale them infinitely.</span>
    </motion.h1>
  );
}
