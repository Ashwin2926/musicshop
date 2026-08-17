const brands = [
  "Yamaha",
  "Fender",
  "Gibson",
  "Roland",
  "Pearl",
  "Casio",
  "Shure",
  "Ibanez",
  "Korg",
  "Pioneer DJ",
  "Focusrite",
  "AKG",
];

export function BrandMarquee() {
  const loop = [...brands, ...brands];

  return (
    <section className="border-y border-ink-800 bg-ink-900/40 py-10">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-ink-500">
        Trusted by the brands you already play
      </p>
      <div className="group mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-16 group-hover:[animation-play-state:paused]">
          {loop.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="font-display text-xl tracking-wide text-ink-500 transition duration-300 hover:text-gold-300"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
