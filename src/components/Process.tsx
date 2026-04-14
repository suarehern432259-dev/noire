'use client';

import { useEffect, useRef, useState } from 'react';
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
    detail: '87 natural ingredients',
  },
  {
    number: '02',
    title: 'Extract',
    subtitle: "l'essence",
    description:
      'Cold pressing, steam distillation, enfleurage. No synthetics, no shortcuts. Each extraction is performed in our atelier — never outsourced.',
    detail: '3 extraction methods',
  },
  {
    number: '03',
    title: 'Compose',
    subtitle: "l'accord",
    description:
      'Our nose works alone, in total darkness. Compositions evolve over months. Each formula is tested on skin — never paper — for a minimum of twelve hours.',
    detail: 'Composed in darkness',
  },
  {
    number: '04',
    title: 'Rest',
    subtitle: 'le repos',
    description:
      'Every finished extrait rests for ninety days in blackened glass. Time marries the accords. What emerges is not what went in.',
    detail: '90 days minimum',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance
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

      // Indicator travels with scroll through the panels area
      const indicator = indicatorRef.current;
      const panelsContainer = panelsRef.current;
      if (indicator && panelsContainer) {
        // Move indicator from top to bottom of panels column, synced to scroll
        const indicatorH = indicator.offsetHeight;
        const travel = panelsContainer.offsetHeight - indicatorH;

        gsap.fromTo(
          indicator,
          { y: 0 },
          {
            y: Math.max(0, travel),
            ease: 'none',
            scrollTrigger: {
              trigger: panelsContainer,
              start: 'top 30%',
              end: 'bottom 70%',
              scrub: 0.3,
            },
          }
        );
      }

      // Each step panel triggers active state
      const panels = sectionRef.current?.querySelectorAll('.proc-panel');
      panels?.forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveStep(i),
          onEnterBack: () => setActiveStep(i),
        });

        // Panel content entrance
        const inner = panel.querySelectorAll('[data-reveal]');
        gsap.fromTo(
          inner,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: panel,
              start: 'top 75%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative px-6 md:px-12">
      {/* Section intro */}
      <div className="mx-auto max-w-6xl pt-32 md:pt-44">
        <p className="font-mono text-[10px] tracking-[0.35em] text-gold/50 uppercase">
          03 · Processus
        </p>
        <h2 className="proc-heading mt-6 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-[0.02em]">
          From earth to glass.
          <br />
          <span className="italic text-gold">Nothing is rushed.</span>
        </h2>
      </div>

      {/* Scroll-synced layout */}
      <div className="mx-auto mt-20 max-w-6xl md:grid md:grid-cols-[280px_1fr] md:gap-20">
        {/* Left — scroll-driven indicator (desktop only) */}
        <div className="relative hidden md:block">
          <div ref={indicatorRef}>
            {/* Active step number — large */}
            <p className="font-display text-[5rem] font-light leading-none text-gold/30 transition-all duration-700">
              {steps[activeStep].number}
            </p>

            {/* Step dots */}
            <div className="mt-8 flex flex-col gap-3">
              {steps.map((step, i) => (
                <div key={step.number} className="flex items-center gap-3">
                  <div
                    className={`h-px transition-all duration-500 ${
                      i === activeStep ? 'w-8 bg-gold' : 'w-4 bg-text/15'
                    }`}
                  />
                  <span
                    className={`font-mono text-[9px] tracking-[0.25em] uppercase transition-colors duration-500 ${
                      i === activeStep ? 'text-gold' : 'text-text/20'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              ))}
            </div>

            {/* Vertical progress */}
            <div className="mt-10 h-32 w-px bg-text/10">
              <div
                className="w-full bg-gold/40 transition-all duration-700"
                style={{ height: `${((activeStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right — scrolling panels */}
        <div ref={panelsRef} className="space-y-0">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="proc-panel min-h-[60vh] border-t border-text/5 py-16 md:min-h-[70vh] md:py-24"
            >
              {/* Mobile number */}
              <p
                data-reveal
                className="font-mono text-[10px] tracking-[0.3em] text-gold/40 md:hidden"
              >
                {step.number}
              </p>

              <h3
                data-reveal
                className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-light tracking-[0.06em] md:mt-0"
              >
                {step.title}
              </h3>

              <p
                data-reveal
                className="mt-2 font-display text-[15px] font-light italic text-gold/70"
              >
                {step.subtitle}
              </p>

              <p
                data-reveal
                className="mt-8 max-w-lg font-body text-[14px] font-light leading-[1.9] text-text/55"
              >
                {step.description}
              </p>

              {/* Detail chip */}
              <div
                data-reveal
                className="mt-8 inline-block border border-gold/15 px-5 py-2"
              >
                <p className="font-mono text-[10px] tracking-[0.2em] text-gold/50 uppercase">
                  {step.detail}
                </p>
              </div>

              {/* Decorative line at end */}
              {i < steps.length - 1 && (
                <div className="mt-16 h-px w-16 bg-gold/15 md:mt-24" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
