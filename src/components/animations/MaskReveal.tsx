import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type MaskRevealVariant =
  | 'islamic-arch'
  | 'vertical-curtain'
  | 'diagonal-split'
  | 'circular'
  | 'rounded-expand'
  | 'horizontal-wipe'
  | 'polygon-diamond';

interface MaskRevealProps {
  variant: MaskRevealVariant;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const MASK_KEYFRAMES: Record<
  MaskRevealVariant,
  { from: string; to: string; scaleFrom?: number }
> = {
  'islamic-arch': {
    from: 'inset(100% 0% 0% 0% round 50% 50% 0 0)',
    to: 'inset(0% 0% 0% 0% round 0% 0% 0 0)',
    scaleFrom: 1.07,
  },
  'vertical-curtain': {
    from: 'inset(0% 0% 100% 0%)',
    to: 'inset(0% 0% 0% 0%)',
    scaleFrom: 1.06,
  },
  'diagonal-split': {
    from: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
    to: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    scaleFrom: 1.05,
  },
  circular: {
    from: 'circle(8% at 50% 50%)',
    to: 'circle(78% at 50% 50%)',
    scaleFrom: 1.08,
  },
  'rounded-expand': {
    from: 'inset(18% 18% 18% 18% round 40px)',
    to: 'inset(0% 0% 0% 0% round 16px)',
    scaleFrom: 1.04,
  },
  'horizontal-wipe': {
    from: 'inset(0% 100% 0% 0%)',
    to: 'inset(0% 0% 0% 0%)',
    scaleFrom: 1.05,
  },
  'polygon-diamond': {
    from: 'polygon(50% 18%, 82% 50%, 50% 82%, 18% 50%)',
    to: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    scaleFrom: 1.06,
  },
};

export const MaskReveal: React.FC<MaskRevealProps> = ({
  variant,
  children,
  className = '',
  delay = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const spec = MASK_KEYFRAMES[variant];
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          clipPath: spec.from,
          scale: spec.scaleFrom ?? 1.04,
          opacity: 0.7,
        },
        {
          clipPath: spec.to,
          scale: 1,
          opacity: 1,
          duration: 1.1,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [variant, delay]);

  return (
    <div ref={containerRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};
