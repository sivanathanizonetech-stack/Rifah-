import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import racLogoBase from '@/assets/bg/rac-logo-base.webp';
import racStar from '@/assets/bg/rac-star.webp';
import openingDesktopBg from '@/assets/bg/opening-background-desktop.webp';
import openingMobileBg from '@/assets/bg/opening-background-mobile.webp';
import racLogo from '@/assets/bg/rac-logo.webp';

interface RacLoaderProps {
  onComplete: () => void;
}

// Original rac-logo.webp dimensions: 1774 x 887 (2:1)
const LOGO_W = 1774;
const LOGO_H = 887;

// Extracted original star bounding box: x=1339..1611 (w=273), y=152..415 (h=264)
const STAR_W = 273;
const STAR_H = 264;
const STAR_FINAL_X = 1475;
const STAR_FINAL_Y = 283.5;

// Swoosh SVG overlay path matching the actual golden tail in rac-logo.webp
const SWOOSH_PATH = 'M 335 785 C 680 825 1080 610 1438 364';
const SWOOSH_LEN = 1220;

// Cubic Bezier helper matching the actual swoosh curvature to the star's resting crown
function sampleSwooshPoint(t: number): { x: number; y: number } {
  const p0 = { x: 335, y: 785 };
  const p1 = { x: 680, y: 825 };
  const p2 = { x: 1120, y: 570 };
  const p3 = { x: STAR_FINAL_X, y: STAR_FINAL_Y };
  const u = 1 - t;
  return {
    x:
      u * u * u * p0.x +
      3 * u * u * t * p1.x +
      3 * u * t * t * p2.x +
      t * t * t * p3.x,
    y:
      u * u * u * p0.y +
      3 * u * u * t * p1.y +
      3 * u * t * t * p2.y +
      t * t * t * p3.y,
  };
}

export const RacLoader: React.FC<RacLoaderProps> = ({ onComplete }) => {
  const [starState, setStarState] = useState<{
    x: number;
    y: number;
    scale: number;
    opacity: number;
  }>({
    x: 335,
    y: 785,
    scale: 0.45,
    opacity: 0,
  });

  const [sparkleState, setSparkleState] = useState<{
    x: number;
    y: number;
    opacity: number;
  }>({
    x: 335,
    y: 785,
    opacity: 0,
  });

  const [starGlow, setStarGlow] = useState(0);
  const [shineActive, setShineActive] = useState(false);
  const completedRef = useRef(false);
  const animDoneRef = useRef(false);
  const assetsDoneRef = useRef(false);

  useEffect(() => {
    const tryComplete = () => {
      if (animDoneRef.current && assetsDoneRef.current && !completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    };

    // 1. Preload the opening background image & logo during the loader animation
    let active = true;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const criticalUrls = [isMobile ? openingMobileBg : openingDesktopBg, racLogo];
    let settledCount = 0;

    const onAssetSettled = () => {
      if (!active) return;
      settledCount += 1;
      if (settledCount >= criticalUrls.length) {
        assetsDoneRef.current = true;
        tryComplete();
      }
    };

    criticalUrls.forEach((url) => {
      const img = new Image();
      img.onload = onAssetSettled;
      img.onerror = onAssetSettled;
      img.src = url;
      if (img.complete) {
        onAssetSettled();
      }
    });

    // Safety cap so slow/broken network never blocks opening indefinitely
    const safetyTimer = window.setTimeout(() => {
      assetsDoneRef.current = true;
      tryComplete();
    }, 8000);

    // 2. Run RAC loader animation timeline
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStarState({ x: STAR_FINAL_X, y: STAR_FINAL_Y, scale: 1, opacity: 1 });
      setStarGlow(0.35);
      const timer = window.setTimeout(() => {
        animDoneRef.current = true;
        tryComplete();
      }, 650);
      return () => {
        active = false;
        window.clearTimeout(timer);
        window.clearTimeout(safetyTimer);
      };
    }

    let rafId = 0;
    const start = performance.now();

    // Timeline (ms):
    // 0–400: Logo fades in & scales 0.96 -> 1
    // 400–1150: Golden light & original star travel along swoosh
    // 1150–1600: Star settles with radiant glow, sparkle fades
    // 1600–2200: Metallic shine sweeps across complete original logo
    // 2200–2650: Loading dots complete, wait for preloaded assets, then onComplete()
    const travelStart = 400;
    const travelEnd = 1150;
    const glowEnd = 1600;
    const shineStart = 1600;
    const finishTime = 2650;

    const tick = (now: number) => {
      const elapsed = now - start;

      if (elapsed < travelStart) {
        const fade = Math.min(1, elapsed / 300);
        setStarState({
          x: 335,
          y: 785,
          scale: 0.45,
          opacity: fade * 0.85,
        });
        setStarGlow(fade * 0.4);
      } else if (elapsed <= travelEnd) {
        const raw = (elapsed - travelStart) / (travelEnd - travelStart);
        // Smooth easeOutCubic along the swoosh
        const eased = 1 - Math.pow(1 - raw, 3);
        const pt = sampleSwooshPoint(eased);
        const trail = sampleSwooshPoint(Math.max(0, eased - 0.1));

        setStarState({
          x: pt.x,
          y: pt.y,
          scale: 0.55 + eased * 0.45,
          opacity: 1,
        });
        setSparkleState({
          x: trail.x,
          y: trail.y,
          opacity: Math.sin(raw * Math.PI) * 0.95,
        });
        setStarGlow(0.65);
      } else if (elapsed <= glowEnd) {
        const p = (elapsed - travelEnd) / (glowEnd - travelEnd);
        setStarState({
          x: STAR_FINAL_X,
          y: STAR_FINAL_Y,
          scale: 1,
          opacity: 1,
        });
        setSparkleState({
          x: STAR_FINAL_X,
          y: STAR_FINAL_Y,
          opacity: Math.max(0, (1 - p) * 0.45),
        });
        // Soft radiant glow pulse upon arrival
        setStarGlow(0.35 + Math.sin(p * Math.PI) * 0.65);
      } else {
        setStarState({
          x: STAR_FINAL_X,
          y: STAR_FINAL_Y,
          scale: 1,
          opacity: 1,
        });
        setSparkleState({ x: STAR_FINAL_X, y: STAR_FINAL_Y, opacity: 0 });
        setStarGlow(0.2);
      }

      if (elapsed >= shineStart) {
        setShineActive(true);
      }

      if (elapsed >= finishTime) {
        animDoneRef.current = true;
        tryComplete();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-[#382313] bg-islamic-lattice px-6"
      role="status"
      aria-label="Loading RIFAH Annual Conclave 2027"
    >
      {/* Soft Radial Warmth Behind Logo on Deep Chocolate Brown */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.16) 0%, rgba(89,55,25,0.24) 45%, rgba(56,35,19,0.72) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Original RAC Logo Container (Desktop 280-360px, Mobile 210-260px, 2:1 aspect ratio) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[230px] sm:w-[290px] md:w-[340px] aspect-[2/1] overflow-hidden select-none"
        >
          {/* Base Original Logo (Globe, RAC Lettering, Swoosh) */}
          <img
            src={racLogoBase}
            alt="RAC — RIFAH Annual Conclave"
            className="h-full w-full object-contain pointer-events-none"
            draggable={false}
          />

          {/* Golden Tail Light SVG Overlay Matching Original Swoosh Coordinates */}
          <svg
            viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="swooshLightGrad" x1="335" y1="785" x2="1438" y2="364" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                <stop offset="45%" stopColor="#F8F0E3" stopOpacity="0.95" />
                <stop offset="85%" stopColor="#D4AF37" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FFF9ED" stopOpacity="1" />
              </linearGradient>
              <filter id="swooshGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="10" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="trailSparkleGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF9ED" stopOpacity="1" />
                <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#C18A32" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Travelling Golden Light Segment Along Original Tail */}
            <motion.path
              d={SWOOSH_PATH}
              stroke="url(#swooshLightGrad)"
              strokeWidth="22"
              strokeLinecap="round"
              filter="url(#swooshGlow)"
              strokeDasharray={`260 ${SWOOSH_LEN}`}
              initial={{ strokeDashoffset: 260, opacity: 0 }}
              animate={{ strokeDashoffset: -SWOOSH_LEN, opacity: [0, 0.95, 0.85, 0] }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Trailing Golden Sparkle Behind the Star */}
            {sparkleState.opacity > 0.02 && (
              <g
                transform={`translate(${sparkleState.x}, ${sparkleState.y})`}
                opacity={sparkleState.opacity}
              >
                <circle cx="0" cy="0" r="65" fill="url(#trailSparkleGrad)" />
                <path
                  d="M0 -34 L7 -7 L34 0 L7 7 L0 34 L-7 7 L-34 0 L-7 -7 Z"
                  fill="#FFF9ED"
                />
              </g>
            )}
          </svg>

          {/* Radiant Glow Behind the Extracted Original Star */}
          {starGlow > 0.02 && (
            <div
              className="pointer-events-none absolute rounded-full"
              style={{
                left: `${(starState.x / LOGO_W) * 100}%`,
                top: `${(starState.y / LOGO_H) * 100}%`,
                width: `${((STAR_W * 1.45) / LOGO_W) * 100}%`,
                height: `${((STAR_H * 1.45) / LOGO_H) * 100}%`,
                transform: 'translate(-50%, -50%)',
                opacity: starGlow,
                background:
                  'radial-gradient(circle, rgba(248,240,227,0.95) 0%, rgba(212,175,55,0.55) 45%, rgba(193,138,50,0) 75%)',
              }}
              aria-hidden="true"
            />
          )}

          {/* Extracted Original Star Overlay (Never Rotated or Distorted) */}
          <img
            src={racStar}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute object-contain"
            style={{
              left: `${(starState.x / LOGO_W) * 100}%`,
              top: `${(starState.y / LOGO_H) * 100}%`,
              width: `${(STAR_W / LOGO_W) * 100}%`,
              height: `${(STAR_H / LOGO_H) * 100}%`,
              transform: `translate(-50%, -50%) scale(${starState.scale})`,
              opacity: starState.opacity,
            }}
          />

          {/* Metallic Shine Sweep Across Complete Original Logo (1600–2200ms) */}
          {shineActive && (
            <motion.div
              initial={{ x: '-120%', opacity: 0 }}
              animate={{ x: '260%', opacity: [0, 0.85, 0] }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(248,240,227,0.75) 50%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          )}
        </motion.div>

        {/* Five Small Animated Gold Loading Dots */}
        <div className="mt-4 flex items-center gap-2.5" aria-hidden="true">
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

        {/* Small Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.45 }}
          className="mt-4 text-xs tracking-[0.28em] uppercase font-medium text-[#E8D3B1]"
        >
          RIFAH Annual Conclave 2027
        </motion.p>
      </div>
    </motion.div>
  );
};
