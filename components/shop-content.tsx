"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { categories, products } from "@/lib/data";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/utils";

type PriceBand = "all" | "under-100" | "100-500" | "500-1000" | "1000-plus";

const priceBands: { id: PriceBand; label: string }[] = [
  { id: "all", label: "All Prices" },
  { id: "under-100", label: "Under $100" },
  { id: "100-500", label: "$100 – $500" },
  { id: "500-1000", label: "$500 – $1,000" },
  { id: "1000-plus", label: "$1,000+" },
];

const sortOptions = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Highest Rated" },
] as const;

function matchesPriceBand(price: number, band: PriceBand) {
  switch (band) {
    case "under-100":
      return price < 100;
    case "100-500":
      return price >= 100 && price <= 500;
    case "500-1000":
      return price > 500 && price <= 1000;
    case "1000-plus":
      return price > 1000;
    default:
      return true;
  }
}

export function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [selected, setSelected] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [priceBand, setPriceBand] = useState<PriceBand>("all");
  const [sortBy, setSortBy] =
    useState<(typeof sortOptions)[number]["id"]>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleCategory = (slug: string) => {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const clearFilters = () => {
    setSelected([]);
    setPriceBand("all");
  };

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const categoryMatch =
        selected.length === 0 || selected.includes(p.category);
      const priceMatch = matchesPriceBand(p.price, priceBand);
      return categoryMatch && priceMatch;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

    return result;
  }, [selected, priceBand, sortBy]);

  const activeFilterCount = selected.length + (priceBand !== "all" ? 1 : 0);

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      <button
        type="button"
        onClick={() => setMobileFiltersOpen((v) => !v)}
        className="flex items-center justify-between rounded-xl2 border border-ink-700/60 bg-ink-900/60 px-4 py-3 text-sm text-cream lg:hidden"
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal size={15} />
          Filters
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold text-ink-950">
              {activeFilterCount}
            </span>
          )}
        </span>
        <span className="text-ink-400">{filtered.length} items</span>
      </button>

      <aside
        className={cn(
          "flex-col gap-8 lg:flex",
          mobileFiltersOpen ? "flex" : "hidden"
        )}
      >
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base text-cream">Category</h3>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs text-ink-400 hover:text-gold-300"
              >
                <X size={12} />
                Clear
              </button>
            )}
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {categories.map((cat) => (
              <label
                key={cat.slug}
                className="flex cursor-pointer items-center justify-between text-sm text-ink-300 transition hover:text-cream"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={selected.includes(cat.slug)}
                    onChange={() => toggleCategory(cat.slug)}
                    className="h-4 w-4 rounded border-ink-600 bg-ink-800 accent-gold-400"
                  />
                  {cat.name}
                </span>
                <span className="text-xs text-ink-500">{cat.count}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-base text-cream">Price</h3>
          <div className="mt-4 flex flex-col gap-3">
            {priceBands.map((band) => (
              <label
                key={band.id}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-300 transition hover:text-cream"
              >
                <input
                  type="radio"
                  name="price-band"
                  checked={priceBand === band.id}
                  onChange={() => setPriceBand(band.id)}
                  className="h-4 w-4 border-ink-600 bg-ink-800 accent-gold-400"
                />
                {band.label}
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-xl2 border border-gold-500/20 bg-gold-500/5 p-5 text-xs leading-relaxed text-ink-300">
          Every order ships with tracked, insured delivery — arriving within
          5–7 business days anywhere in Zimbabwe.
        </div>
      </aside>

      <div>
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-ink-400">
            Showing <span className="text-cream">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "product" : "products"}
          </p>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-full border border-ink-700 bg-ink-900 px-4 py-2 text-xs text-ink-200 focus:border-gold-400 focus:outline-none"
          >
            {sortOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl2 border border-ink-700/60 bg-ink-900/40 py-24 text-center">
            <p className="font-display text-lg text-cream">
              No instruments match those filters
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-gold-300"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {filtered.map((product, i) => (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (i % 6) * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
