'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Maison() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      const heading = sectionRef.current?.querySelector('.maison-heading');
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      // Philosophy lines stagger
      const lines = sectionRef.current?.querySelectorAll('.maison-line');
      if (lines?.length) {
        gsap.fromTo(
          lines,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: lines[0],
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // Right column decorative
      const aside = sectionRef.current?.querySelector('.maison-aside');
      if (aside) {
        gsap.fromTo(
          aside,
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: aside,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative px-6 py-32 md:py-44"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.35em] text-gold uppercase">
            01
          </span>
          <div className="gold-line flex-1" />
          <span className="font-mono text-[10px] tracking-[0.35em] text-muted uppercase">
            La Maison
          </span>
        </div>

        <div className="grid gap-16 md:grid-cols-[1.2fr_0.8fr] md:gap-24">
          {/* Left — manifesto */}
          <div>
            <h2 className="maison-heading font-display text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.1] tracking-[0.02em]">
              We do not create
              <br />
              <span className="italic text-gold">fragrances.</span>
              <br />
              We distill
              <br />
              <span className="italic text-gold">absence.</span>
            </h2>

            <div className="mt-14 space-y-6">
              <p className="maison-line max-w-lg font-body text-[15px] font-light leading-[1.8] text-text/80">
                NOIRE was founded on a single conviction: the most powerful
                scents are the ones you almost cannot name. They exist at the
                threshold of recognition — familiar enough to move you, strange
                enough to stay.
              </p>
              <p className="maison-line max-w-lg font-body text-[15px] font-light leading-[1.8] text-text/80">
                Every composition begins in darkness. Not metaphorically — our
                atelier has no windows. We believe the nose sees what the eyes
                cannot. Each essence is built blind, ingredient by ingredient,
                until something irreversible takes shape.
              </p>
              <p className="maison-line max-w-lg font-body text-[15px] font-light leading-[1.8] text-text/80">
                Five extraits. No seasons. No trends. Only what endures.
              </p>
            </div>
          </div>

          {/* Right — decorative aside */}
          <div className="maison-aside flex flex-col justify-end">
            <div className="space-y-8 border-l border-gold/20 pl-8">
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">
                  Founded
                </p>
                <p className="mt-1 font-display text-[2rem] font-light text-gold">
                  2019
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">
                  Atelier
                </p>
                <p className="mt-1 font-display text-[1.1rem] font-light italic">
                  Le Marais, Paris III
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">
                  Compositions
                </p>
                <p className="mt-1 font-display text-[2rem] font-light text-gold">
                  V
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">
                  Philosophy
                </p>
                <p className="mt-1 font-body text-[13px] font-light leading-relaxed text-text/60">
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
