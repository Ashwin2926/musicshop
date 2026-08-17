"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function EditorialStatement() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[70vh] min-h-[480px] w-full">
        <Image
          src="https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1800&q=80&auto=format&fit=crop"
          alt="Guitarist performing under stage light"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/70" />

        <div className="container relative flex h-full flex-col items-center justify-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300"
          >
            <span className="h-px w-6 bg-gold-400" />
            Our Philosophy
            <span className="h-px w-6 bg-gold-400" />
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-6 max-w-3xl text-balance font-display text-3xl font-medium leading-tight text-cream sm:text-4xl lg:text-5xl"
          >
            We believe an instrument should disappear in your hands —
            leaving only the music.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-1.5 border-b border-gold-400/40 pb-1 text-sm font-semibold text-gold-300 transition hover:border-gold-300 hover:text-gold-200"
            >
              Read our story
              <ArrowUpRight
                size={15}
                className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
