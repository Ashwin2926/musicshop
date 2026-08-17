"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function CategoryGrid() {
  const featured = categories.slice(0, 6);

  return (
    <section className="container py-24">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Browse"
          title="Shop by category"
          description="From first instruments to stage-ready professional gear — find exactly what your sound needs."
        />
        <Link
          href="/shop"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gold-300 transition hover:text-gold-200"
        >
          View all categories
          <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-6 lg:grid-rows-2">
        {featured.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className={
              i === 0
                ? "col-span-2 lg:col-span-3 lg:row-span-2"
                : i === 1
                ? "col-span-2 lg:col-span-3"
                : "col-span-1 lg:col-span-3 xl:col-span-1"
            }
          >
            <Link
              href={`/shop?category=${cat.slug}`}
              className="group relative flex h-full min-h-[190px] flex-col justify-end overflow-hidden rounded-xl2 border border-ink-700/60 transition duration-300 hover:border-gold-500/40"
            >
              <Image
                src={`${cat.image}?w=900&q=80&auto=format&fit=crop`}
                alt={cat.name}
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/30 to-transparent" />
              <span className="absolute right-5 top-5 font-display text-xs text-cream/50 transition group-hover:text-gold-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative p-5">
                <p className="font-display text-lg text-cream">{cat.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-300">
                  {cat.count} products
                  <ArrowUpRight
                    size={12}
                    className="translate-x-0 text-gold-400 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
