"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Minus, Plus, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatUSD } from "@/lib/utils";
import { StarRating } from "./star-rating";
import { useCart } from "./cart-provider";

export function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<"description" | "specs">("description");
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCart();

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <div className="relative aspect-square overflow-hidden rounded-xl2 border border-ink-700/60 bg-ink-900">
          <Image
            src={`${product.images[activeImage]}?w=1000&q=85&auto=format&fit=crop`}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full border border-gold-500/30 bg-gold-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold-300 backdrop-blur">
              {product.badge}
            </span>
          )}
        </div>
        {product.images.length > 1 && (
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={img + i}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`relative h-20 w-20 overflow-hidden rounded-lg border transition ${
                  activeImage === i
                    ? "border-gold-400"
                    : "border-ink-700 opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={`${img}?w=200&q=80&auto=format&fit=crop`}
                  alt={`${product.name} view ${i + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
          {product.brand} · {product.categoryLabel}
        </p>
        <h1 className="mt-3 font-display text-3xl text-cream sm:text-4xl">
          {product.name}
        </h1>

        <div className="mt-4 flex items-center gap-3">
          <StarRating rating={product.rating} size={15} />
          <span className="text-sm text-ink-400">
            {product.rating.toFixed(1)} · {product.reviews} reviews
          </span>
        </div>

        <div className="mt-6 flex items-baseline gap-3">
          <span className="font-display text-3xl text-gold-300">
            {formatUSD(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-lg text-ink-500 line-through">
              {formatUSD(product.originalPrice)}
            </span>
          )}
        </div>

        <p className="mt-6 leading-relaxed text-ink-300">
          {product.description}
        </p>

        {product.colors && (
          <div className="mt-6">
            <p className="text-xs uppercase tracking-wide text-ink-400">
              Finish
            </p>
            <div className="mt-2 flex gap-2">
              {product.colors.map((c) => (
                <span
                  key={c}
                  className="h-7 w-7 rounded-full border-2 border-ink-700"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center rounded-full border border-ink-700">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-11 w-11 items-center justify-center text-ink-200 transition hover:text-gold-300"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-sm text-cream">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="flex h-11 w-11 items-center justify-center text-ink-200 transition hover:text-gold-300"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-400 px-8 py-3.5 text-sm font-semibold text-ink-950 transition hover:bg-gold-300 sm:flex-none"
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
          <button
            type="button"
            onClick={() => {
              addItem(product, quantity);
              openCart();
            }}
            className="inline-flex items-center justify-center rounded-full border border-ink-700 px-8 py-3.5 text-sm font-semibold text-cream transition hover:border-gold-400 hover:text-gold-300"
          >
            Buy Now
          </button>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl2 border border-gold-500/20 bg-gold-500/5 p-4 text-sm text-ink-300">
          <Truck size={18} className="mt-0.5 shrink-0 text-gold-400" />
          <div>
            <p className="text-cream">Estimated delivery: 5–7 business days</p>
            <p className="mt-0.5 text-xs text-ink-400">
              Nationwide across Zimbabwe, tracked from dispatch to your door.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-ink-400">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-gold-400" />
            12-month warranty
          </div>
          <div className="flex items-center gap-2">
            <RotateCcw size={14} className="text-gold-400" />
            7-day return window
          </div>
        </div>

        <div className="mt-10 border-t border-ink-800 pt-6">
          <div className="flex gap-6 border-b border-ink-800">
            <button
              type="button"
              onClick={() => setTab("description")}
              className={`pb-3 text-sm font-medium transition ${
                tab === "description"
                  ? "border-b-2 border-gold-400 text-cream"
                  : "text-ink-400 hover:text-ink-200"
              }`}
            >
              Highlights
            </button>
            <button
              type="button"
              onClick={() => setTab("specs")}
              className={`pb-3 text-sm font-medium transition ${
                tab === "specs"
                  ? "border-b-2 border-gold-400 text-cream"
                  : "text-ink-400 hover:text-ink-200"
              }`}
            >
              Specifications
            </button>
          </div>

          {tab === "description" ? (
            <ul className="mt-5 flex flex-col gap-3">
              {product.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-sm text-ink-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                  {h}
                </li>
              ))}
            </ul>
          ) : (
            <dl className="mt-5 flex flex-col gap-3">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between border-b border-ink-800/60 pb-3 text-sm"
                >
                  <dt className="text-ink-400">{spec.label}</dt>
                  <dd className="text-cream">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </motion.div>
    </div>
  );
}
