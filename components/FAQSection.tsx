"use client";

import { faqItems } from "@/lib/content";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10 shadow-soft">
      <h2 className="text-3xl font-semibold text-white">Frequently asked</h2>
      <p className="mt-2 max-w-xl text-base text-slate-300">
        Teams use this service to accelerate clarity, unlock momentum, and tie actions to outcomes.
        Here&apos;s what they ask before getting started.
      </p>
      <div className="mt-8 space-y-3">
        {faqItems.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-950/60"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-white transition hover:bg-slate-900/60"
                onClick={() => setActiveIndex(isActive ? null : index)}
              >
                <span>{item.question}</span>
                <span className="text-lg text-brand">{isActive ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {isActive ? (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="px-6 pb-5 text-sm leading-6 text-slate-300">{item.answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
