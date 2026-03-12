"use client";

import { CheckCircle } from "@phosphor-icons/react";

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  featured: boolean;
}

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <div className={`relative flex flex-col border p-8 transition-all ${plan.featured ? "border-lime bg-[#0D0D0D]" : "border-[#222] bg-[#0A0A0A] hover:border-[#333]"}`}>
      {plan.featured && (
        <>
          <div className="absolute -top-px left-6 right-6 h-px bg-lime" />
          <span className="mb-4 inline-flex w-fit bg-lime px-3 py-1 font-[family-name:var(--font-heading)] text-[10px] font-bold tracking-widest text-black uppercase">Most Popular</span>
        </>
      )}
      <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">{plan.name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white">{plan.price}</span>
        <span className="font-[family-name:var(--font-body)] text-sm text-[#666]">{plan.period}</span>
      </div>
      <p className="mt-3 font-[family-name:var(--font-body)] text-sm text-[#777]">{plan.desc}</p>
      <ul className="mt-8 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <CheckCircle weight="fill" size={18} className={plan.featured ? "text-lime mt-0.5" : "text-[#444] mt-0.5"} />
            <span className="font-[family-name:var(--font-body)] text-sm text-[#999]">{f}</span>
          </li>
        ))}
      </ul>
      <a href="#cta" className={`mt-8 block py-3 text-center font-[family-name:var(--font-heading)] text-sm font-semibold tracking-wide transition-all ${plan.featured ? "bg-lime text-black hover:bg-lime-dark" : "border border-[#333] text-white hover:border-[#555] hover:bg-white/5"}`}>
        {plan.cta}
      </a>
    </div>
  );
}
