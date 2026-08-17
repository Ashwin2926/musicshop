"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, Music2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "./cart-provider";
import { MobileMenu } from "./mobile-menu";
import { CartDrawer } from "./cart-drawer";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-ink-700/60 bg-ink-950/85 backdrop-blur-lg"
            : "border-b border-transparent bg-gradient-to-b from-ink-950/70 to-transparent"
        )}
      >
        <div className="container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 text-gold-400">
              <Music2 size={16} />
            </span>
            <span className="font-display text-xl tracking-wide text-cream">
              Ashwin Shop
            </span>
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-200 transition hover:text-gold-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Search"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-ink-200 transition hover:bg-ink-800 hover:text-gold-300 sm:flex"
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              aria-label="Open cart"
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink-200 transition hover:bg-ink-800 hover:text-gold-300"
            >
              <ShoppingBag size={18} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-bold text-ink-950">
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink-200 transition hover:bg-ink-800 hover:text-gold-300 lg:hidden"
            >
              <Menu size={20} />
            </button>
            <Link
              href="/shop"
              className="ml-2 hidden rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-gold-300 lg:inline-flex"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={links} />
      <CartDrawer />
    </>
  );
}
