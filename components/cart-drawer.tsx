"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Truck, X } from "lucide-react";
import { formatUSD } from "@/lib/utils";
import { useCart } from "./cart-provider";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-ink-950/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-ink-700/60 bg-ink-900"
          >
            <div className="flex items-center justify-between border-b border-ink-700/60 px-6 py-5">
              <span className="flex items-center gap-2 font-display text-lg text-cream">
                <ShoppingBag size={18} className="text-gold-400" />
                Your Cart
              </span>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-200 hover:bg-ink-800 hover:text-gold-300"
              >
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag size={36} className="text-ink-600" />
                <p className="text-ink-300">Your cart is empty.</p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="mt-2 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-gold-300"
                >
                  Browse the Shop
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <ul className="flex flex-col gap-5">
                    {items.map((item) => (
                      <li key={item.slug} className="flex gap-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-ink-800">
                          <Image
                            src={`${item.image}?w=200&q=80&auto=format&fit=crop`}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[11px] uppercase tracking-wide text-ink-400">
                                {item.brand}
                              </p>
                              <p className="font-display text-sm text-cream">
                                {item.name}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.slug)}
                              aria-label={`Remove ${item.name}`}
                              className="text-ink-500 transition hover:text-ember"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-ink-700 text-ink-200">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.slug, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="flex h-7 w-7 items-center justify-center transition hover:text-gold-300"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-6 text-center text-xs">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.slug, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="flex h-7 w-7 items-center justify-center transition hover:text-gold-300"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <span className="text-sm font-medium text-gold-300">
                              {formatUSD(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-ink-700/60 px-6 py-5">
                  <div className="mb-3 flex items-start gap-2 rounded-lg border border-gold-500/20 bg-gold-500/5 px-3 py-2.5 text-xs text-ink-300">
                    <Truck size={14} className="mt-0.5 shrink-0 text-gold-400" />
                    Estimated delivery across Zimbabwe: 5–7 business days.
                  </div>
                  <div className="flex items-center justify-between text-sm text-ink-300">
                    <span>Subtotal</span>
                    <span className="font-display text-lg text-cream">
                      {formatUSD(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-500">
                    Shipping and taxes calculated at checkout.
                  </p>
                  <button
                    type="button"
                    className="mt-4 w-full rounded-full bg-gold-400 py-3 text-sm font-semibold text-ink-950 transition hover:bg-gold-300"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
