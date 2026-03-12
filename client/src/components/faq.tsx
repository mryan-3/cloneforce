"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "./section";

const FAQS = [
  {
    q: "How is this different from a regular chatbot?",
    a: "Chatbots answer questions from a knowledge base. CLONEFORCE creates AI employees that replicate the full behavioral DNA of your top performers — decision-making, communication style, problem-solving approach, and domain expertise.",
  },
  {
    q: "What data do I need to get started?",
    a: "Any combination of: documentation, SOPs, training materials, call transcripts, email threads, chat logs, CRM notes, wiki pages. Most teams start with existing docs and iterate from there.",
  },
  {
    q: "How long does it take to deploy an agent?",
    a: "Most agents are ready for testing within minutes of uploading your data. Fine-tuning and calibration typically takes 1-2 days. Full production deployment with integrations is usually complete within a week.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. All data is encrypted at rest and in transit. We offer SOC 2 Type II compliance, HIPAA-ready infrastructure, and optional on-premise deployment for Enterprise customers.",
  },
  {
    q: "Can I control what the AI agent says and does?",
    a: "Absolutely. You set guardrails for tone, scope, decision authority, and escalation triggers. Every interaction is logged and auditable. You maintain full control over what your AI employees can commit to.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section className="py-28 bg-[#0D0D0D]">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-16 text-center">
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.3em] text-lime uppercase">FAQ</span>
          <h2 className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl">Questions?</h2>
        </div>
        <div className="divide-y divide-[#222] border-y border-[#222]">
          {FAQS.map((faq, i) => (
            <div key={i}>
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="flex w-full items-center justify-between py-6 text-left">
                <span className="pr-4 font-[family-name:var(--font-heading)] text-base font-semibold text-white">{faq.q}</span>
                <CaretDown weight="bold" size={18} className={`shrink-0 text-[#666] transition-transform ${openIndex === i ? "rotate-180 text-lime" : ""}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <p className="pb-6 font-[family-name:var(--font-body)] text-sm leading-relaxed text-[#777]">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
