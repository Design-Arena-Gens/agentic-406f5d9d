"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Creator",
    tagline: "For solo creators ready to automate growth.",
    price: "$89",
    cadence: "per month",
    highlight: false,
    features: [
      "AI-generated playbooks & DM responses",
      "LinkedIn analytics pulse dashboard",
      "Partner CRM with deal templates",
      "Unlimited scheduled posts",
    ],
  },
  {
    name: "Studio",
    tagline: "For teams managing multiple premium creators.",
    price: "$249",
    cadence: "per month",
    highlight: true,
    features: [
      "Everything in Creator",
      "Multi-brand workspace & approvals",
      "Partner pipeline automations",
      "API & webhooks for custom workflows",
      "Priority co-pilot support",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For growth agencies and brand collectives.",
    price: "Let's talk",
    cadence: "custom plan",
    highlight: false,
    features: [
      "Dedicated success architect",
      "Advanced governance & SSO",
      "Revenue attribution models",
      "Guaranteed roadmap influence",
    ],
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-[var(--spacing-container)] pb-32"
    >
      <div className="flex flex-col gap-4 text-balance text-center">
        <h2 className="heading-lg text-white">
          Start compounding today. Scale into the growth engine built for you.
        </h2>
        <p className="mx-auto max-w-2xl text-sm text-white/65">
          No gate-kept pricing. Start free, prove the lift, then expand into the
          workspace that matches your creator program.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingTiers.map((tier, index) => (
          <motion.article
            key={tier.name}
            className={`relative flex h-full flex-col gap-6 rounded-[var(--radius-lg)] border border-white/10 p-8 ${
              tier.highlight ? "bg-white/[0.08]" : "glass-panel"
            }`}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.8,
              delay: index * 0.12,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            {tier.highlight && (
              <span className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 rounded-full border border-[rgba(27,255,228,0.8)] bg-[rgba(27,255,228,0.15)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.32em] text-[rgba(27,255,228,0.85)]">
                Most popular
              </span>
            )}
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
              <p className="text-sm text-white/60">{tier.tagline}</p>
            </div>
            <div className="flex items-baseline gap-2 text-white">
              <span className="text-4xl font-semibold">{tier.price}</span>
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">
                {tier.cadence}
              </span>
            </div>
            <ul className="flex flex-1 flex-col gap-3 text-sm text-white/70">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full border border-white/10 bg-white/10">
                    <Check className="h-3 w-3 text-[rgba(27,255,228,0.9)]" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <motion.a
              href="#get-started"
              className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${
                tier.highlight ? "button-primary text-black" : "button-ghost"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {tier.highlight ? "Start 14-day trial" : "Talk to us"}
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
