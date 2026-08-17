# Ashwin Shop — Music Instruments Shop (Zimbabwe)

A high-end, fully responsive storefront concept for an online musical
instruments retailer delivering nationwide across Zimbabwe in 5–7 business
days. Built with Next.js 14 (App Router), TypeScript and Tailwind CSS.

This is a **frontend-only** build — all product, category and review data is
dummy data in [`lib/data.ts`](lib/data.ts), and product photography is pulled
live from Unsplash. There is no backend/API; "Add to Cart" and checkout are
fully interactive on the client (persisted to `localStorage`) but do not
process real payments.

## Pages

- `/` — Home: hero, brand strip, category showcase, featured products,
  delivery trust section, testimonials, newsletter signup
- `/shop` — Full catalogue with category/price filtering and sorting
- `/product/[slug]` — Product detail with gallery, specs and related items
- `/about` — Brand story, values, delivery & returns info
- `/contact` — Contact form, showroom info, WhatsApp link, map

## Getting Started

This project was scaffolded without installing dependencies locally. To run
it (locally or via Vercel), install and start the dev server:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this repo to GitHub (or another Git provider).
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No environment variables
   are required.
4. Deploy — Vercel will run `npm install` and `next build` automatically.

## Tech

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS with a custom dark/gold design system
- Framer Motion for entrance/scroll animations
- lucide-react for icons
- Remote images served from `images.unsplash.com` (configured in
  `next.config.mjs`)

## Notes for going further

- Swap `lib/data.ts` for a real product API/CMS when a backend is ready.
- Checkout button in the cart drawer is a placeholder — wire it up to a
  payment provider (e.g. Paynow, Stripe) when ready to go live.
