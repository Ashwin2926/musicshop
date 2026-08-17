"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="container pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-xl2 border border-gold-500/20 bg-gradient-to-br from-ink-900 via-ink-900 to-gold-900/20 px-6 py-16 text-center sm:px-16"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold-500/15 blur-[100px]" />
        <div className="relative">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">
            Get first access to new arrivals
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-ink-300">
            Join our list for early drops, restock alerts and gear guides —
            no spam, just the good stuff.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 text-sm text-emerald-300">
              <CheckCircle2 size={16} />
              You&apos;re on the list — thank you!
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="w-full rounded-full border border-ink-700 bg-ink-950/60 px-5 py-3.5 text-sm text-cream placeholder:text-ink-500 focus:border-gold-400 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3.5 text-sm font-semibold text-ink-950 transition hover:bg-gold-300"
              >
                Subscribe
                <ArrowRight size={15} />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
