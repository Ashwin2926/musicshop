"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { categories } from "@/lib/data";

export function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink-950/70 backdrop-blur-sm lg:hidden"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-sm flex-col overflow-y-auto border-l border-ink-700/60 bg-ink-900 p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg text-cream">Menu</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-200 hover:bg-ink-800 hover:text-gold-300"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="rounded-lg px-3 py-3 font-display text-lg text-cream transition hover:bg-ink-800 hover:text-gold-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-8 border-t border-ink-700/60 pt-6">
              <span className="px-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-400">
                Categories
              </span>
              <div className="mt-3 flex flex-col gap-1">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop?category=${cat.slug}`}
                    onClick={onClose}
                    className="rounded-lg px-3 py-2.5 text-sm text-ink-200 transition hover:bg-ink-800 hover:text-gold-300"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/shop"
              onClick={onClose}
              className="mt-8 rounded-full bg-gold-400 px-5 py-3 text-center text-sm font-semibold text-ink-950 transition hover:bg-gold-300"
            >
              Shop Now
            </Link>

            <p className="mt-6 text-xs leading-relaxed text-ink-500">
              Free nationwide delivery across Zimbabwe in 5–7 business days.
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
