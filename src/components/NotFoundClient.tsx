'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function NotFoundClient() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        '.nf-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.0, ease: 'expo.out' },
        0
      );

      tl.fromTo(
        '.nf-code',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out' },
        0.2
      );

      tl.fromTo(
        '.nf-text',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1 },
        0.5
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex min-h-screen flex-col items-center justify-center px-6"
    >
      <div
        className="nf-line mb-8 h-px w-16 origin-center bg-gold opacity-50"
        style={{ transform: 'scaleX(0)' }}
      />

      <p className="nf-code font-display text-[clamp(5rem,20vw,10rem)] font-light leading-none tracking-[0.08em] text-text/10">
        404
      </p>

      <p className="nf-text mt-6 font-display text-[1.2rem] font-light italic text-gold">
        This essence does not exist.
      </p>

      <p className="nf-text mt-4 font-body text-[13px] font-light text-muted">
        Perhaps it was never meant to.
      </p>

      <a
        href="/"
        className="nf-text mt-10 border border-gold/30 px-8 py-3 font-mono text-[10px] tracking-[0.25em] text-gold uppercase transition-all duration-500 hover:border-gold hover:bg-gold/10"
      >
        Return to atelier
      </a>
    </section>
  );
}
