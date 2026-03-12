"use client";

import { Target, Users, TreeStructure, FileText } from "@phosphor-icons/react";
import { Section } from "./section";

const CASES = [
  {
    icon: Target,
    title: "Sales",
    desc: "Clone your #1 closer. Handle demos, follow-ups, objections, and negotiations at scale with the same winning playbook.",
    metric: "3.2x more qualified meetings",
  },
  {
    icon: Users,
    title: "Customer Support",
    desc: "Turn your best support rep into an army. Resolve tickets with the same empathy and expertise, 24/7.",
    metric: "89% resolution without escalation",
  },
  {
    icon: TreeStructure,
    title: "Operations",
    desc: "Automate complex workflows that only your senior ops people understand. Process approvals, exceptions, routing.",
    metric: "12 hours saved per employee/week",
  },
  {
    icon: FileText,
    title: "Onboarding",
    desc: "New hires learn from an AI version of your best trainer. Consistent, patient, available anytime.",
    metric: "60% faster ramp time",
  },
];

export function UseCases() {
  return (
    <Section id="use-cases" className="py-28 bg-grid">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.3em] text-lime uppercase">Use Cases</span>
          <h2 className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Every department.<br />Every role. Cloned.
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {CASES.map((c) => (
            <div key={c.title} className="group relative border border-[#222] bg-[#0A0A0A] p-8 transition-all hover:border-lime/20">
              <div className="flex items-start justify-between">
                <c.icon weight="duotone" size={36} className="text-lime" />
                <span className="font-[family-name:var(--font-body)] text-xs text-lime bg-lime/5 border border-lime/10 px-3 py-1">{c.metric}</span>
              </div>
              <h3 className="mt-6 font-[family-name:var(--font-heading)] text-xl font-semibold text-white">{c.title}</h3>
              <p className="mt-3 font-[family-name:var(--font-body)] text-sm leading-relaxed text-[#777]">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
