import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { products, getProductBySlug, getRelatedProducts } from "@/lib/data";
import { ProductDetail } from "@/components/product-detail";
import { RelatedProducts } from "@/components/related-products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.brand}`,
    description: product.description,
  };
}

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <div>
      <div className="container pt-10">
        <nav className="flex items-center gap-1.5 text-xs text-ink-500">
          <Link href="/" className="hover:text-gold-300">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-gold-300">
            Shop
          </Link>
          <ChevronRight size={12} />
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-gold-300"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight size={12} />
          <span className="text-ink-300">{product.name}</span>
        </nav>
      </div>

      <div className="container py-10">
        <ProductDetail product={product} />
      </div>

      <RelatedProducts products={related} />
    </div>
  );
}
