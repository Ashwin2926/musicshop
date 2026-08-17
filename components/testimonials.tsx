"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { StarRating } from "./star-rating";
import { SectionHeading } from "./section-heading";

export function Testimonials() {
  return (
    <section className="bg-ink-900/30 py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by musicians across Zimbabwe"
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="flex flex-col rounded-xl2 border border-ink-700/60 bg-ink-900/60 p-8 transition duration-300 hover:border-gold-500/30 hover:bg-ink-900/80"
            >
              <Quote className="text-gold-500/40" size={28} />
              <p className="mt-4 flex-1 font-display text-lg leading-relaxed text-ink-100">
                {t.quote}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full">
                  <Image
                    src={`${t.avatar}?w=100&q=80&auto=format&fit=crop&facepad=2`}
                    alt={t.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-cream">{t.name}</p>
                  <p className="text-xs text-ink-400">{t.location}</p>
                </div>
                <StarRating rating={t.rating} size={12} className="ml-auto" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
