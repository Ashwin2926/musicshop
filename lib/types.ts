export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
  count: number;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  images: string[];
  badge?: "New" | "Best Seller" | "Limited" | "Sale";
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  colors?: string[];
  inStock: boolean;
};

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
};
