'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fragrances } from '@/lib/fragrances';

gsap.registerPlugin(ScrollTrigger);

function FragrancePanel({
  frag,
  index,
}: {
  frag: (typeof fragrances)[0];
  index: number;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = panelRef.current;
      if (!el) return;

      // Entrance trigger per panel
      const inner = el.querySelectorAll('[data-reveal]');
      gsap.fromTo(
        inner,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: el,
            start: 'top 70%',
            once: true,
          },
        }
      );

      // Number parallax
      const bigNum = el.querySelector('.frag-big-num');
      if (bigNum) {
        gsap.to(bigNum, {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, panelRef);

    return () => ctx.revert();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={panelRef}
      className="relative min-h-[90vh] overflow-hidden border-t border-text/5 py-20 md:py-0"
    >
      {/* Giant background number */}
      <div className={`frag-big-num pointer-events-none absolute top-1/2 -translate-y-1/2 ${isEven ? 'right-[5%] md:right-[10%]' : 'left-[5%] md:left-[10%]'}`}>
        <span className="font-display text-[clamp(10rem,30vw,22rem)] font-light leading-none text-text/[0.03] select-none">
          {frag.number}
        </span>
      </div>

      {/* Content — alternating sides */}
      <div className={`relative mx-auto grid min-h-[90vh] max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-20 md:px-12 ${isEven ? '' : 'md:[direction:rtl]'}`}>
        {/* Name / identity side */}
        <div className={`flex flex-col ${isEven ? '' : 'md:[direction:ltr]'}`}>
          {/* Micro label */}
          <p data-reveal className="font-mono text-[10px] tracking-[0.35em] text-gold/50 uppercase">
            N° {frag.number} · {frag.year}
          </p>

          {/* Name — huge */}
          <h3
            data-reveal
            className="mt-4 font-display text-[clamp(3rem,8vw,6rem)] font-light leading-[0.9] tracking-[0.04em]"
          >
            {frag.name}
          </h3>

          {/* French subtitle */}
          <p
            data-reveal
            className="mt-3 font-display text-[clamp(1rem,2vw,1.3rem)] font-light italic tracking-[0.1em] text-gold"
          >
            {frag.subtitle}
          </p>

          {/* Description */}
          <p
            data-reveal
            className="mt-8 max-w-md font-body text-[14px] font-light leading-[1.9] text-text/55"
          >
            {frag.description}
          </p>

          {/* Concentration / Volume */}
          <div data-reveal className="mt-8 flex items-center gap-6">
            <span className="font-mono text-[10px] tracking-[0.25em] text-gold/60 uppercase">
              {frag.concentration}
            </span>
            <div className="h-px w-6 bg-gold/20" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
              {frag.volume}
            </span>
          </div>
        </div>

        {/* Notes side — pyramid visual */}
        <div className={`flex flex-col items-center justify-center ${isEven ? '' : 'md:[direction:ltr]'}`}>
          <div data-reveal className="relative w-full max-w-xs">
            {/* Notes pyramid */}
            {(['top', 'heart', 'base'] as const).map((cat, ci) => {
              const notes = frag.notes.filter((n) => n.category === cat);
              const pyramidWidths = ['w-[60%]', 'w-[80%]', 'w-full'];
              return (
                <div
                  key={cat}
                  className={`${pyramidWidths[ci]} mx-auto ${ci > 0 ? 'mt-px' : ''}`}
                >
                  <div className={`border border-text/8 px-5 py-4 ${ci === 0 ? 'rounded-t-sm' : ''} ${ci === 2 ? 'rounded-b-sm' : ''}`}>
                    <p className="text-center font-mono text-[8px] tracking-[0.35em] text-gold/40 uppercase">
                      {cat}
                    </p>
                    <div className="mt-2 flex justify-center gap-4">
                      {notes.map((n) => (
                        <span
                          key={n.name}
                          className="font-body text-[12px] font-light text-text/60"
                        >
                          {n.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Decorative vertical line through pyramid */}
            <div className="absolute top-0 bottom-0 left-1/2 -z-10 w-px -translate-x-1/2 bg-gold/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Collection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heading = sectionRef.current?.querySelector('.coll-heading');
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: heading, start: 'top 82%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef}>
      {/* Section intro */}
      <div className="px-6 py-24 text-center md:py-32 md:px-12">
        <p className="font-mono text-[10px] tracking-[0.35em] text-gold/50 uppercase">
          02 · Collection
        </p>
        <h2 className="coll-heading mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[1] tracking-[0.02em]">
          Five essences.
          <br />
          <span className="italic text-gold">No more is needed.</span>
        </h2>
      </div>

      {/* Fragrance panels */}
      {fragrances.map((frag, i) => (
        <FragrancePanel key={frag.id} frag={frag} index={i} />
      ))}
    </section>
  );
}
