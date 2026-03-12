"use client";

import { Dna, ArrowRight } from "@phosphor-icons/react";
import { Section } from "./section";

export function CTA() {
  return (
    <Section id="cta" className="py-28 bg-grid">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="border border-[#222] bg-[#0A0A0A] p-12 sm:p-16">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-lime/20 bg-lime/5">
            <Dna weight="duotone" size={32} className="text-lime" />
          </div>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to clone<br />your best people?
          </h2>
          <p className="mx-auto mt-6 max-w-lg font-[family-name:var(--font-body)] text-base text-[#777]">
            Join 200+ companies building AI workforces that scale expertise without scaling headcount.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a href="#" className="group flex items-center gap-3 bg-lime px-10 py-4 font-[family-name:var(--font-heading)] text-sm font-semibold tracking-wide text-black uppercase transition-all hover:bg-lime-dark">
              Get Early Access
              <ArrowRight weight="bold" size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#" className="flex items-center gap-3 border border-[#333] px-10 py-4 font-[family-name:var(--font-heading)] text-sm font-semibold tracking-wide text-white uppercase transition-all hover:border-[#555] hover:bg-white/5">
              Book a Demo
            </a>
          </div>
          <p className="mt-6 font-[family-name:var(--font-body)] text-xs text-[#555]">No credit card required. Free trial for 14 days.</p>
        </div>
      </div>
    </Section>
  );
}
