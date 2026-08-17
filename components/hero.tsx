"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Truck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-ember/10 blur-[120px]" />

      <div className="container relative grid gap-14 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-300">
            <Truck size={13} />
            Nationwide delivery in 5–7 days
          </span>

          <h1 className="mt-6 text-balance font-display text-4xl font-medium leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
            Instruments for every
            <span className="block text-gold-400">stage of your sound.</span>
          </h1>

          <p className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-ink-300">
            Curated guitars, pianos, drums and studio gear from the brands
            professionals trust — delivered straight to your door anywhere in
            Zimbabwe.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition hover:bg-gold-300"
            >
              Shop the Collection
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-ink-700 px-7 py-3.5 text-sm font-semibold text-cream transition hover:border-gold-400 hover:text-gold-300"
            >
              Our Story
            </Link>
          </div>

          <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-800 pt-8">
            <div>
              <p className="font-display text-2xl text-cream">500+</p>
              <p className="mt-1 text-xs text-ink-400">Instruments in stock</p>
            </div>
            <div>
              <p className="font-display text-2xl text-cream">10</p>
              <p className="mt-1 text-xs text-ink-400">Cities delivered to</p>
            </div>
            <div>
              <p className="font-display text-2xl text-cream">4.8/5</p>
              <p className="mt-1 text-xs text-ink-400">Customer rating</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl2 border border-ink-700/60 shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=1200&q=80&auto=format&fit=crop"
              alt="Electric guitar in warm studio light"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -bottom-6 -left-6 hidden w-56 rounded-xl2 border border-ink-700/60 bg-ink-900/90 p-4 shadow-card backdrop-blur sm:block"
          >
            <div className="relative h-28 w-full overflow-hidden rounded-lg">
              <Image
                src="https://images.unsplash.com/photo-1470019693664-1d202d2c0907?w=400&q=80&auto=format&fit=crop"
                alt="Digital piano keys"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 font-display text-sm text-cream">
              Yamaha P-125
            </p>
            <p className="text-xs text-gold-300">$649.00</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
