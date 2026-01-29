"use client";

import { motion } from "framer-motion";
import { journeySteps } from "@/lib/content";

export function JourneyTimeline() {
  return (
    <section
      id="start"
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 p-10 shadow-soft"
    >
      <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-white">Your journey, mapped with care.</h2>
          <p className="text-base text-slate-300">
            Follow a collaborative flow that keeps momentum high. Each stage builds on the last,
            ensuring we design with you—not for you.
          </p>
        </div>
        <div className="grid gap-4">
          {journeySteps.map((step, index) => (
            <motion.article
              key={step.title}
              className="group relative rounded-2xl border border-slate-800/70 bg-slate-950/60 p-6 backdrop-blur transition hover:border-brand/50"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
            >
              <div className="absolute -left-10 top-6 hidden h-0.5 w-8 bg-gradient-to-r from-brand/0 via-brand/40 to-brand/80 md:block" />
              <header className="mb-2 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand/40 bg-brand/15 font-semibold text-brand">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
              </header>
              <p className="text-sm leading-6 text-slate-300">{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
