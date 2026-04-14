'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Giant background letter "N" scales in
      tl.fromTo(
        '.hero-bg-letter',
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2.0, ease: 'expo.out' },
        0
      );

      // Left column — title chars stagger up
      const chars = sectionRef.current?.querySelectorAll('.hero-char');
      if (chars?.length) {
        tl.fromTo(
          chars,
          { yPercent: 120, opacity: 0, rotateZ: 8 },
          {
            yPercent: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 1.6,
            ease: 'expo.out',
            stagger: 0.08,
          },
          0.2
        );
      }

      // Right column content
      tl.fromTo(
        '.hero-right > *',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          stagger: 0.12,
        },
        0.6
      );

      // Vertical gold line draws
      tl.fromTo(
        '.hero-vline',
        { scaleY: 0 },
        { scaleY: 1, duration: 1.4, ease: 'expo.out' },
        0.4
      );

      // Scroll indicator
      tl.fromTo(
        '.hero-scroll',
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        1.4
      );

      gsap.to('.hero-scroll', {
        y: 6,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: 'sine.inOut',
        delay: 2.5,
      });

      // Parallax on scroll — background letter moves slower
      gsap.to('.hero-bg-letter', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      // Title moves up slightly faster than section
      gsap.to('.hero-title-col', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      // SVG bottle outline draws
      tl.fromTo(
        '.bottle-path',
        { strokeDashoffset: 800 },
        { strokeDashoffset: 0, duration: 2.5, ease: 'power2.out', stagger: 0.3 },
        0.5
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden"
    >
      {/* Giant background letter */}
      <div className="hero-bg-letter pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="font-display text-[clamp(20rem,50vw,45rem)] font-light leading-none text-text/[0.02] select-none">
          N
        </span>
      </div>

      {/* Main split layout */}
      <div className="relative mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-0 px-6 md:grid-cols-[1.3fr_1px_0.7fr] md:px-12">
        {/* Left — title column */}
        <div className="hero-title-col flex flex-col justify-center pb-20 pt-32 md:pb-0 md:pt-0">
          {/* Micro label */}
          <p className="mb-8 font-mono text-[10px] tracking-[0.4em] text-gold/60 uppercase">
            Atelier de Parfum · Est. 2019
          </p>

          {/* Title — each letter on its own line for vertical drama */}
          <h1 className="font-display font-light leading-[0.82] tracking-[0.02em]">
            <span className="block text-[clamp(4.5rem,14vw,11rem)]">
              {'NOIRE'.split('').map((char, i) => (
                <span key={i} className="hero-char inline-block">
                  {char}
                </span>
              ))}
            </span>
          </h1>

          {/* Subtitle offset to the right */}
          <p className="mt-6 ml-1 font-display text-[clamp(1rem,2.2vw,1.4rem)] font-light italic tracking-[0.15em] text-gold md:ml-2">
            cinq essences, forgées dans l&apos;obscurité
          </p>
        </div>

        {/* Center — vertical gold divider (desktop) */}
        <div className="hero-vline hidden origin-top bg-gold/20 md:block" />

        {/* Right — info column */}
        <div className="hero-right flex flex-col justify-center gap-12 pb-32 md:pb-0 md:pl-12">
          {/* Bottle SVG outline */}
          <div className="flex justify-center md:justify-start">
            <svg
              width="80"
              height="180"
              viewBox="0 0 80 180"
              fill="none"
              className="text-gold/30"
            >
              {/* Cap */}
              <rect
                className="bottle-path"
                x="28"
                y="0"
                width="24"
                height="8"
                rx="2"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="800"
                strokeDashoffset="800"
              />
              {/* Neck */}
              <path
                className="bottle-path"
                d="M32 8 L32 30 Q32 35 28 40 L28 40"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="800"
                strokeDashoffset="800"
              />
              <path
                className="bottle-path"
                d="M48 8 L48 30 Q48 35 52 40 L52 40"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="800"
                strokeDashoffset="800"
              />
              {/* Body */}
              <rect
                className="bottle-path"
                x="12"
                y="40"
                width="56"
                height="130"
                rx="4"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="800"
                strokeDashoffset="800"
              />
              {/* Label area */}
              <rect
                className="bottle-path"
                x="20"
                y="80"
                width="40"
                height="50"
                rx="1"
                stroke="currentColor"
                strokeWidth="0.4"
                opacity="0.5"
                strokeDasharray="800"
                strokeDashoffset="800"
              />
            </svg>
          </div>

          {/* Tagline */}
          <div>
            <p className="font-body text-[14px] font-light leading-[1.9] text-text/60">
              Five essences composed in absolute darkness.
              Each a study in what cannot be seen —
            </p>
            <p className="mt-1 font-display text-[1.1rem] font-light italic text-gold/80">
              only felt.
            </p>
          </div>

          {/* Stats row */}
          <div className="flex gap-8">
            {[
              { label: 'Essences', value: 'V' },
              { label: 'Paris', value: 'III' },
              { label: 'Since', value: '19' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-[1.8rem] font-light text-gold/50">
                  {s.value}
                </p>
                <p className="mt-0.5 font-mono text-[8px] tracking-[0.3em] text-muted uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator — offset bottom-left */}
      <div className="hero-scroll absolute bottom-8 left-8 flex items-center gap-3 md:left-12">
        <div className="h-12 w-px bg-gold/30" />
        <span className="font-mono text-[9px] tracking-[0.3em] text-muted uppercase [writing-mode:vertical-lr]">
          Scroll
        </span>
      </div>
    </section>
  );
}
