"use client";

import { motion } from "framer-motion";

const metrics = [
  { label: "Leads captured", value: "3.8K", delta: "+128%" },
  { label: "Avg. deal size", value: "$7.4K", delta: "+62%" },
  { label: "Audience retention", value: "91%", delta: "+18%" },
  { label: "Creator NPS", value: "72", delta: "+24" },
  { label: "Response latency", value: "2.3m", delta: "-41%" },
];

const timeline = [
  {
    title: "Automated lead magnet spin-up",
    description:
      "Launch a tactical lead magnet with AI-crafted copy and landing workflows in under 90 seconds.",
    timestamp: "09:14 AM",
  },
  {
    title: "DM warm touch segment",
    description:
      "Co-pilot scheduled 46 follow-ups to high intent replies with contextual hooks sourced from CRM.",
    timestamp: "11:37 AM",
  },
  {
    title: "Partnerships pipeline spike",
    description:
      "Identified 6 brand deals ready for close and generated templated proposals with smart pricing.",
    timestamp: "03:02 PM",
  },
];

export function GrowthMetrics() {
  return (
    <section className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-[var(--spacing-container)] pb-32">
      <div className="grid gap-10 lg:grid-cols-2">
        <motion.div
          className="glass-panel rounded-[var(--radius-lg)] border border-white/10 p-8"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.2, 1, 0.4, 1] }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/45">
            Compounding metrics
          </span>
          <h3 className="mt-4 text-3xl font-semibold text-white">
            Every signal feeds your growth intelligence engine.
          </h3>
          <p className="mt-3 text-sm text-white/65">
            Supergrow ingests creator analytics, partner touch points, and community
            chatter. Machine learning surfaces the moves that create leverage—then
            automates execution so your brand never sleeps.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                className="flex flex-col gap-2 rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.03] p-4"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="text-xs uppercase tracking-[0.3em] text-white/40">
                  {metric.label}
                </span>
                <span className="text-2xl font-semibold text-white">
                  {metric.value}
                </span>
                <span className="text-xs font-medium text-[rgba(27,255,228,0.85)]">
                  {metric.delta} vs. last 30 days
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.02] p-8"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.2, 1, 0.4, 1] }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/45">
            Daily command log
          </span>
          <h3 className="mt-4 text-3xl font-semibold text-white">
            The creator cockpit that runs ahead of you.
          </h3>
          <div className="mt-8 flex flex-col gap-6">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                className="relative flex flex-col gap-2 rounded-[var(--radius-sm)] border border-white/10 bg-white/5 p-5"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="text-xs uppercase tracking-[0.28em] text-white/55">
                  {item.timestamp}
                </span>
                <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                <p className="text-sm text-white/65">{item.description}</p>
                <span
                  className="absolute inset-y-0 left-0 w-1 rounded-full bg-gradient-to-b from-[rgba(27,255,228,0.9)] via-[rgba(108,71,255,0.9)] to-[rgba(255,138,252,0.9)]"
                  aria-hidden
                />
              </motion.div>
            ))}
          </div>
          <motion.div
            className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,_rgba(27,255,228,0.35),_transparent_60%)] blur-3xl"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: [0.3, 1, 0.4, 1] }}
            aria-hidden
          />
        </motion.div>
      </div>
    </section>
  );
}
