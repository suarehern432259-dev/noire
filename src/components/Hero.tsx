'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Gold line draws from center
      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: 'expo.out' },
        0
      );

      // Title letters reveal
      const titleChars = titleRef.current?.querySelectorAll('.hero-char');
      if (titleChars?.length) {
        tl.fromTo(
          titleChars,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.4,
            ease: 'expo.out',
            stagger: 0.06,
          },
          0.15
        );
      }

      // Subtitle
      tl.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        0.7
      );

      // Tagline
      tl.fromTo(
        taglineRef.current,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        0.9
      );

      // Scroll indicator
      tl.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out' },
        1.3
      );

      // Scroll indicator pulse
      gsap.to(scrollRef.current, {
        y: 6,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: 'sine.inOut',
        delay: 2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const titleLetters = 'NOIRE'.split('');

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center px-6"
    >
      {/* Decorative top line */}
      <div className="absolute top-[12vh] left-1/2 -translate-x-1/2">
        <p className="font-mono text-[10px] tracking-[0.35em] text-muted uppercase">
          Est. 2019 · Paris
        </p>
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center">
        {/* Gold line */}
        <div
          ref={lineRef}
          className="mb-8 h-px w-16 origin-center bg-gold opacity-50"
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-display text-[clamp(4rem,15vw,12rem)] font-light leading-[0.85] tracking-[0.04em]"
        >
          {titleLetters.map((char, i) => (
            <span key={i} className="hero-char inline-block">
              {char}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mt-6 font-display text-[clamp(1rem,2.5vw,1.5rem)] font-light italic tracking-[0.12em] text-gold"
        >
          atelier de parfum
        </p>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="mt-8 max-w-md text-center font-body text-[13px] font-light leading-relaxed tracking-wide text-muted"
        >
          Five essences, crafted in darkness.
          <br />
          Each a study in what cannot be seen — only felt.
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-muted uppercase">
          Scroll
        </span>
        <svg
          width="12"
          height="20"
          viewBox="0 0 12 20"
          fill="none"
          className="text-gold opacity-50"
        >
          <rect
            x="0.5"
            y="0.5"
            width="11"
            height="19"
            rx="5.5"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="6" cy="6" r="1.5" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
}
