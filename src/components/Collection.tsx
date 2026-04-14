'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fragrances } from '@/lib/fragrances';

gsap.registerPlugin(ScrollTrigger);

export default function Collection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading
      const heading = sectionRef.current?.querySelector('.coll-heading');
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: heading, start: 'top 85%', once: true },
          }
        );
      }

      // Cards stagger
      const cards = sectionRef.current?.querySelectorAll('.frag-card');
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            stagger: { amount: 0.6, from: 'random' },
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.35em] text-gold uppercase">
            02
          </span>
          <div className="gold-line flex-1" />
          <span className="font-mono text-[10px] tracking-[0.35em] text-muted uppercase">
            Collection
          </span>
        </div>

        {/* Heading */}
        <h2 className="coll-heading mb-20 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-[0.02em]">
          Five essences.
          <br />
          <span className="italic text-gold">No more is needed.</span>
        </h2>

        {/* Fragrance cards */}
        <div className="space-y-0">
          {fragrances.map((frag, i) => (
            <article
              key={frag.id}
              className="frag-card group border-t border-text/10 py-10 md:py-14"
            >
              <div className="grid items-start gap-6 md:grid-cols-[80px_1fr_1.2fr] md:gap-10">
                {/* Number */}
                <div className="flex items-baseline gap-3 md:flex-col md:gap-1">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-muted">
                    N°
                  </span>
                  <span className="font-display text-[2.5rem] font-light leading-none text-gold/60 transition-colors duration-500 group-hover:text-gold">
                    {frag.number}
                  </span>
                </div>

                {/* Name + description */}
                <div>
                  <h3 className="font-display text-[clamp(1.5rem,3vw,2.2rem)] font-light tracking-[0.08em] transition-colors duration-500 group-hover:text-gold">
                    {frag.name}
                  </h3>
                  <p className="mt-1 font-display text-[14px] font-light italic text-muted">
                    {frag.subtitle}
                  </p>
                  <p className="mt-4 max-w-md font-body text-[13px] font-light leading-[1.8] text-text/60">
                    {frag.description}
                  </p>
                </div>

                {/* Notes */}
                <div className="flex flex-wrap gap-x-10 gap-y-6 md:justify-end">
                  {(['top', 'heart', 'base'] as const).map((cat) => {
                    const notes = frag.notes.filter((n) => n.category === cat);
                    return (
                      <div key={cat}>
                        <p className="font-mono text-[9px] tracking-[0.3em] text-gold/50 uppercase">
                          {cat}
                        </p>
                        <div className="mt-2 space-y-1">
                          {notes.map((n) => (
                            <p
                              key={n.name}
                              className="font-body text-[12px] font-light text-text/70"
                            >
                              {n.name}
                            </p>
                          ))}
                        </div>
                      </div>
                    );
                  })}

                  {/* Meta */}
                  <div className="hidden md:block">
                    <p className="font-mono text-[9px] tracking-[0.3em] text-gold/50 uppercase">
                      {frag.concentration}
                    </p>
                    <p className="mt-2 font-body text-[12px] font-light text-text/50">
                      {frag.volume}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-text/30">
                      {frag.year}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom border glow on last */}
              {i === fragrances.length - 1 && (
                <div className="mt-10 border-t border-text/10 md:mt-14" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
