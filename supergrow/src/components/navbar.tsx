"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Playbooks", href: "#playbooks" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
];

export function Navbar() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-6">
      <motion.nav
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel flex w-full max-w-6xl items-center justify-between rounded-[var(--radius-lg)] px-6 py-4 backdrop-blur-xl"
        aria-label="Primary navigation"
      >
        <Link
          href="#top"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <span className="relative">
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,_rgba(108,71,255,0.45),_transparent_70%)] blur-sm" />
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-base font-semibold">
              SG
            </span>
          </span>
          <span className="font-medium text-white/90">Supergrow</span>
        </Link>

        <div className="hidden items-center gap-10 text-sm font-medium text-white/70 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="#demo"
            className="button-ghost hidden px-5 py-2 text-sm font-medium md:inline-flex"
          >
            Live demo
          </Link>
          <motion.a
            href="#get-started"
            className="button-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            Start free
            <motion.span
              animate={{ x: isHovered ? 4 : 0 }}
              transition={{ type: "spring", stiffness: 210, damping: 16 }}
              aria-hidden
              className="inline-flex"
            >
              <ArrowUpRight className="h-4 w-4" />
            </motion.span>
          </motion.a>
        </div>
      </motion.nav>
    </header>
  );
}

