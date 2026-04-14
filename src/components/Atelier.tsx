'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Atelier() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = sectionRef.current?.querySelectorAll('[data-fade]');
      if (elements?.length) {
        elements.forEach((el) => {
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip px-6 py-32 md:py-44"
    >
      {/* Full-width gold bg accent */}
      <div className="absolute inset-0 bg-dark" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section label */}
        <div className="mb-16 flex items-center gap-4" data-fade>
          <span className="font-mono text-[10px] tracking-[0.35em] text-gold uppercase">
            04
          </span>
          <div className="gold-line flex-1" />
          <span className="font-mono text-[10px] tracking-[0.35em] text-muted uppercase">
            L&apos;Atelier
          </span>
        </div>

        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          {/* Left — quote/text */}
          <div>
            <blockquote
              data-fade
              className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light italic leading-[1.3] text-text/90"
            >
              &ldquo;A perfume is a wound
              <br />
              that refuses to heal.
              <br />
              <span className="text-gold">That is its beauty.&rdquo;</span>
            </blockquote>
            <p
              data-fade
              className="mt-6 font-mono text-[10px] tracking-[0.3em] text-muted uppercase"
            >
              — The Founder
            </p>

            <p
              data-fade
              className="mt-12 max-w-md font-body text-[14px] font-light leading-[1.8] text-text/60"
            >
              Our atelier sits in a converted darkroom in Le Marais — three
              rooms, no signage, no retail. The space is deliberately spare:
              limestone floors, blackened oak tables, and a single window that
              we keep shuttered while composing.
            </p>
            <p
              data-fade
              className="mt-5 max-w-md font-body text-[14px] font-light leading-[1.8] text-text/60"
            >
              Visitors are received by appointment only, on the first
              Wednesday of each month.
            </p>
          </div>

          {/* Right — stats/details */}
          <div className="flex flex-col justify-between">
            {/* Abstract SVG — essence drop */}
            <div data-fade className="mb-12 flex justify-center md:justify-end">
              <svg
                width="120"
                height="180"
                viewBox="0 0 120 180"
                fill="none"
                className="text-gold opacity-20"
              >
                <path
                  d="M60 0 C60 0 120 80 120 120 C120 153.14 93.14 180 60 180 C26.86 180 0 153.14 0 120 C0 80 60 0 60 0Z"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
                <path
                  d="M60 30 C60 30 100 90 100 120 C100 142.09 82.09 160 60 160 C37.91 160 20 142.09 20 120 C20 90 60 30 60 30Z"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.5"
                />
                <circle cx="60" cy="120" r="8" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
              </svg>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-8">
              {[
                { label: 'Team', value: '3', unit: 'artisans' },
                { label: 'Ingredients', value: '87', unit: 'naturals' },
                { label: 'Maceration', value: '90', unit: 'days min.' },
                { label: 'Production', value: '200', unit: 'bottles / year' },
              ].map((stat) => (
                <div key={stat.label} data-fade className="border-l border-gold/15 pl-5">
                  <p className="font-mono text-[9px] tracking-[0.3em] text-muted uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-[2rem] font-light text-gold">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-body text-[11px] font-light text-text/40">
                    {stat.unit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
