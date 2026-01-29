"use client";

import { resourceKits } from "@/lib/content";
import { motion } from "framer-motion";
import Link from "next/link";

export function ResourceGrid() {
  return (
    <section
      id="resources"
      className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10 shadow-soft"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-semibold text-white">Resource kits on tap.</h2>
          <p className="mt-2 max-w-xl text-base text-slate-300">
            Jump straight into collaborative canvases, prompts, and launch playbooks tuned to your
            scenario.
          </p>
        </div>
        <Link
          href="#contact"
          className="inline-flex items-center justify-center rounded-full border border-brand/30 px-5 py-2 text-sm font-medium text-brand transition hover:border-brand hover:bg-brand/10 hover:text-white"
        >
          Request a custom kit
        </Link>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {resourceKits.map((kit, index) => (
          <motion.article
            key={kit.name}
            className="relative flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/60 p-6 transition hover:border-brand/60"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            <header>
              <h3 className="text-xl font-semibold text-white">{kit.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{kit.summary}</p>
            </header>
            <a
              href={kit.link}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-white"
            >
              Explore kit
              <span aria-hidden>→</span>
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
