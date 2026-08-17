import { Hero } from "@/components/hero";
import { BrandMarquee } from "@/components/brand-marquee";
import { CategoryGrid } from "@/components/category-grid";
import { FeaturedProducts } from "@/components/featured-products";
import { DeliveryFeatures } from "@/components/delivery-features";
import { Testimonials } from "@/components/testimonials";
import { Newsletter } from "@/components/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <CategoryGrid />
      <FeaturedProducts />
      <DeliveryFeatures />
      <Testimonials />
      <Newsletter />
    </>
  );
}
