import { Hero } from "@/components/hero";
import { BrandMarquee } from "@/components/brand-marquee";
import { CategoryGrid } from "@/components/category-grid";
import { EditorialStatement } from "@/components/editorial-statement";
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
      <EditorialStatement />
      <FeaturedProducts />
      <DeliveryFeatures />
      <Testimonials />
      <Newsletter />
    </>
  );
}
