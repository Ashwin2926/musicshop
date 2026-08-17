import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Truck, MapPin, ShieldCheck, Clock } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Ashwin Shop is Zimbabwe's home for premium musical instruments — curated gear, honest advice, and nationwide delivery in 5–7 business days.",
};

const cities = [
  "Harare",
  "Bulawayo",
  "Mutare",
  "Gweru",
  "Kwekwe",
  "Masvingo",
  "Kadoma",
  "Chinhoyi",
  "Victoria Falls",
  "Marondera",
];

const values = [
  {
    title: "Curated, not crowded",
    description:
      "Every instrument in our catalogue is chosen for tone, build quality and value — no filler, no guesswork.",
  },
  {
    title: "Honest guidance",
    description:
      "Our team plays what we sell. Reach out before you buy and get advice from real musicians, not a script.",
  },
  {
    title: "Built for Zimbabwe",
    description:
      "Packaging designed for our roads and climate, pricing in USD, and support that understands local logistics.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-ink-800">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1461784180009-27c1303a64b6?w=1600&q=70&auto=format&fit=crop"
            alt="Concert stage lighting"
            fill
            priority
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950 to-ink-950" />
        </div>
        <div className="container relative py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-300">
            Our Story
          </span>
          <h1 className="mx-auto mt-6 max-w-2xl text-balance font-display text-4xl text-cream sm:text-5xl">
            Sound is a craft. We&apos;re here to help you build yours.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-ink-300">
            Ashwin Shop started in Harare with a simple idea — Zimbabwean
            musicians deserve the same access to quality instruments as
            anywhere else in the world, without the wait or the guesswork.
          </p>
        </div>
      </section>

      <section className="container py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl2 border border-ink-700/60">
            <Image
              src="https://images.unsplash.com/photo-1524650359799-842906ca1c06?w=900&q=80&auto=format&fit=crop"
              alt="Instrument workshop"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Since 2019"
              title="From a small Harare studio to a nationwide catalogue"
            />
            <p className="mt-6 leading-relaxed text-ink-300">
              What began as a handful of session guitars for hire grew into a
              full catalogue spanning guitars, pianos, drums, DJ gear and
              studio equipment — sourced from brands trusted by working
              musicians worldwide, and shipped to every corner of Zimbabwe.
            </p>
            <p className="mt-4 leading-relaxed text-ink-300">
              We still test everything we sell. If it wouldn&apos;t sit in our own
              rehearsal room, it doesn&apos;t make the catalogue.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-ink-950 transition hover:bg-gold-300"
            >
              Explore the Shop
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-24 grid gap-6 sm:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-xl2 border border-ink-700/60 bg-ink-900/50 p-7"
            >
              <h3 className="font-display text-lg text-cream">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-400">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="delivery" className="border-t border-ink-800 bg-ink-900/30 py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Delivery & Returns"
            title="Nationwide delivery, done right"
            align="center"
            className="mx-auto"
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl2 border border-ink-700/60 bg-ink-900/60 p-7">
              <Truck className="text-gold-400" size={22} />
              <h3 className="mt-4 font-display text-lg text-cream">
                5–7 Business Days
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">
                Every order is dispatched from our Harare warehouse within 48
                hours and delivered nationwide within 5 to 7 business days.
              </p>
            </div>
            <div className="rounded-xl2 border border-ink-700/60 bg-ink-900/60 p-7">
              <Clock className="text-gold-400" size={22} />
              <h3 className="mt-4 font-display text-lg text-cream">
                Tracked From Dispatch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">
                Get SMS and WhatsApp updates as your order moves from our
                warehouse to your door — no guessing where it is.
              </p>
            </div>
            <div className="rounded-xl2 border border-ink-700/60 bg-ink-900/60 p-7">
              <ShieldCheck className="text-gold-400" size={22} />
              <h3 className="mt-4 font-display text-lg text-cream">
                7-Day Returns
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">
                Not the right fit? Return it within 7 days of delivery in
                original condition for a full refund.
              </p>
            </div>
          </div>

          <div className="mt-14 rounded-xl2 border border-ink-700/60 bg-ink-900/60 p-8">
            <div className="flex items-center gap-2 text-sm text-cream">
              <MapPin size={16} className="text-gold-400" />
              We currently deliver to
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {cities.map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-ink-700 px-4 py-1.5 text-xs text-ink-300"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
