"use client";

import { motion } from "framer-motion";

const partners = [
  "Launch OS",
  "CreatorCore",
  "Signal Boost",
  "Velocity Labs",
  "CohortOne",
  "Alpine VC",
];

export function SocialProof() {
  return (
    <section className="relative mx-auto mt-4 flex w-full max-w-5xl flex-col items-center gap-8 px-[var(--spacing-container)] pb-28">
      <motion.span
        className="text-sm uppercase tracking-[0.4em] text-white/40"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8 }}
      >
        Trusted by category-leading creator teams
      </motion.span>
      <div className="flex w-full flex-wrap items-center justify-center gap-x-12 gap-y-6 text-sm font-medium uppercase tracking-[0.4em] text-white/20">
        {partners.map((partner, index) => (
          <motion.span
            key={partner}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            className="relative"
          >
            <span className="absolute inset-0 rounded-full bg-white/5 blur-[16px]" aria-hidden />
            <span className="relative bg-gradient-to-br from-white/65 to-white/15 bg-clip-text text-transparent">
              {partner}
            </span>
          </motion.span>
        ))}
      </div>
    </section>
  );
}
