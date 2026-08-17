"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatUSD } from "@/lib/utils";
import { StarRating } from "./star-rating";
import { useCart } from "./cart-provider";

const badgeStyles: Record<string, string> = {
  New: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "Best Seller": "bg-gold-500/15 text-gold-300 border-gold-500/30",
  Limited: "bg-ember/15 text-orange-300 border-ember/30",
  Sale: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl2 border border-ink-700/60 bg-ink-800/60 transition duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-card">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-ink-900"
      >
        <Image
          src={`${product.images[0]}?w=800&q=80&auto=format&fit=crop`}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide backdrop-blur ${badgeStyles[product.badge]}`}
          >
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            addItem(product, 1);
          }}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-cream text-ink-900 opacity-0 shadow-lg transition duration-300 hover:bg-gold-400 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Plus size={18} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-[11px] uppercase tracking-wide text-ink-400">
          {product.brand}
        </span>
        <Link
          href={`/product/${product.slug}`}
          className="font-display text-base text-cream transition hover:text-gold-300"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} size={12} />
          <span className="text-xs text-ink-400">({product.reviews})</span>
        </div>
        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="font-display text-lg text-gold-300">
            {formatUSD(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-ink-500 line-through">
              {formatUSD(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
