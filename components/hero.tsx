"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Truck } from "lucide-react";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="group/hero relative overflow-hidden bg-ink-950"
    >
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-ember/10 blur-[120px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/hero:opacity-100"
        style={{
          background:
            "radial-gradient(500px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(205,154,74,0.08), transparent 65%)",
        }}
      />

      <div className="container relative grid gap-14 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-300"
          >
            <Truck size={13} />
            Nationwide delivery in 5–7 days
          </motion.span>

          <h1 className="mt-6 text-balance font-display text-4xl font-medium leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="block"
              >
                Instruments for every
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
                className="block text-gold-400"
              >
                stage of your sound.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-ink-300"
          >
            Curated guitars, pianos, drums and studio gear from the brands
            professionals trust — delivered straight to your door anywhere in
            Zimbabwe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-gold-300"
            >
              Shop the Collection
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-ink-700 px-7 py-3.5 text-sm font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-300"
            >
              Our Story
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-800 pt-8"
          >
            <div>
              <p className="font-display text-2xl text-cream">500+</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-ink-400">
                Instruments in stock
              </p>
            </div>
            <div className="border-l border-ink-800 pl-6">
              <p className="font-display text-2xl text-cream">10</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-ink-400">
                Cities delivered to
              </p>
            </div>
            <div className="border-l border-ink-800 pl-6">
              <p className="font-display text-2xl text-cream">4.8/5</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-ink-400">
                Customer rating
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="pointer-events-none absolute -inset-3 hidden rounded-xl2 border border-gold-500/20 sm:block" />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl2 border border-ink-700/60 shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=1200&q=80&auto=format&fit=crop"
              alt="Electric guitar in warm studio light"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover transition duration-700 group-hover/hero:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
            <span className="absolute right-5 top-5 rounded-full border border-cream/20 bg-ink-950/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/80 backdrop-blur">
              Est. 2019
            </span>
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
