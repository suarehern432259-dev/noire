'use client';

const WORDS = [
  'Bergamot',
  'Iris',
  'Oud',
  'Saffron',
  'Cedar',
  'Amber',
  'Vetiver',
  'Musk',
  'Sandalwood',
  'Frankincense',
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden py-10 md:py-16">
      {/* Top line */}
      <div className="gold-line" />

      {/* Marquee track */}
      <div className="mt-8 mb-8 flex whitespace-nowrap">
        <div
          className="flex animate-[marquee_40s_linear_infinite] gap-12"
          style={{ animationPlayState: 'running' }}
        >
          {[...WORDS, ...WORDS].map((word, i) => (
            <span
              key={i}
              className="font-display text-[clamp(1.2rem,3vw,2rem)] font-light italic tracking-[0.06em] text-text/15"
            >
              {word}
              <span className="mx-6 inline-block text-gold/30">·</span>
            </span>
          ))}
        </div>
        <div
          className="flex animate-[marquee_40s_linear_infinite] gap-12"
          aria-hidden
          style={{ animationPlayState: 'running' }}
        >
          {[...WORDS, ...WORDS].map((word, i) => (
            <span
              key={i}
              className="font-display text-[clamp(1.2rem,3vw,2rem)] font-light italic tracking-[0.06em] text-text/15"
            >
              {word}
              <span className="mx-6 inline-block text-gold/30">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom line */}
      <div className="gold-line" />
    </div>
  );
}
