"use client";

import { Brain, Atom, Shield, Plugs, ChartLineUp, Robot } from "@phosphor-icons/react";
import { Section } from "./section";

const FEATURES = [
  {
    icon: Brain,
    title: "Behavioral Cloning",
    desc: "Not just Q&A. We map how your people think — decision frameworks, escalation logic, communication style.",
  },
  {
    icon: Atom,
    title: "Multi-Source Ingestion",
    desc: "Docs, Slack threads, call recordings, CRM notes, wikis. Every source becomes part of the agent's DNA.",
  },
  {
    icon: Shield,
    title: "Enterprise Guardrails",
    desc: "Set boundaries on what agents can say, decide, and commit to. Full audit trail on every interaction.",
  },
  {
    icon: Plugs,
    title: "Plug Into Anything",
    desc: "Salesforce, Zendesk, Slack, HubSpot, custom APIs. Your AI employees work where your team works.",
  },
  {
    icon: ChartLineUp,
    title: "Continuous Learning",
    desc: "Agents get smarter from every interaction. Flag corrections, and they adapt. Performance compounds daily.",
  },
  {
    icon: Robot,
    title: "Personality Engine",
    desc: "Match the tone, warmth, and communication style of the person being cloned. Customers can't tell the difference.",
  },
];

export function Features() {
  return (
    <Section id="features" className="py-28 bg-[#0D0D0D]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.3em] text-lime uppercase">Capabilities</span>
          <h2 className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Not a chatbot.<br />A digital workforce.
          </h2>
        </div>
        <div className="grid gap-px bg-[#222] sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="group bg-[#0D0D0D] p-8 transition-all hover:bg-[#111]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center border border-[#222] bg-[#111] transition-all group-hover:border-lime/30 group-hover:bg-lime/5">
                <f.icon weight="duotone" size={24} className="text-lime" />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-3 font-[family-name:var(--font-body)] text-sm leading-relaxed text-[#777]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
