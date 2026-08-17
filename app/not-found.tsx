import Link from "next/link";
import { Music2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400">
        <Music2 size={22} />
      </span>
      <h1 className="mt-6 font-display text-4xl text-cream">404</h1>
      <p className="mt-3 max-w-sm text-ink-300">
        This page hit a wrong note. It might have been moved, or it never
        existed.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-ink-950 transition hover:bg-gold-300"
      >
        Back to Home
      </Link>
    </div>
  );
}
