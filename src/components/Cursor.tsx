'use client';

import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    // Check pointer type — no cursor on touch
    const mql = window.matchMedia('(pointer: fine)');
    if (!mql.matches) return;

    // Check for dev flag override
    const params = new URLSearchParams(window.location.search);
    const forceOn = params.get('cursor') === 'on';

    // Reduced motion — skip unless forced
    const rmql = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (rmql.matches && !forceOn) return;

    setEnabled(true);
    document.documentElement.classList.add('cursor-custom');

    let mx = 0,
      my = 0,
      dx = 0,
      dy = 0,
      rx = 0,
      ry = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const interactive = t.closest(
        'a, button, [role="button"], input, textarea'
      );
      setHovering(!!interactive);
    };

    const loop = () => {
      dx += (mx - dx) * 0.25;
      dy += (my - dy) * 0.25;
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('cursor-custom');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style>{`html.cursor-custom, html.cursor-custom * { cursor: none !important; }`}</style>
      {/* Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] mix-blend-difference"
        style={{ willChange: 'transform' }}
      >
        <div
          className={`rounded-full bg-white transition-all duration-300 ${
            hovering ? 'h-3 w-3 opacity-50' : 'h-[6px] w-[6px] opacity-80'
          }`}
        />
      </div>
      {/* Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9997] mix-blend-difference"
        style={{ willChange: 'transform' }}
      >
        <div
          className={`rounded-full border transition-all duration-300 ${
            hovering
              ? 'h-10 w-10 border-gold/60'
              : 'h-7 w-7 border-white/20'
          }`}
        />
      </div>
    </>
  );
}
