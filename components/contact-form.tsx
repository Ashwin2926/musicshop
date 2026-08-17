"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl2 border border-emerald-500/30 bg-emerald-500/10 px-6 py-16 text-center">
        <CheckCircle2 size={32} className="text-emerald-300" />
        <p className="mt-4 font-display text-lg text-cream">
          Message  sent — thank you!
        </p>
        <p className="mt-2 max-w-sm text-sm text-ink-300">
          Our team typically replies within one business day. For anything
          urgent, WhatsApp us directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-wide text-ink-400">
            Full Name
          </label>
          <input
            required
            type="text"
            placeholder="Tapiwa Chikafu"
            className="mt-2 w-full rounded-lg border border-ink-700 bg-ink-900/60 px-4 py-3 text-sm text-cream placeholder:text-ink-600 focus:border-gold-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-ink-400">
            Phone Number
          </label>
          <input
            type="tel"
            placeholder="+263 77 000 0000"
            className="mt-2 w-full rounded-lg border border-ink-700 bg-ink-900/60 px-4 py-3 text-sm text-cream placeholder:text-ink-600 focus:border-gold-400 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-wide text-ink-400">
          Email Address
        </label>
        <input
          required
          type="email"
          placeholder="you@email.com"
          className="mt-2 w-full rounded-lg border border-ink-700 bg-ink-900/60 px-4 py-3 text-sm text-cream placeholder:text-ink-600 focus:border-gold-400 focus:outline-none"
        />
      </div>

      <div>
        <label className="text-xs uppercase tracking-wide text-ink-400">
          How can we help?
        </label>
        <textarea
          required
          rows={5}
          placeholder="Tell us what you're looking for, or ask about an order..."
          className="mt-2 w-full resize-none rounded-lg border border-ink-700 bg-ink-900/60 px-4 py-3 text-sm text-cream placeholder:text-ink-600 focus:border-gold-400 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-ink-950 transition hover:bg-gold-300"
      >
        Send Message
        <Send size={15} />
      </button>
    </form>
  );
}
