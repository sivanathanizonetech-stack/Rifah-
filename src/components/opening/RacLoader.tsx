import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface RacLoaderProps {
  onComplete: () => void;
}

// Cubic Bezier helper matching the original RAC swoosh path: M36 108 C76 132 146 122 198 62
function sampleSwooshPoint(t: number): { x: number; y: number } {
  const p0 = { x: 36, y: 108 };
  const p1 = { x: 76, y: 132 };
  const p2 = { x: 146, y: 122 };
  const p3 = { x: 198, y: 62 };
  const u = 1 - t;
  const x =
    u * u * u * p0.x +
    3 * u * u * t * p1.x +
    3 * u * t * t * p2.x +
    t * t * t * p3.x;
  const y =
    u * u * u * p0.y +
    3 * u * u * t * p1.y +
    3 * u * t * t * p2.y +
    t * t * t * p3.y;
  return { x, y };
}

export const RacLoader: React.FC<RacLoaderProps> = ({ onComplete }) => {
  const [starPos, setStarPos] = useState<{ x: number; y: number; scale: number; opacity: number }>({
    x: 36,
    y: 108,
    scale: 0.5,
    opacity: 0,
  });
  const [sparklePos, setSparklePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 36,
    y: 108,
    opacity: 0,
  });
  const [shineActive, setShineActive] = useState(false);
  const [settled, setSettled] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStarPos({ x: 204, y: 59, scale: 1, opacity: 1 });
      setSettled(true);
      const timer = window.setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }, 650);
      return () => window.clearTimeout(timer);
    }

    let rafId = 0;
    const start = performance.now();
    const starTravelStart = 550;
    const starTravelEnd = 1420;
    const shineTime = 1450;
    const finishTime = 2350;

    const frame = (now: number) => {
      const elapsed = now - start;

      if (elapsed >= starTravelStart && elapsed <= starTravelEnd) {
        const raw = (elapsed - starTravelStart) / (starTravelEnd - starTravelStart);
        // Smooth easeOutCubic
        const eased = 1 - Math.pow(1 - raw, 3);
        const pt = sampleSwooshPoint(eased);
        const trail = sampleSwooshPoint(Math.max(0, eased - 0.12));
        setStarPos({
          x: pt.x + eased * 6,
          y: pt.y - eased * 3,
          scale: 0.72 + eased * 0.35,
          opacity: 1,
        });
        setSparklePos({
          x: trail.x,
          y: trail.y,
          opacity: Math.sin(raw * Math.PI) * 0.95,
        });
      } else if (elapsed > starTravelEnd) {
        setStarPos({ x: 204, y: 59, scale: 1, opacity: 1 });
        setSparklePos({ x: 198, y: 62, opacity: 0 });
      }

      if (elapsed >= shineTime) {
        setShineActive(true);
      }

      if (elapsed >= finishTime - 320) {
        setSettled(true);
      }

      if (elapsed >= finishTime) {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
        return;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#E8D3B1] bg-islamic-lattice px-6"
      role="status"
      aria-label="Loading RIFAH Annual Conclave 2027"
    >
      {/* Ambient Radial Warmth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,249,237,0.72) 0%, rgba(232,211,177,0.35) 45%, rgba(56,35,19,0.08) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* RAC Logo Container preserving original geometry */}
        <div className="relative w-64 sm:w-72 overflow-hidden">
          <svg
            viewBox="0 0 240 160"
            className="w-full h-auto overflow-visible"
            fill="none"
            aria-label="RAC Logo"
          >
            <defs>
              <linearGradient id="loaderGold" x1="20" y1="15" x2="220" y2="145" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#C18A32" />
                <stop offset="100%" stopColor="#9D6C21" />
              </linearGradient>
              <linearGradient id="loaderBrown" x1="40" y1="20" x2="180" y2="130" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#593719" />
                <stop offset="100%" stopColor="#382313" />
              </linearGradient>
              <radialGradient id="sparkleGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF9ED" stopOpacity="1" />
                <stop offset="45%" stopColor="#E8CA64" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* 1. Globe fades in */}
            <motion.g
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              stroke="url(#loaderGold)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transformOrigin: '88px 64px' }}
            >
              <circle cx="88" cy="64" r="36" fill="#FFF9ED" fillOpacity="0.4" />
              <ellipse cx="88" cy="64" rx="18" ry="36" />
              <line x1="52" y1="64" x2="124" y2="64" />
              <path d="M58 46C67 51 77 53 88 53C99 53 109 51 118 46" />
              <path d="M58 82C67 77 77 75 88 75C99 75 109 77 118 82" />
            </motion.g>

            {/* 2. RAC Lettering appears with gold reveal */}
            <motion.g
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: 'easeOut' }}
            >
              <text
                x="120"
                y="84"
                textAnchor="middle"
                fill="url(#loaderBrown)"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontWeight="700"
                fontSize="42"
                letterSpacing="5"
              >
                RAC
              </text>
            </motion.g>

            {/* 3. Curved swoosh/tail drawn with SVG stroke-dasharray / stroke-dashoffset */}
            <motion.path
              d="M36 108C76 132 146 122 198 62"
              stroke="url(#loaderGold)"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeDasharray="210"
              initial={{ strokeDashoffset: 210 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* 5. Bright golden sparkle travelling along the trail */}
            {sparklePos.opacity > 0.02 && (
              <g transform={`translate(${sparklePos.x}, ${sparklePos.y})`} opacity={sparklePos.opacity}>
                <circle cx="0" cy="0" r="14" fill="url(#sparkleGlow)" />
                <path d="M0 -8L1.8 -1.8L8 0L1.8 1.8L0 8L-1.8 1.8L-8 0L-1.8 -1.8Z" fill="#FFF9ED" />
              </g>
            )}

            {/* 4. The Star moves along the curved tail to its resting crown */}
            <g
              transform={`translate(${starPos.x}, ${starPos.y}) scale(${starPos.scale})`}
              opacity={starPos.opacity}
            >
              <circle cx="0" cy="0" r="16" fill="url(#sparkleGlow)" opacity={settled ? 0.25 : 0.7} />
              <path
                d="M0 -11L3.2 -3.4L11.4 -2.7L5.2 2.7L7.1 10.8L0 6.5L-7.1 10.8L-5.2 2.7L-11.4 -2.7L-3.2 -3.4L0 -11Z"
                fill="url(#loaderGold)"
              />
            </g>
          </svg>

          {/* 6. Metallic shine sweep across the RAC logo */}
          {shineActive && (
            <motion.div
              initial={{ x: '-110%', opacity: 0 }}
              animate={{ x: '130%', opacity: [0, 0.85, 0] }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-2 w-20 -skew-x-12"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,249,237,0.75) 50%, transparent 100%)',
              }}
            />
          )}
        </div>

        {/* 7. Five small loading dots animate beneath it */}
        <div className="mt-2 flex items-center gap-2.5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((dot) => (
            <motion.span
              key={dot}
              animate={{
                scale: [0.85, 1.3, 0.85],
                opacity: [0.35, 1, 0.35],
              }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: dot * 0.13,
                ease: 'easeInOut',
              }}
              className="h-2 w-2 rounded-full bg-[#C18A32]"
            />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-4 text-xs tracking-[0.28em] uppercase font-medium text-[#593719]"
        >
          RIFAH Annual Conclave 2027
        </motion.p>
      </div>
    </motion.div>
  );
};
