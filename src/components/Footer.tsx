'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = sectionRef.current?.querySelectorAll('[data-fade]');
      if (elements?.length) {
        gsap.fromTo(
          elements,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: sectionRef.current,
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
    <footer ref={sectionRef} className="relative px-6 pb-10 pt-32 md:pt-44">
      <div className="mx-auto max-w-6xl">
        {/* CTA section */}
        <div className="mb-24 text-center" data-fade>
          <p className="font-mono text-[10px] tracking-[0.35em] text-gold/50 uppercase">
            By appointment only
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-light leading-[1] tracking-[0.04em]">
            Visit the
            <br />
            <span className="italic text-gold">atelier.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-md font-body text-[14px] font-light leading-relaxed text-text/50">
            First Wednesdays, 14h–18h. Le Marais, Paris III.
            <br />
            Write to us to arrange your consultation.
          </p>
          <a
            href="mailto:atelier@noire.fr"
            className="mt-8 inline-block border border-gold/30 px-10 py-4 font-mono text-[11px] tracking-[0.25em] text-gold uppercase transition-all duration-500 hover:border-gold hover:bg-gold/10"
          >
            Request a visit
          </a>
        </div>

        {/* Divider */}
        <div className="gold-line mb-16" />

        {/* Footer grid */}
        <div className="grid gap-10 md:grid-cols-3 md:gap-16">
          {/* Brand */}
          <div data-fade>
            <p className="font-display text-[1.5rem] font-light tracking-[0.1em]">
              NOIRE
            </p>
            <p className="mt-2 font-display text-[13px] font-light italic text-muted">
              atelier de parfum
            </p>
            <p className="mt-4 font-body text-[12px] font-light leading-relaxed text-text/40">
              Five essences, crafted in darkness.
            </p>
          </div>

          {/* Navigation */}
          <div data-fade>
            <p className="font-mono text-[9px] tracking-[0.3em] text-gold/50 uppercase">
              Navigate
            </p>
            <nav className="mt-4 space-y-2">
              {['Maison', 'Collection', 'Processus', 'Atelier'].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block font-body text-[13px] font-light text-text/50 transition-colors duration-300 hover:text-gold"
                  >
                    {item}
                  </a>
                )
              )}
            </nav>
          </div>

          {/* Contact */}
          <div data-fade>
            <p className="font-mono text-[9px] tracking-[0.3em] text-gold/50 uppercase">
              Contact
            </p>
            <div className="mt-4 space-y-2 font-body text-[13px] font-light text-text/50">
              <p>atelier@noire.fr</p>
              <p>+33 1 42 77 00 00</p>
              <p className="mt-3 leading-relaxed text-text/30">
                12 Rue de Sévigné
                <br />
                75003 Paris, France
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-text/5 pt-6 md:flex-row">
          <p className="font-mono text-[9px] tracking-[0.2em] text-text/20">
            © 2024 NOIRE. All rights reserved.
          </p>
          <p className="font-mono text-[9px] tracking-[0.2em] text-text/20">
            Demo by RUMINŌ
          </p>
        </div>
      </div>
    </footer>
  );
}
