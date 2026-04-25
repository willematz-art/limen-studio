'use client';

import { motion } from 'framer-motion';
import { useRef, useSyncExternalStore } from 'react';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      {/* Radial gradient backdrop */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: [0.25, 1, 0.5, 1] }}
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,94,43,0.35) 0%, rgba(255,94,43,0.08) 25%, transparent 55%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Orbiting conic gradient — slowly rotates */}
      <motion.div
        className="absolute -top-[40%] left-1/2 -z-10 h-[180vh] w-[180vh] -translate-x-1/2 opacity-60"
        animate={reducedMotion ? {} : { rotate: 360 }}
        transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
        style={{
          background:
            'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(255,94,43,0.2) 30deg, transparent 90deg, transparent 270deg, rgba(255,138,100,0.15) 330deg, transparent 360deg)',
          borderRadius: '50%',
        }}
      />

      {/* Orbiting shapes */}
      {!reducedMotion && <OrbitingShapes />}

      {/* Subtle grain */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Vignette bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%]"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--color-ink) 90%)',
        }}
      />
    </div>
  );
}

function OrbitingShapes() {
  const shapes = [
    { size: 280, x: '20%', y: '30%', dur: 18, delay: 0, blur: 40 },
    { size: 160, x: '75%', y: '55%', dur: 24, delay: 2, blur: 30 },
    { size: 110, x: '40%', y: '75%', dur: 30, delay: 4, blur: 20 },
  ];

  return (
    <>
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: s.size,
            height: s.size,
            left: s.x,
            top: s.y,
            background:
              'radial-gradient(circle at 30% 30%, rgba(255,94,43,0.45) 0%, rgba(255,94,43,0.08) 60%, transparent 80%)',
            filter: `blur(${s.blur}px)`,
            willChange: 'transform',
          }}
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{
            duration: s.dur,
            ease: 'easeInOut',
            repeat: Infinity,
            delay: s.delay,
          }}
        />
      ))}
    </>
  );
}
