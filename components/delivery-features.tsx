"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, PackageCheck, Headset } from "lucide-react";
import { SectionHeading } from "./section-heading";

const features = [
  {
    icon: Truck,
    title: "5–7 Day Delivery",
    description:
      "Nationwide delivery to Harare, Bulawayo, Mutare, Gweru and beyond — tracked from dispatch to doorstep.",
  },
  {
    icon: PackageCheck,
    title: "Secure Packaging",
    description:
      "Every instrument is climate-checked and double-boxed with reinforced corners for safe transit.",
  },
  {
    icon: ShieldCheck,
    title: "12-Month Warranty",
    description:
      "All new instruments are covered against manufacturing defects, backed by our local service team.",
  },
  {
    icon: Headset,
    title: "Real Human Support",
    description:
      "Questions before you buy? Reach our team on WhatsApp or phone — we know our gear inside out.",
  },
];

export function DeliveryFeatures() {
  return (
    <section id="delivery" className="container py-24">
      <SectionHeading
        eyebrow="Why Ashwin Shop"
        title="Delivered with care, anywhere in Zimbabwe"
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="rounded-xl2 border border-ink-700/60 bg-ink-900/50 p-7 transition hover:border-gold-500/40"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500/10 text-gold-400">
              <feature.icon size={20} />
            </span>
            <h3 className="mt-5 font-display text-lg text-cream">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-400">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
