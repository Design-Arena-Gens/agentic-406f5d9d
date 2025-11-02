"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Danielle Cole",
    role: "LinkedIn Top Voice · 180K audience",
    quote:
      "Supergrow became my operating system. It tells me which narratives convert, handles high-intent DM threads, and made partnering with premium brands effortless.",
    avatarGradient:
      "linear-gradient(135deg, rgba(108,71,255,0.8), rgba(27,255,228,0.7))",
    initials: "DC",
  },
  {
    name: "Akash Patel",
    role: "Founder, CreatorCore",
    quote:
      "We consolidated four tools into Supergrow. The AI playbooks give our team a weekly roadmap and automate outreach that used to take hours.",
    avatarGradient:
      "linear-gradient(135deg, rgba(27,255,228,0.8), rgba(255,138,252,0.7))",
    initials: "AP",
  },
  {
    name: "Jess Park",
    role: "Chief of Staff, Launch OS",
    quote:
      "Our partnership pipeline increased 3x in 60 days. Supergrow’s insight engine is like having an embedded growth strategist on every campaign.",
    avatarGradient:
      "linear-gradient(135deg, rgba(108,71,255,0.8), rgba(255,138,252,0.7))",
    initials: "JP",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-[var(--spacing-container)] pb-32"
    >
      <div className="flex flex-col gap-4 text-balance md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="heading-lg text-white">
            Proof from the creators building tomorrow’s category leaders.
          </h2>
        </div>
        <p className="max-w-xl text-sm text-white/65">
          Supergrow unlocks leverage for modern creator teams: growth strategists,
          operators, and brands collaborating in one AI-native workspace.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.article
            key={testimonial.name}
            className="glass-panel flex h-full flex-col gap-6 rounded-[var(--radius-lg)] border border-white/10 p-6"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.8,
              delay: index * 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            <p className="text-base leading-relaxed text-white/75">
              “{testimonial.quote}”
            </p>
            <div className="mt-auto flex items-center gap-4">
              <span
                className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-white/10 text-sm font-semibold text-white"
                style={{ background: testimonial.avatarGradient }}
                aria-hidden
              >
                {testimonial.initials}
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white">
                  {testimonial.name}
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-white/45">
                  {testimonial.role}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
