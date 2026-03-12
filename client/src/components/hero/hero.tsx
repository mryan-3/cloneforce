"use client";

import { motion } from "framer-motion";
import { HeroBadge } from "./hero-badge";
import { HeroHeadline } from "./hero-headline";
import { HeroCTA } from "./hero-cta";
import { HeroStats } from "./hero-stats";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-grid pt-16">
      <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 bg-lime/5 blur-[120px]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pt-24 pb-20 text-center lg:pt-32">
        <HeroBadge />
        <HeroHeadline />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 max-w-2xl font-[family-name:var(--font-body)] text-lg leading-relaxed text-[#888] sm:text-xl"
        >
          Feed in your documentation, processes, and top performer knowledge.
          Get back full AI employees that think, respond, and execute like your
          best team members.
        </motion.p>
        <HeroCTA />
        <HeroStats />
        <HeroVisual />
      </div>
    </section>
  );
}
