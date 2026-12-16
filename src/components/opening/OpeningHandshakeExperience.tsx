import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import openingDesktopBg from '@/assets/bg/opening-background-desktop.webp';
import openingMobileBg from '@/assets/bg/opening-background-mobile.webp';
import beforeHandImg from '@/assets/bg/before_hand.webp';
import afterHandImg from '@/assets/bg/after_hand.webp';
import racLogoDefault from '@/assets/bg/rac-logo.webp';
import { resolveBrandLogo } from '@/utils/assetResolver';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { IslamicLantern } from '@/components/common/IslamicLantern';

interface OpeningHandshakeExperienceProps {
  onEnterConclave: () => void;
}

type HandshakeStage = 'standing' | 'handshake' | 'transitioning';

const STAGE_LABEL: Record<HandshakeStage, string> = {
  standing: 'Standing in Respect',
  handshake: 'A Handshake of Brotherhood',
  transitioning: 'Welcome to RIFAH Annual Conclave 2027',
};

const PARTICLES = [
  { id: 1, x: '16%', y: '28%', size: 4, delay: 0.2, dur: 5.5 },
  { id: 2, x: '29%', y: '62%', size: 3, delay: 1.1, dur: 6.2 },
  { id: 3, x: '44%', y: '22%', size: 5, delay: 0.6, dur: 4.9 },
  { id: 4, x: '58%', y: '34%', size: 4, delay: 1.8, dur: 6.0 },
  { id: 5, x: '72%', y: '56%', size: 3, delay: 0.4, dur: 5.2 },
  { id: 6, x: '84%', y: '26%', size: 4, delay: 1.4, dur: 6.5 },
];

export const OpeningHandshakeExperience: React.FC<OpeningHandshakeExperienceProps> = ({
  onEnterConclave,
}) => {
  const [stage, setStage] = useState<HandshakeStage>('standing');
  const [shakeCount, setShakeCount] = useState<0 | 1 | 2>(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);

  const startedRef = useRef(false);
  const enteredRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const racLogo = resolveBrandLogo('rac-logo') ?? racLogoDefault;

  // Preload both transparent character images before enabling OPEN INVITATION
  useEffect(() => {
    let active = true;
    const sources = [beforeHandImg, afterHandImg];
    let loaded = 0;

    const markLoaded = () => {
      loaded += 1;
      if (active && loaded >= sources.length) {
        setAssetsReady(true);
      }
    };

    sources.forEach((src) => {
      const img = new Image();
      img.onload = markLoaded;
      img.onerror = markLoaded;
      img.src = src;
    });

    return () => {
      active = false;
    };
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const finishOpening = useCallback(() => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    clearTimers();
    onEnterConclave();
  }, [clearTimers, onEnterConclave]);

  const handleOpenInvitation = () => {
    if (!assetsReady || startedRef.current) return;
    startedRef.current = true;
    setHasStarted(true);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStage('handshake');
      setShakeCount(2);
      const t1 = window.setTimeout(() => setStage('transitioning'), 400);
      const t2 = window.setTimeout(finishOpening, 900);
      timersRef.current.push(t1, t2);
      return;
    }

    // Single direct handshake sequence: before_hand -> after_hand -> transition -> Frame 01
    setStage('handshake');
    setShakeCount(1);

    const t1 = window.setTimeout(() => {
      setStage('transitioning');
    }, 1150);

    const t2 = window.setTimeout(finishOpening, 2250);
    timersRef.current.push(t1, t2);
  };

  const showAfterHand = stage === 'handshake' || stage === 'transitioning';
  const isTransitioning = stage === 'transitioning';

  return (
    <motion.section
      initial={{ opacity: 1 }}
      animate={isTransitioning ? { opacity: 0, scale: 1.1 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-hidden bg-[#E8D3B1] select-none"
      aria-label="Pre-Invitation Opening Experience"
    >
      {/* Sandstone Islamic Architectural Courtyard Background */}
      <motion.div
        animate={isTransitioning ? { scale: 1.14 } : { scale: 1.01 }}
        transition={{ duration: 1.15, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <ResponsivePicture
          desktopSrc={openingDesktopBg}
          mobileSrc={openingMobileBg}
          alt="Luxurious sandstone Islamic architectural courtyard in warm golden sunlight"
          loading="eager"
          objectPosition="center center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(56,35,19,0.28) 0%, rgba(232,211,177,0.08) 46%, rgba(56,35,19,0.72) 100%)',
          }}
        />
      </motion.div>

      {/* Subtle Flanking Lanterns */}
      <div className="absolute top-0 left-4 sm:left-14 z-10 opacity-85 pointer-events-none">
        <IslamicLantern chainLength={34} delay={0.2} />
      </div>
      <div className="hidden sm:block absolute top-0 right-14 z-10 opacity-85 pointer-events-none">
        <IslamicLantern chainLength={46} delay={1.3} />
      </div>

      {/* Warm Ambient Dust Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0.2, y: 10 }}
            animate={{
              opacity: [0.15, 0.72, 0.15],
              y: [-14, 12, -14],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              backgroundColor: '#FFF9ED',
              boxShadow: '0 0 10px 2px rgba(212, 175, 55, 0.65)',
            }}
            className="absolute rounded-full"
          />
        ))}
      </div>

      {/* Shared Character Wrapper Placed Directly on the Courtyard Floor (No Card, No Border) */}
      <div
        className="pointer-events-none absolute bottom-[16%] sm:bottom-[15%] md:bottom-[14%] left-1/2 -translate-x-1/2 z-20 w-[215px] sm:w-[300px] md:w-[350px] lg:w-[385px] aspect-[1086/1448]"
      >
        {/* Subtle Ground Contact Shadow on Courtyard Marble */}
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[78%] h-4 rounded-full bg-[#382313]/35 blur-md"
          aria-hidden="true"
        />

        {/* Standing Image (before_hand.png) */}
        <motion.img
          src={beforeHandImg}
          alt="Two businessmen standing respectfully in formal suits"
          draggable={false}
          initial={false}
          animate={{ opacity: showAfterHand ? 0 : isTransitioning ? 0.2 : 1 }}
          transition={{ duration: 0.32, ease: 'easeInOut' }}
          className="absolute inset-0 h-full w-full object-contain pointer-events-none"
        />

        {/* Handshake Image (after_hand.png) */}
        <motion.img
          src={afterHandImg}
          alt="Two businessmen performing a respectful professional handshake"
          draggable={false}
          initial={false}
          animate={{ opacity: showAfterHand ? (isTransitioning ? 0.2 : 1) : 0 }}
          transition={{ duration: 0.32, ease: 'easeInOut' }}
          className="absolute inset-0 h-full w-full object-contain pointer-events-none"
        />
      </div>

      {/* Golden Arch Illumination & Light Sweep During Transition */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isTransitioning ? 1 : showAfterHand ? 0.35 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,249,237,0.55) 0%, rgba(212,175,55,0.28) 38%, rgba(56,35,19,0) 74%)',
        }}
        aria-hidden="true"
      />

      {isTransitioning && (
        <motion.div
          initial={{ x: '-110%', opacity: 0 }}
          animate={{ x: '130%', opacity: [0, 0.85, 0] }}
          transition={{ duration: 0.95, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 z-20 w-48 -skew-x-12"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(248,240,227,0.7) 50%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* RAC Branding Reveal During Transition */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          >
            <img
              src={racLogo}
              alt="RAC — RIFAH Annual Conclave"
              className="w-52 sm:w-72 h-auto object-contain drop-shadow-[0_12px_32px_rgba(56,35,19,0.55)]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Controls Bar */}
      <div className="relative z-30 flex items-center justify-between px-4 sm:px-10 pt-5 sm:pt-7">
       

        
      </div>

      {/* Bottom Headline, Supporting Text & OPEN INVITATION CTA */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8 z-30 flex flex-col items-center px-4 text-center">

        <p className="mt-1.5 font-playfair italic text-sm sm:text-base md:text-lg text-[#F8F0E3] drop-shadow-[0_2px_8px_rgba(56,35,19,0.75)]">
          Where Trust Begins, Partnerships Grow.
        </p>

        <div className="mt-4 flex flex-col items-center">
          {!hasStarted ? (
            <motion.button
              type="button"
              onClick={handleOpenInvitation}
              disabled={!assetsReady || hasStarted}
              whileHover={assetsReady ? { scale: 1.03 } : undefined}
              whileTap={assetsReady ? { scale: 0.98 } : undefined}
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#C18A32] via-[#D4AF37] to-[#C18A32] px-7 sm:px-9 py-3 sm:py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#382313] shadow-[0_10px_28px_rgba(56,35,19,0.45)] border border-[#FFF9ED]/60 transition-shadow hover:shadow-[0_12px_34px_rgba(212,175,55,0.5)] cursor-pointer disabled:opacity-60"
            >
              <span>Open Invitation</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <ArrowRight className="w-4 h-4 text-[#382313]" />
              </motion.span>
            </motion.button>
          ) : (
            <div className="inline-flex items-center gap-3 rounded-full bg-[#382313]/80 backdrop-blur-md px-4 py-1.5 border border-[#D4AF37]/45">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${shakeCount >= 1 ? 'bg-[#D4AF37]' : 'bg-[#FFF9ED]/35'
                    }`}
                />
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${shakeCount >= 2 ? 'bg-[#D4AF37]' : 'bg-[#FFF9ED]/35'
                    }`}
                />
              </div>
              <span className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#F8F0E3]">
                {STAGE_LABEL[stage]}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
};
