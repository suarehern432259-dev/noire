'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Loader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Lock scroll during loader
    document.body.style.overflow = 'hidden';

    const finish = () => {
      document.body.style.overflow = '';
      setDone(true);
      window.dispatchEvent(new CustomEvent('loaderDone'));
    };

    // Safety fallback — always finish after 5s
    const fallback = setTimeout(finish, 5000);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          clearTimeout(fallback);
          finish();
        },
      });

      // Gold line draws
      tl.fromTo(
        '.loader-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.0, ease: 'expo.out' },
        0
      );

      // Brand name reveals letter by letter
      tl.fromTo(
        '.loader-char',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.07,
        },
        0.3
      );

      // Subtitle fades in
      tl.fromTo(
        '.loader-sub',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        1.0
      );

      // Hold
      tl.to({}, { duration: 0.6 });

      // Fade out all content
      tl.to('.loader-content', {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in',
      });

      // Split curtain
      tl.to('.loader-top', {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut',
      }, '-=0.1');
      tl.to(
        '.loader-bottom',
        {
          yPercent: 100,
          duration: 0.8,
          ease: 'power4.inOut',
        },
        '<'
      );
    }, loaderRef);

    return () => {
      clearTimeout(fallback);
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, []);

  if (done) return null;

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[100]">
      {/* Top half */}
      <div className="loader-top absolute inset-x-0 top-0 h-1/2 bg-bg" />
      {/* Bottom half */}
      <div className="loader-bottom absolute inset-x-0 bottom-0 h-1/2 bg-bg" />

      {/* Center content */}
      <div className="loader-content absolute inset-0 flex flex-col items-center justify-center">
        {/* Gold line */}
        <div
          className="loader-line mb-6 h-px w-12 origin-center bg-gold opacity-50"
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Brand */}
        <p className="font-display text-[clamp(2rem,8vw,4rem)] font-light tracking-[0.12em]">
          {'NOIRE'.split('').map((char, i) => (
            <span key={i} className="loader-char inline-block">
              {char}
            </span>
          ))}
        </p>

        {/* Subtitle */}
        <p className="loader-sub mt-3 font-display text-[13px] font-light italic tracking-[0.15em] text-gold">
          atelier de parfum
        </p>
      </div>
    </div>
  );
}
