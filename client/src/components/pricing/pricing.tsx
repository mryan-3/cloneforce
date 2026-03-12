"use client";

import { Section } from "../section";
import { PricingCard, PricingPlan } from "./pricing-card";

const PLANS: PricingPlan[] = [
  {
    name: "Starter",
    price: "$299",
    period: "/mo",
    desc: "For teams getting started with AI workforce.",
    features: ["3 AI Agents", "10,000 interactions/mo", "5 data source connections", "Email & chat deployment", "Basic analytics", "Community support"],
    cta: "Start Free Trial",
    featured: false,
  },
  {
    name: "Scale",
    price: "$899",
    period: "/mo",
    desc: "For companies ready to scale their AI workforce.",
    features: ["15 AI Agents", "100,000 interactions/mo", "Unlimited data sources", "All channel deployment", "Advanced analytics & A/B", "Priority support + SLA", "Custom personality tuning", "Team collaboration"],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For organizations with complex needs.",
    features: ["Unlimited AI Agents", "Unlimited interactions", "On-premise deployment", "Custom integrations", "Dedicated success manager", "SOC 2 & HIPAA compliance", "White-label options", "SLA guarantee"],
    cta: "Talk to Sales",
    featured: false,
  },
];

export function Pricing() {
  return (
    <Section id="pricing" className="py-28 bg-grid">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.3em] text-lime uppercase">Pricing</span>
          <h2 className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Invest in employees<br />that never quit
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </Section>
  );
}
