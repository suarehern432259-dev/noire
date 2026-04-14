'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // CTA heading
      const heading = sectionRef.current?.querySelector('.footer-cta');
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Footer items
      const items = sectionRef.current?.querySelectorAll('[data-fade]');
      if (items?.length) {
        gsap.fromTo(
          items,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: items[0],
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
    <footer ref={sectionRef} className="relative px-6 pb-10 pt-0 md:px-12">
      {/* CTA — fullscreen height */}
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        {/* Background text */}
        <div className="pointer-events-none absolute inset-x-0 flex items-center justify-center overflow-hidden">
          <span className="font-display text-[clamp(6rem,20vw,16rem)] font-light leading-none text-text/[0.02] select-none">
            NOIRE
          </span>
        </div>

        <div className="footer-cta relative">
          <p className="font-mono text-[10px] tracking-[0.35em] text-gold/40 uppercase">
            By appointment only
          </p>
          <h2 className="mt-8 font-display text-[clamp(2.5rem,6vw,5rem)] font-light leading-[1] tracking-[0.03em]">
            Visit the
            <br />
            <span className="italic text-gold">atelier.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-sm font-body text-[13px] font-light leading-relaxed text-text/40">
            First Wednesdays, 14h–18h. Le Marais, Paris III.
          </p>
          <a
            href="mailto:atelier@noire.fr"
            className="group mt-10 inline-flex items-center gap-3 border border-gold/25 px-10 py-4 font-mono text-[10px] tracking-[0.25em] text-gold/80 uppercase transition-all duration-500 hover:border-gold hover:bg-gold/5 hover:text-gold"
          >
            Request a visit
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-auto max-w-6xl">
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      {/* Footer grid */}
      <div className="mx-auto mt-16 grid max-w-6xl gap-10 md:grid-cols-[1fr_auto_auto] md:gap-20">
        {/* Brand */}
        <div data-fade>
          <p className="font-display text-[1.3rem] font-light tracking-[0.12em]">
            NOIRE
          </p>
          <p className="mt-1 font-display text-[12px] font-light italic text-gold/50">
            atelier de parfum
          </p>
          <p className="mt-4 max-w-xs font-body text-[11px] font-light leading-relaxed text-text/25">
            Five essences, crafted in darkness. Each a study in what cannot
            be seen — only felt.
          </p>
        </div>

        {/* Navigation */}
        <div data-fade>
          <p className="font-mono text-[8px] tracking-[0.35em] text-gold/30 uppercase">
            Navigate
          </p>
          <nav className="mt-4 flex flex-col gap-2">
            {['Maison', 'Collection', 'Processus', 'Atelier'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-body text-[12px] font-light text-text/35 transition-colors duration-300 hover:text-gold"
                >
                  {item}
                </a>
              )
            )}
          </nav>
        </div>

        {/* Contact */}
        <div data-fade>
          <p className="font-mono text-[8px] tracking-[0.35em] text-gold/30 uppercase">
            Contact
          </p>
          <div className="mt-4 space-y-2 font-body text-[12px] font-light text-text/35">
            <p>atelier@noire.fr</p>
            <p>+33 1 42 77 00 00</p>
            <p className="mt-3 text-text/20">
              12 Rue de Sévigné
              <br />
              75003 Paris
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-16 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-text/5 pt-6 md:flex-row">
        <p className="font-mono text-[8px] tracking-[0.2em] text-text/15">
          © 2024 NOIRE. All rights reserved.
        </p>
        <p className="font-mono text-[8px] tracking-[0.2em] text-text/15">
          Demo by RUMINŌ
        </p>
      </div>
    </footer>
  );
}
