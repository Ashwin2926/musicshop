"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/data";
import { SectionHeading } from "./section-heading";
import { ProductCard } from "./product-card";

export function FeaturedProducts() {
  const products = getFeaturedProducts().slice(0, 8);

  return (
    <section className="bg-ink-900/30 py-24">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Handpicked"
            title="Featured instruments"
            description="New arrivals, staff picks and the gear our customers keep coming back for."
          />
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gold-300 transition hover:text-gold-200"
          >
            View full shop
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
