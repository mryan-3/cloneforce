"use client";

import { Brain, Lightning, FileText, UserCircleGear } from "@phosphor-icons/react";
import { Section } from "./section";

const STEPS = [
  {
    num: "01",
    icon: FileText,
    title: "Upload Everything",
    desc: "Feed in documentation, SOPs, call transcripts, emails, chat logs, training materials — anything that captures how your top performers operate.",
  },
  {
    num: "02",
    icon: Brain,
    title: "AI Clones the DNA",
    desc: "Our engine maps decision trees, communication patterns, problem-solving approaches, and domain expertise into a behavioral blueprint.",
  },
  {
    num: "03",
    icon: UserCircleGear,
    title: "Configure & Calibrate",
    desc: "Set guardrails, permissions, and personality tuning. Define what your AI employee can access, decide, and escalate.",
  },
  {
    num: "04",
    icon: Lightning,
    title: "Deploy & Scale",
    desc: "Launch your AI employee across any channel — chat, email, phone, internal tools. Clone it 100x. Runs 24/7 with zero burnout.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="relative py-28 bg-grid">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.3em] text-lime uppercase">Process</span>
          <h2 className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
            From docs to deployed<br />in four steps
          </h2>
        </div>
        <div className="grid gap-0 md:grid-cols-4">
          {STEPS.map((step, i) => (
            <div key={step.num} className="group relative">
              {i < 3 && <div className="absolute top-12 right-0 hidden h-px w-full bg-[#222] md:block" />}
              <div className="relative border border-[#222] bg-[#0A0A0A] p-8 transition-all hover:border-lime/20 hover:bg-[#0D0D0D]">
                <span className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#1A1A1A] group-hover:text-lime/10">{step.num}</span>
                <step.icon weight="duotone" size={32} className="mt-4 text-lime" />
                <h3 className="mt-4 font-[family-name:var(--font-heading)] text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 font-[family-name:var(--font-body)] text-sm leading-relaxed text-[#777]">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
