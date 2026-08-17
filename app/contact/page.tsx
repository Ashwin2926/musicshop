import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Ashwin Shop team — questions about instruments, orders or delivery across Zimbabwe.",
};

export default function ContactPage() {
  return (
    <div className="container py-20">
      <SectionHeading
        eyebrow="Contact"
        title="We'd love to hear from you"
        description="Whether you're choosing your first guitar or outfitting a studio, our team is here to help."
        align="center"
        className="mx-auto"
      />

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <div className="rounded-xl2 border border-ink-700/60 bg-ink-900/50 p-7">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" />
              <div>
                <p className="text-sm font-medium text-cream">Showroom</p>
                <p className="mt-1 text-sm text-ink-400">
                  12 Sam Nujoma Street, Harare, Zimbabwe
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-gold-400" />
              <div>
                <p className="text-sm font-medium text-cream">Phone / WhatsApp</p>
                <p className="mt-1 text-sm text-ink-400">+263 77 123 4567</p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-gold-400" />
              <div>
                <p className="text-sm font-medium text-cream">Email</p>
                <p className="mt-1 text-sm text-ink-400">hello@ashwinshop.co.zw</p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-gold-400" />
              <div>
                <p className="text-sm font-medium text-cream">Hours</p>
                <p className="mt-1 text-sm text-ink-400">
                  Mon – Sat, 9:00 – 18:00 CAT
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/263771234567"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
          >
            <MessageCircle size={16} />
            Chat with us on WhatsApp
          </a>

          <div className="overflow-hidden rounded-xl2 border border-ink-700/60">
            <iframe
              title="Ashwin Shop showroom location in Harare"
              src="https://maps.google.com/maps?q=Harare%2C%20Zimbabwe&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-64 w-full grayscale invert-[92%]"
              loading="lazy"
            />
          </div>
        </div>

        <div className="rounded-xl2 border border-ink-700/60 bg-ink-900/50 p-7 sm:p-9">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
