'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Source',
    subtitle: 'la matière',
    description:
      'Raw materials hand-selected from six continents. Iris from Florence, oud from Assam, sandalwood from Mysore. We buy small. We buy rare.',
  },
  {
    number: '02',
    title: 'Extract',
    subtitle: "l'essence",
    description:
      'Cold pressing, steam distillation, enfleurage. No synthetics, no shortcuts. Each extraction is performed in our atelier — never outsourced.',
  },
  {
    number: '03',
    title: 'Compose',
    subtitle: "l'accord",
    description:
      'Our nose works alone, in total darkness. Compositions evolve over months. Each formula is tested on skin — never paper — for a minimum of twelve hours.',
  },
  {
    number: '04',
    title: 'Rest',
    subtitle: 'le repos',
    description:
      'Every finished extrait rests for ninety days in blackened glass. Time marries the accords. What emerges is not what went in.',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heading = sectionRef.current?.querySelector('.proc-heading');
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

      const cards = sectionRef.current?.querySelectorAll('.proc-step');
      if (cards?.length) {
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.0,
              ease: 'power3.out',
              delay: i * 0.1,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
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
            03
          </span>
          <div className="gold-line flex-1" />
          <span className="font-mono text-[10px] tracking-[0.35em] text-muted uppercase">
            Processus
          </span>
        </div>

        {/* Heading */}
        <h2 className="proc-heading mb-20 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-[0.02em]">
          From earth to glass.
          <br />
          <span className="italic text-gold">Nothing is rushed.</span>
        </h2>

        {/* Steps grid */}
        <div className="grid gap-px md:grid-cols-2">
          {steps.map((step) => (
            <div
              key={step.number}
              className="proc-step group relative border border-text/5 p-8 transition-colors duration-500 hover:border-gold/20 md:p-12"
            >
              {/* Number */}
              <span className="font-mono text-[11px] tracking-[0.3em] text-gold/40 transition-colors duration-500 group-hover:text-gold">
                {step.number}
              </span>

              {/* Title */}
              <h3 className="mt-4 font-display text-[clamp(1.8rem,3.5vw,2.5rem)] font-light tracking-[0.06em]">
                {step.title}
              </h3>
              <p className="mt-1 font-display text-[14px] font-light italic text-muted">
                {step.subtitle}
              </p>

              {/* Description */}
              <p className="mt-6 max-w-sm font-body text-[13px] font-light leading-[1.8] text-text/60">
                {step.description}
              </p>

              {/* Gold corner accent */}
              <div className="absolute right-4 top-4 h-4 w-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute right-0 top-0 h-full w-px bg-gold/30" />
                <div className="absolute right-0 top-0 h-px w-full bg-gold/30" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
