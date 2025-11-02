"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { CheckCircle2, Sparkles, Zap } from "lucide-react";
import { useMemo } from "react";

const bulletPoints = [
  "AI-personalized outreach that sounds genuinely human.",
  "Momentum scores to track what content converts best.",
  "Partner CRM built for solopreneurs and lean teams.",
];

const statBlocks = [
  { label: "Creator revenue lift", value: "+182%" },
  { label: "Avg. reply rate", value: "47.3%" },
  { label: "Weekly setup time", value: "< 9 min" },
];

export function Hero() {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 140, damping: 12 });
  const springY = useSpring(rotateY, { stiffness: 140, damping: 12 });

  const mockupLayers = useMemo(
    () => [
      {
        title: "Pipeline velocity",
        value: "+38%",
        description: "Qualified DM replies in the last 30 days.",
        icon: Zap,
        gradient:
          "linear-gradient(135deg, rgba(108,71,255,0.65), rgba(27,255,228,0.55))",
      },
      {
        title: "Content flywheel",
        value: "12.4K",
        description: "New creator followers this quarter.",
        icon: Sparkles,
        gradient:
          "linear-gradient(135deg, rgba(41,21,89,0.9), rgba(162,74,255,0.55))",
      },
    ],
    []
  );

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width;
    const relativeY = (event.clientY - bounds.top) / bounds.height;
    rotateX.set((0.5 - relativeY) * 22);
    rotateY.set((relativeX - 0.5) * 22);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      id="top"
      className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-[var(--spacing-container)] pb-28 pt-40 lg:flex-row lg:items-center lg:justify-between"
    >
      <motion.div
        className="flex w-full flex-1 flex-col gap-8 text-balance"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.21, 1, 0.36, 1] }}
      >
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white/60">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[rgba(27,255,228,0.8)] blur-[2px]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[rgba(108,71,255,0.9)]" />
          </span>
          Engineered for elite creators
        </span>
        <h1 className="heading-xl max-w-2xl text-white">
          Scale your{" "}
          <span className="bg-[var(--text-gradient)] bg-clip-text text-transparent">
            LinkedIn empire
          </span>{" "}
          with an AI co-pilot.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-white/70">
          Supergrow analyzes every impression, DM, and partnership inquiry to
          orchestrate a growth engine that turns audience spikes into compounding
          revenue. Launch a modern workflow that works while you create.
        </p>

        <div className="flex flex-col gap-3 text-sm text-white/70">
          {bulletPoints.map((point) => (
            <div key={point} className="flex items-start gap-3">
              <CheckCircle2 className="mt-[2px] h-5 w-5 flex-none text-[rgba(27,255,228,0.9)]" />
              <span className="leading-relaxed">{point}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a href="#get-started" className="button-primary px-6 py-3 text-sm">
            Claim your creator cockpit
          </a>
          <a
            href="#demo"
            className="button-ghost px-6 py-3 text-sm"
            aria-label="View product demo"
          >
            Watch 90s demo
          </a>
        </div>

        <div className="grid w-full max-w-xl grid-cols-3 gap-3 rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.02] p-4">
          {statBlocks.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-0.5 rounded-sm bg-white/[0.02] p-3"
            >
              <span className="text-xs uppercase tracking-[0.18em] text-white/40">
                {stat.label}
              </span>
              <span className="text-2xl font-semibold text-white">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="relative flex h-[540px] w-full max-w-xl flex-1 items-center justify-center"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
      >
        <div className="absolute -inset-24 z-[-1] rounded-full bg-[radial-gradient(circle,_rgba(108,71,255,0.3),_transparent_65%)] blur-3xl" />
        <motion.div
          className="glass-panel relative flex h-full w-full max-w-[420px] flex-col gap-4 rounded-[var(--radius-lg)] border border-white/10 p-6 shadow-[0px_40px_120px_rgba(10,7,30,0.5)]"
          style={{ rotateX: springX, rotateY: springY }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          onPointerCancel={resetTilt}
          role="presentation"
        >
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                Creator OS
              </span>
              <span className="text-lg font-semibold text-white">
                Weekly runway
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              Live sync
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[rgba(27,255,228,0.8)] opacity-70 blur-[2px]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[rgba(27,255,228,0.9)]" />
              </span>
            </div>
          </div>

          <div className="mt-4 grid gap-3 rounded-[var(--radius-md)] bg-white/[0.04] p-4">
            <div className="flex items-center justify-between text-sm text-white/80">
              <span>Pipeline health</span>
              <span className="font-semibold text-[rgba(27,255,228,0.9)]">
                96 · S-tier
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "92%" }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[rgba(27,255,228,0.9)] via-[rgba(108,71,255,0.9)] to-[rgba(255,138,252,0.9)]"
              />
            </div>
            <p className="text-xs leading-relaxed text-white/60">
              AI recommends doubling down on creator-led funnels and automates
              nurture sequences for top-tier partnerships.
            </p>
          </div>

          <div className="flex flex-1 flex-col gap-4">
            {mockupLayers.map((layer, index) => {
              const Icon = layer.icon;
              return (
                <motion.div
                  key={layer.title}
                  className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[calc(var(--radius-md)-4px)] border border-white/10 bg-white/5 p-5"
                  style={{
                    background: layer.gradient,
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.45 + index * 0.12,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  <div className="flex items-center justify-between text-white">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium uppercase tracking-[0.22em] text-white/70">
                        {layer.title}
                      </span>
                      <span className="text-3xl font-semibold">{layer.value}</span>
                    </div>
                    <span className="rounded-full border border-white/20 bg-white/20 p-3">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="text-sm text-white/80">{layer.description}</p>
                  <motion.span
                    className="absolute inset-0 -z-10 opacity-80 blur-[88px]"
                    style={{
                      background:
                        index === 0
                          ? "radial-gradient(circle at 80% 20%, rgba(27,255,228,0.55), transparent 60%)"
                          : "radial-gradient(circle at 20% 20%, rgba(255,138,252,0.45), transparent 60%)",
                    }}
                    aria-hidden
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

