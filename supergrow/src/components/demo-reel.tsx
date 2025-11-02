"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Connect your LinkedIn graph",
    description:
      "Securely sync your analytics, DMs, and connection insights in seconds. SOC2 & GDPR compliant.",
  },
  {
    title: "Choose your growth play",
    description:
      "Launch proven funnels—audience expansion, partnership pipeline, product launch—and tailor in minutes.",
  },
  {
    title: "Activate co-pilot automations",
    description:
      "Supergrow triages DMs, executes follow-ups, and routes high-intent leads to your command center.",
  },
];

export function DemoReel() {
  return (
    <section
      id="demo"
      className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-[var(--spacing-container)] pb-32"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <motion.div
          className="flex flex-col gap-5"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="text-xs uppercase tracking-[0.35em] text-white/45">
            90-second product flyover
          </span>
          <h2 className="heading-md text-white">
            See how Supergrow turns creator intent into compounding revenue.
          </h2>
          <p className="text-sm text-white/70">
            Watch the interactive walkthrough or replay on your own schedule. No sales
            call—just the workflow you can launch today.
          </p>
          <div className="mt-4 flex flex-col gap-5">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="flex items-start gap-4 rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.03] p-4"
              >
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/10 bg-white/10 text-sm font-semibold text-white/70">
                  {index + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/60">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.04] shadow-[0_30px_100px_rgba(8,5,24,0.6)]"
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: [0.23, 1, 0.34, 1] }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(27,255,228,0.25),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(108,71,255,0.32),transparent_65%)]" />
          <div className="relative aspect-[5/3] w-full">
            <div className="absolute inset-4 rounded-[var(--radius-md)] border border-white/12 bg-black/40 backdrop-blur-lg">
              <div className="flex items-center justify-between border-b border-white/5 px-5 py-3">
                <span className="text-sm font-medium text-white/80">
                  Supergrow interactive demo
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-white/45">
                  01:29
                </span>
              </div>
              <div className="flex h-full flex-col gap-4 p-5 text-sm text-white/70">
                <div className="flex flex-1 items-center justify-center rounded-[var(--radius-sm)] border border-white/8 bg-black/40 text-white/50">
                  Demo playback loading…
                </div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/40">
                  <span>Auto captions</span>
                  <span>AI chaptering</span>
                  <span>Replay controls</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
