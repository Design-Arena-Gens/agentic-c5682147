"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MouseEvent, useState } from "react";

const gradients = [
  "from-brand/30 via-cyan-400/20 to-purple-500/20",
  "from-amber-400/20 via-brand/30 to-emerald-400/20",
  "from-fuchsia-400/30 via-brand/20 to-sky-400/20"
];

export function Hero() {
  const [activeGradient, setActiveGradient] = useState(0);

  const handleHover = (event: MouseEvent<HTMLDivElement>) => {
    const { width, left } = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - left) / width;
    setActiveGradient(Math.min(gradients.length - 1, Math.floor(ratio * gradients.length)));
  };

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 p-10 shadow-soft">
      <motion.div
        className={`absolute inset-0 pointer-events-none bg-gradient-to-br ${gradients[activeGradient]} opacity-60 blur-3xl transition-all duration-500`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
      />
      <div
        className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
        onMouseMove={handleHover}
        onFocusCapture={() => setActiveGradient((current) => (current + 1) % gradients.length)}
      >
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-slate-200">
            Agentic Support Hub
          </span>
          <h1 className="max-w-xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Get the right help faster with a guided, human-friendly workflow.
          </h1>
          <p className="max-w-2xl text-lg text-slate-200">
            Clarify your needs, explore tailored solutions, and act with confidence. Our guided
            path combines AI insights with curated resources so support never feels overwhelming.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#start"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-base font-semibold text-white transition hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Start Guided Session
            </Link>
            <Link
              href="#resources"
              className="inline-flex items-center justify-center rounded-full border border-slate-700/80 px-6 py-3 text-base font-semibold text-slate-200 transition hover:border-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Browse Resources
            </Link>
          </div>
        </motion.div>
        <motion.div
          className="grid gap-4 rounded-3xl border border-slate-800/60 bg-slate-900/70 p-6 text-sm text-slate-100 shadow-inner"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <p className="text-xs uppercase tracking-wide text-slate-400">Live roadmap</p>
          <div className="space-y-3">
            {["Define focus", "Match solutions", "Launch actions"].map((step, index) => (
              <motion.div
                key={step}
                className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.4 + index * 0.15,
                  duration: 0.3
                }}
              >
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/20 font-semibold text-brand">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold">{step}</p>
                  <p className="text-xs text-slate-400">
                    {index === 0 && "Capture goals and what success looks like."}
                    {index === 1 && "Surface relevant playbooks, experts, and automations."}
                    {index === 2 && "Turn insights into a sequenced plan with owners."}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
