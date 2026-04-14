'use client';

const WORDS = [
  { text: 'Bergamot', style: 'normal' },
  { text: 'Iris', style: 'italic' },
  { text: 'Oud', style: 'normal' },
  { text: 'Saffron', style: 'italic' },
  { text: 'Cedar', style: 'normal' },
  { text: 'Amber', style: 'italic' },
  { text: 'Vetiver', style: 'normal' },
  { text: 'Musk', style: 'italic' },
  { text: 'Sandalwood', style: 'normal' },
  { text: 'Frankincense', style: 'italic' },
];

function MarqueeTrack({ reverse = false }: { reverse?: boolean }) {
  const direction = reverse ? 'animate-[marquee_50s_linear_infinite_reverse]' : 'animate-[marquee_50s_linear_infinite]';

  return (
    <div className="flex whitespace-nowrap">
      {[0, 1].map((copy) => (
        <div
          key={copy}
          className={`flex ${direction} gap-0`}
          aria-hidden={copy === 1}
          style={{ animationPlayState: 'running' }}
        >
          {WORDS.map((word, i) => (
            <span key={`${copy}-${i}`} className="flex items-center">
              <span
                className={`font-display text-[clamp(1.1rem,2.5vw,1.6rem)] font-light tracking-[0.08em] ${
                  word.style === 'italic'
                    ? 'italic text-gold/25'
                    : 'text-text/10'
                }`}
              >
                {word.text}
              </span>
              <span className="mx-8 inline-block h-1 w-1 rounded-full bg-gold/15" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative overflow-hidden py-12 md:py-20">
      {/* Two rows moving in opposite directions */}
      <MarqueeTrack />
      <div className="mt-4">
        <MarqueeTrack reverse />
      </div>
    </div>
  );
}
