"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section
      id="get-started"
      className="relative mx-auto w-full max-w-5xl px-[var(--spacing-container)] pb-28"
    >
      <motion.div
        className="glass-panel relative overflow-hidden rounded-[calc(var(--radius-lg)+8px)] border border-white/10 px-8 py-12 text-center shadow-[0_40px_120px_rgba(8,5,24,0.6)]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.24, 1, 0.34, 1] }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(108,71,255,0.3),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(27,255,228,0.25),_transparent_65%)] opacity-70" />
        <div className="relative flex flex-col items-center gap-6">
          <span className="text-xs uppercase tracking-[0.4em] text-white/55">
            Ready to engineer exponential growth?
          </span>
          <h2 className="heading-lg max-w-2xl text-white">
            You create. Supergrow orchestrates everything else.
          </h2>
          <p className="max-w-xl text-sm text-white/70">
            Launch your workspace in 90 seconds. Import your data, sync your LinkedIn
            presence, and invite your team. No credit card required.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <motion.a
              href="#"
              className="button-primary inline-flex items-center gap-2 px-6 py-3 text-sm"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Activate Supergrow
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
            <a
              href="#demo"
              className="button-ghost inline-flex items-center gap-2 px-6 py-3 text-sm"
            >
              Explore interactive demo
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
