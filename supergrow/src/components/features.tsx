"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Activity,
  Layers,
  Compass,
  Share2,
} from "lucide-react";

const features = [
  {
    title: "Adaptive LinkedIn Playbooks",
    description:
      "Ship creator funnels that react to platform shifts in real time. Supergrow benchmarks your content against 12,000+ data points to recommend the next winning move.",
    icon: Compass,
    pill: "Real-time intelligence",
  },
  {
    title: "Creator CRM & Deal Desk",
    description:
      "Centralize brand deals, pipeline velocity, and partner health in a cockpit tailor-made for creator operators. Automations nudge partners, track deliverables, and flag at-risk revenue.",
    icon: Layers,
    pill: "Revenue ready",
  },
  {
    title: "AI Co-Pilot for DMs & Comments",
    description:
      "Respond on-brand with AI that understands tone, past conversations, and your growth objectives. Approve with one click—or let co-pilot handle the moments that compound relationships.",
    icon: BrainCircuit,
    pill: "AI orchestrated",
  },
];

const secondaryFeatures = [
  {
    title: "Live growth telemetry",
    description:
      "Every post, DM, and lead is scored for conversion gravity. Surface momentum spikes before they fade.",
    icon: Activity,
  },
  {
    title: "Multi-channel amplification",
    description:
      "Autopublish winners to newsletters, X, and podcast scripts with intelligent repurposing.",
    icon: Share2,
  },
];

export function Features() {
  return (
    <section
      id="platform"
      className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-[var(--spacing-container)] pb-32"
    >
      <motion.div
        className="flex flex-col gap-4 text-balance md:flex-row md:items-end md:justify-between"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-2xl">
          <h2 className="heading-lg text-white">
            The full-stack growth studio built around your personal brand.
          </h2>
        </div>
        <p className="max-w-xl text-base text-white/65">
          Every system inside Supergrow is tuned for high-velocity creators: smart
          analytics to inform what to publish, automated follow-up when prospects
          engage, and revenue infrastructure that scales without headcount.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article
              key={feature.title}
              className="relative overflow-hidden rounded-[var(--radius-lg)] border border-white/8 bg-white/[0.03] p-6"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.9,
                delay: index * 0.12,
                ease: [0.2, 1, 0.32, 1],
              }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-white/60">
                <Icon className="h-4 w-4" />
                {feature.pill}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {feature.description}
              </p>
              <div
                className="pointer-events-none absolute -right-20 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
                style={{
                  background:
                    index === 0
                      ? "radial-gradient(circle, rgba(27,255,228,0.5), transparent 65%)"
                      : index === 1
                      ? "radial-gradient(circle, rgba(108,71,255,0.5), transparent 65%)"
                      : "radial-gradient(circle, rgba(255,138,252,0.45), transparent 65%)",
                }}
                aria-hidden
              />
            </motion.article>
          );
        })}
      </div>

      <motion.div
        id="playbooks"
        className="glass-panel relative grid gap-6 rounded-[var(--radius-lg)] border border-white/10 p-8 lg:grid-cols-[1.1fr_1fr]"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.2, 1, 0.4, 1] }}
      >
        <div className="flex flex-col gap-4">
          <span className="text-xs uppercase tracking-[0.35em] text-white/50">
            Playbooks that compound
          </span>
          <h3 className="heading-md text-white">
            Launch a zero-to-one growth engine in under 10 minutes.
          </h3>
          <p className="text-sm leading-relaxed text-white/70">
            Build modular playbooks for new launches, product drops, and
            partnership sprints. Automations orchestrate the perfect mix of content
            cadence, social proof, and lead capture while respecting platform
            limits.
          </p>
          <div className="flex flex-col gap-5 pt-2">
            {secondaryFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.02] p-4"
                >
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/15 bg-white/10">
                    <Icon className="h-5 w-5 text-[rgba(108,71,255,0.9)]" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-base font-semibold text-white">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-white/65">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative flex flex-col gap-5 overflow-hidden rounded-[calc(var(--radius-lg)-8px)] border border-white/10 bg-gradient-to-br from-white/5 via-white/[0.03] to-white/[0.02] p-6">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/60">
            <span>Creator cockpit</span>
            <span>Realtime sync</span>
          </div>
          <div className="grid gap-4 text-sm text-white/75">
            <div className="flex items-center justify-between rounded-md bg-black/20 px-4 py-3">
              <span>Partner response rate</span>
              <span className="text-lg font-semibold text-[rgba(27,255,228,0.85)]">
                +61%
              </span>
            </div>
            <div className="rounded-md bg-black/20 px-4 py-3">
              <span className="text-xs uppercase tracking-[0.3em] text-white/40">
                Signal map
              </span>
              <div className="mt-2 flex gap-2">
                {Array.from({ length: 7 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-16 flex-1 rounded-full bg-gradient-to-b from-[rgba(108,71,255,0.55)] via-[rgba(108,71,255,0.32)] to-transparent"
                    style={{
                      transform: `scaleY(${1 + Math.sin(index + 1.2) * 0.3})`,
                      transformOrigin: "bottom",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs uppercase tracking-[0.3em] text-white/45">
              <div className="rounded-md bg-black/20 p-4">
                <span className="text-[11px]">High-intent leads</span>
                <p className="mt-2 text-2xl font-semibold text-white">84</p>
              </div>
              <div className="rounded-md bg-black/20 p-4">
                <span className="text-[11px]">Campaign ROI</span>
                <p className="mt-2 text-2xl font-semibold text-white">4.6x</p>
              </div>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-8 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-white/70">
              Updated 8s ago
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
