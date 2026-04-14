'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Maison() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading lines reveal one by one
      const lines = sectionRef.current?.querySelectorAll('.maison-line');
      if (lines?.length) {
        lines.forEach((line, i) => {
          gsap.fromTo(
            line,
            { x: -30, opacity: 0, skewX: -2 },
            {
              x: 0,
              opacity: 1,
              skewX: 0,
              duration: 1.2,
              ease: 'expo.out',
              delay: i * 0.15,
              scrollTrigger: {
                trigger: line,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      }

      // Paragraph blocks
      const paras = sectionRef.current?.querySelectorAll('.maison-para');
      if (paras?.length) {
        gsap.fromTo(
          paras,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: paras[0],
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // Right decorative column
      const aside = sectionRef.current?.querySelector('.maison-aside');
      if (aside) {
        gsap.fromTo(
          aside,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: aside,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Decorative vertical text parallax
      gsap.to('.maison-vertical', {
        yPercent: -25,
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

  return (
    <section ref={sectionRef} className="relative overflow-x-clip px-6 py-32 md:px-12 md:py-44">
      {/* Decorative vertical text — edge accent */}
      <div className="maison-vertical pointer-events-none absolute right-4 top-[20%] hidden md:block">
        <p className="font-mono text-[9px] tracking-[0.5em] text-text/[0.04] uppercase [writing-mode:vertical-lr]">
          Niche Perfumery House · Paris · Since 2019
        </p>
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Section label — asymmetric */}
        <div className="mb-20 flex items-end gap-6">
          <span className="font-mono text-[10px] tracking-[0.35em] text-gold/50 uppercase">
            01
          </span>
          <div className="h-px flex-1 bg-gold/15" />
          <span className="font-display text-[clamp(2rem,4vw,3rem)] font-light italic text-gold/30">
            La Maison
          </span>
        </div>

        {/* Manifesto heading — large, offset */}
        <div className="md:ml-[8%]">
          <h2 className="font-display font-light leading-[1.1] tracking-[0.02em]">
            <span className="maison-line block text-[clamp(2rem,4.5vw,3.5rem)]">
              We do not create
            </span>
            <span className="maison-line block text-[clamp(2.5rem,5.5vw,4.5rem)] italic text-gold">
              fragrances.
            </span>
            <span className="maison-line mt-2 block text-[clamp(2rem,4.5vw,3.5rem)]">
              We distill
            </span>
            <span className="maison-line block text-[clamp(2.5rem,5.5vw,4.5rem)] italic text-gold">
              absence.
            </span>
          </h2>
        </div>

        {/* Body — asymmetric 3-column */}
        <div className="mt-20 grid gap-16 md:grid-cols-[1fr_1px_0.6fr] md:gap-0">
          {/* Left — manifesto text */}
          <div className="md:pr-16">
            <p className="maison-para max-w-lg font-body text-[14px] font-light leading-[1.9] text-text/60">
              NOIRE was founded on a single conviction: the most powerful
              scents are the ones you almost cannot name. They exist at the
              threshold of recognition — familiar enough to move you, strange
              enough to stay.
            </p>
            <p className="maison-para mt-6 max-w-lg font-body text-[14px] font-light leading-[1.9] text-text/60">
              Every composition begins in darkness. Not metaphorically — our
              atelier has no windows. We believe the nose sees what the eyes
              cannot. Each essence is built blind, ingredient by ingredient,
              until something irreversible takes shape.
            </p>
            <p className="maison-para mt-6 max-w-lg font-body text-[14px] font-light leading-[1.9] text-text/60">
              Five extraits. No seasons. No trends. Only what endures.
            </p>
          </div>

          {/* Divider */}
          <div className="hidden bg-gold/10 md:block" />

          {/* Right — facts, stacked vertically with gold accents */}
          <div className="maison-aside md:pl-12">
            <div className="space-y-10">
              {[
                { label: 'Founded', value: '2019', italic: false },
                { label: 'Atelier', value: 'Le Marais, Paris III', italic: true },
                { label: 'Compositions', value: 'V', italic: false },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-[9px] tracking-[0.35em] text-gold/40 uppercase">
                    {item.label}
                  </p>
                  <p
                    className={`mt-2 font-display text-[${item.italic ? '1.1rem' : '2rem'}] font-light ${
                      item.italic ? 'italic text-text/70' : 'text-gold/60'
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              ))}

              {/* Closing statement */}
              <div className="border-t border-gold/10 pt-8">
                <p className="font-body text-[12px] font-light leading-relaxed text-text/35">
                  No celebrity endorsements.
                  <br />
                  No seasonal collections.
                  <br />
                  No compromise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
