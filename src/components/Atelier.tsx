'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Atelier() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Quote reveal — word by word
      const words = sectionRef.current?.querySelectorAll('.quote-word');
      if (words?.length) {
        gsap.fromTo(
          words,
          { opacity: 0.08 },
          {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: '.atelier-quote',
              start: 'top 75%',
              once: true,
            },
          }
        );
      }

      // Attribution
      gsap.fromTo(
        '.atelier-attr',
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.atelier-attr',
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Bottom content stagger
      const items = sectionRef.current?.querySelectorAll('[data-fade]');
      if (items?.length) {
        items.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.0,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      }

      // SVG drop shape parallax
      gsap.to('.atelier-drop', {
        yPercent: -30,
        rotation: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const quoteText =
    'A perfume is a wound that refuses to heal. That is its beauty.';
  const quoteWords = quoteText.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip"
    >
      {/* Dark background */}
      <div className="absolute inset-0 bg-dark" />

      {/* Decorative SVG — large essence drop, offset */}
      <div className="atelier-drop pointer-events-none absolute -right-20 top-20 md:right-[5%] md:top-10">
        <svg
          width="300"
          height="450"
          viewBox="0 0 300 450"
          fill="none"
          className="text-gold/[0.04] md:h-[500px] md:w-auto"
        >
          <path
            d="M150 0 C150 0 300 200 300 300 C300 383 233 450 150 450 C67 450 0 383 0 300 C0 200 150 0 150 0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-12">
        {/* Quote section — full height */}
        <div className="flex min-h-screen flex-col justify-center py-32 md:py-44">
          {/* Section label */}
          <p className="font-mono text-[10px] tracking-[0.35em] text-gold/40 uppercase">
            04 · L&apos;Atelier
          </p>

          {/* Giant quote */}
          <blockquote className="atelier-quote mt-12 max-w-4xl">
            <p className="font-display text-[clamp(2rem,5vw,4.5rem)] font-light leading-[1.2] tracking-[0.01em]">
              {quoteWords.map((word, i) => (
                <span key={i}>
                  <span
                    className={`quote-word inline-block ${
                      word === 'wound' || word === 'beauty.'
                        ? 'italic text-gold'
                        : ''
                    }`}
                  >
                    {word}
                  </span>{' '}
                </span>
              ))}
            </p>
          </blockquote>

          {/* Attribution — offset to the right */}
          <div className="atelier-attr mt-10 flex items-center gap-4 md:ml-16">
            <div className="h-px w-12 bg-gold/30" />
            <p className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">
              The Founder
            </p>
          </div>
        </div>

        {/* Lower section — stats + text */}
        <div className="grid gap-16 border-t border-text/5 py-24 md:grid-cols-[1fr_1px_1fr] md:gap-0 md:py-32">
          {/* Left — description */}
          <div data-fade className="md:pr-16">
            <p className="font-body text-[14px] font-light leading-[1.9] text-text/55">
              Our atelier sits in a converted darkroom in Le Marais — three
              rooms, no signage, no retail. The space is deliberately spare:
              limestone floors, blackened oak tables, and a single window
              that we keep shuttered while composing.
            </p>
            <p className="mt-6 font-body text-[14px] font-light leading-[1.9] text-text/55">
              Visitors are received by appointment only, on the first
              Wednesday of each month.
            </p>
          </div>

          {/* Divider */}
          <div className="hidden bg-text/5 md:block" />

          {/* Right — stats */}
          <div data-fade className="grid grid-cols-2 gap-y-10 md:pl-16">
            {[
              { label: 'Team', value: '3', unit: 'artisans' },
              { label: 'Ingredients', value: '87', unit: 'naturals' },
              { label: 'Maceration', value: '90', unit: 'days min.' },
              { label: 'Production', value: '200', unit: 'bottles / year' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[2.5rem] font-light leading-none text-gold/40">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-[8px] tracking-[0.3em] text-muted uppercase">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-body text-[11px] font-light text-text/30">
                  {stat.unit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
