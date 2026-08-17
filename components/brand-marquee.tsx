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
    <section className="border-y border-ink-800 bg-ink-900/40 py-8">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-16">
          {loop.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="font-display text-xl tracking-wide text-ink-500 transition hover:text-gold-300"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
