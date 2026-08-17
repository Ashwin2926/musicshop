import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopContent } from "@/components/shop-content";

export const metadata: Metadata = {
  title: "Shop All Instruments",
  description:
    "Browse guitars, pianos, drums, DJ gear and studio equipment — delivered across Zimbabwe in 5–7 business days.",
};

export default function ShopPage() {
  return (
    <div className="container py-14">
      <div className="mb-10 max-w-2xl">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
          <span className="h-px w-6 bg-gold-400" />
          The Collection
        </span>
        <h1 className="mt-4 font-display text-3xl text-cream sm:text-4xl">
          Shop All Instruments
        </h1>
        <p className="mt-4 text-ink-300">
          Every piece is inspected before dispatch and delivered nationwide
          in 5–7 business days.
        </p>
      </div>

      <Suspense fallback={<div className="text-ink-400">Loading products…</div>}>
        <ShopContent />
      </Suspense>
    </div>
  );
}
