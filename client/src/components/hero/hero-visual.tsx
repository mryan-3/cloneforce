"use client";

import { motion } from "framer-motion";
import { Target, Users, TreeStructure } from "@phosphor-icons/react";

const AGENTS = [
  { name: "Sarah K.", role: "Sales Agent", status: "ACTIVE", accuracy: "98.2%", icon: Target },
  { name: "Marcus T.", role: "Support Lead", status: "ACTIVE", accuracy: "96.8%", icon: Users },
  { name: "Elena R.", role: "Ops Manager", status: "TRAINING", accuracy: "94.1%", icon: TreeStructure },
];

export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 1 }}
      className="mt-20 w-full max-w-4xl"
    >
      <div className="relative border border-[#222] bg-[#0D0D0D] p-1">
        <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-8">
          <div className="mb-6 flex items-center gap-3 border-b border-[#1A1A1A] pb-4">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <div className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <div className="h-3 w-3 rounded-full bg-[#27CA40]" />
            </div>
            <span className="font-[family-name:var(--font-body)] text-xs text-[#555]">
              cloneforce --deploy agent &quot;sarah-sales&quot;
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {AGENTS.map((agent, i) => (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + i * 0.15, duration: 0.5 }}
                className="group border border-[#222] bg-[#111] p-5 transition-all hover:border-lime/30"
              >
                <div className="mb-3 flex items-center justify-between">
                  <agent.icon weight="duotone" size={24} className="text-lime" />
                  <span className={`font-[family-name:var(--font-body)] text-[10px] font-semibold tracking-widest ${agent.status === "ACTIVE" ? "text-lime" : "text-[#FFB800]"}`}>
                    {agent.status}
                  </span>
                </div>
                <div className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white">{agent.name}</div>
                <div className="font-[family-name:var(--font-body)] text-xs text-[#666]">{agent.role}</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1 flex-1 bg-[#222]">
                    <div className="h-full bg-lime" style={{ width: agent.accuracy }} />
                  </div>
                  <span className="font-[family-name:var(--font-body)] text-[10px] text-[#666]">{agent.accuracy}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 space-y-1 font-[family-name:var(--font-body)] text-xs">
            <div className="text-[#555]"><span className="text-lime">[OK]</span> Knowledge base indexed: 2,847 docs</div>
            <div className="text-[#555]"><span className="text-lime">[OK]</span> Behavioral patterns mapped: 156 flows</div>
            <div className="text-[#555]"><span className="text-lime">[OK]</span> Agent &quot;sarah-sales&quot; deployed</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
