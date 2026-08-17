import Link from "next/link";
import { Facebook, Instagram, MapPin, Mail, Phone, Music2 } from "lucide-react";
import { categories } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-ink-700/60 bg-ink-950">
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 text-gold-400">
                <Music2 size={16} />
              </span>
              <span className="font-display text-xl text-cream">Ashwin Shop</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
              Premium instruments and studio gear, curated for Zimbabwean
              musicians — delivered nationwide in 5–7 business days.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-700 text-ink-300 transition hover:border-gold-400 hover:text-gold-300"
              >
                <Facebook size={15} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-700 text-ink-300 transition hover:border-gold-400 hover:text-gold-300"
              >
                <Instagram size={15} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-400">
              Shop
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    className="text-sm text-ink-300 transition hover:text-gold-300"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-400">
              Company
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <Link href="/about" className="text-sm text-ink-300 transition hover:text-gold-300">
                  About Ashwin Shop
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-ink-300 transition hover:text-gold-300">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-sm text-ink-300 transition hover:text-gold-300">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/about#delivery" className="text-sm text-ink-300 transition hover:text-gold-300">
                  Delivery & Returns
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-400">
              Get in Touch
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-ink-300">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-gold-400" />
                12 Sam Nujoma Street, Harare, Zimbabwe
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0 text-gold-400" />
                +263 77 123 4567
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 text-gold-400" />
                hello@ashwinshop.co.zw
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-700/60 pt-8 text-xs text-ink-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ashwin Shop. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>EcoCash</span>
            <span>ZIPIT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
