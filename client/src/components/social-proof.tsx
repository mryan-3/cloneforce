"use client";

import { Star } from "@phosphor-icons/react";
import { Section } from "./section";

const TESTIMONIALS = [
  {
    quote: "We cloned our top sales rep and deployed her across 8 time zones. Revenue jumped 40% in the first quarter.",
    name: "David Chen",
    role: "VP Sales, NovaCorp",
  },
  {
    quote: "Our support CSAT went from 72 to 94. The AI agent handles 89% of tickets with the same warmth as our best rep.",
    name: "Priya Mehta",
    role: "Head of CX, Fintra",
  },
  {
    quote: "Onboarding used to take 6 weeks. With our cloned trainer agent, new hires are productive in 2.",
    name: "James Okafor",
    role: "COO, BuildStack",
  },
];

const LOGOS = ["NOVACORP", "FINTRA", "BUILDSTACK", "MERIDIAN", "AXIOM", "HELIX"];

export function SocialProof() {
  return (
    <Section className="py-28 bg-[#0D0D0D]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.3em] text-lime uppercase">Proof</span>
          <h2 className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Trusted by operators<br />who move fast
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="border border-[#222] bg-[#0A0A0A] p-8">
              <div className="mb-6 flex gap-1">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} weight="fill" size={16} className="text-lime" />
                ))}
              </div>
              <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-[#999]">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 border-t border-[#222] pt-6">
                <div className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white">{t.name}</div>
                <div className="font-[family-name:var(--font-body)] text-xs text-[#666]">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 border border-[#222] bg-[#0A0A0A] p-8">
          <p className="mb-6 text-center font-[family-name:var(--font-body)] text-xs tracking-widest text-[#555] uppercase">Powering teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-12">
            {LOGOS.map((name) => (
              <span key={name} className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-wider text-[#333]">{name}</span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
