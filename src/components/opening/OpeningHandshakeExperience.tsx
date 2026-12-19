import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import openingDesktopBg from '@/assets/bg/opening-background-desktop.webp';
import openingMobileBg from '@/assets/bg/opening-background-mobile.webp';
import racLogoDefault from '@/assets/bg/rac-logo.webp';
import { resolveBrandLogo } from '@/utils/assetResolver';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { IslamicLantern } from '@/components/common/IslamicLantern';
import { GoldGlitterOverlay } from '@/components/common/GoldGlitterOverlay';

interface OpeningHandshakeExperienceProps {
  onEnterConclave: () => void;
  onStartAudio?: () => void;
}

type EntranceStage = 'idle' | 'zooming' | 'opening' | 'entering';

const STAGE_LABEL: Record<EntranceStage, string> = {
  idle: 'Welcome to RIFAH Annual Conclave 2027',
  zooming: 'Approaching the Grand Entrance',
  opening: 'Opening the Main Doors',
  entering: 'Welcome to RIFAH Annual Conclave 2027',
};

export const OpeningHandshakeExperience: React.FC<OpeningHandshakeExperienceProps> = ({
  onEnterConclave,
  onStartAudio,
}) => {
  const [stage, setStage] = useState<EntranceStage>('idle');
  const [hasStarted, setHasStarted] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);

  const startedRef = useRef(false);
  const enteredRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const racLogo = resolveBrandLogo('rac-logo') ?? racLogoDefault;

  // Preload opening courtyard backgrounds & logo before enabling OPEN INVITATION
  useEffect(() => {
    let active = true;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const sources = [isMobile ? openingMobileBg : openingDesktopBg, racLogo];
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
  }, [racLogo]);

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
    onStartAudio?.();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStage('opening');
      const t1 = window.setTimeout(() => setStage('entering'), 350);
      const t2 = window.setTimeout(finishOpening, 800);
      timersRef.current.push(t1, t2);
      return;
    }

    // Focus & zoom toward the main entrance door -> part double doors -> enter hall
    setStage('zooming');

    const t1 = window.setTimeout(() => {
      setStage('opening');
    }, 320);

    const t2 = window.setTimeout(() => {
      setStage('entering');
    }, 1350);

    const t3 = window.setTimeout(finishOpening, 2350);
    timersRef.current.push(t1, t2, t3);
  };

  const isZooming = stage !== 'idle';
  const isDoorOpen = stage === 'opening' || stage === 'entering';
  const isEntering = stage === 'entering';

  const bgScale = isEntering ? 2.55 : isDoorOpen ? 2.15 : isZooming ? 1.55 : 1;

  return (
    <motion.section
      initial={{ opacity: 1 }}
      animate={isEntering ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-hidden bg-[#E8D3B1] select-none"
      aria-label="Pre-Invitation Opening Experience"
    >
      {/* Grand Conclave Entrance Background Focusing & Zooming Into the Main Door */}
      <motion.div
        animate={{ scale: bgScale }}
        transition={{ duration: isEntering ? 1.0 : 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 origin-[50%_47.5%] md:origin-[50%_68%]"
      >
        <ResponsivePicture
          desktopSrc={openingDesktopBg}
          mobileSrc={openingMobileBg}
          alt="RIFAH Annual Conclave 2027 illuminated grand entrance"
          loading="eager"
          objectPosition="center top"
          imgClassName="!object-fill md:!object-cover"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(56,35,19,0.22) 0%, rgba(232,211,177,0.04) 48%, rgba(56,35,19,0.68) 100%)',
          }}
        />

        {/* Animated Main Double Glass & Gold Doors Locked to the Doorway Focal Point */}
        <div
          className="pointer-events-none absolute top-[47.5%] md:top-[68%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26vw] max-w-[140px] md:w-[13.5vw] md:max-w-[190px] h-[17.5vh] md:h-[19vh] [perspective:900px]"
          aria-hidden="true"
        >
          {/* Radiant Warm Interior Portal Glow Revealed as Doors Open */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={
              isEntering
                ? { opacity: 1, scale: 1.45 }
                : isDoorOpen
                ? { opacity: 0.95, scale: 1.1 }
                : isZooming
                ? { opacity: 0.45, scale: 0.95 }
                : { opacity: 0, scale: 0.85 }
            }
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="absolute inset-0 rounded-t-sm"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(255,252,240,0.98) 0%, rgba(248,225,155,0.82) 48%, rgba(212,175,55,0.25) 82%, transparent 100%)',
              boxShadow: isDoorOpen ? '0 0 42px 14px rgba(255, 240, 185, 0.72)' : 'none',
            }}
          />

          {/* Left & Right Double Door Leaves */}
          <div className="relative flex h-full w-full overflow-hidden">
            {/* Left Door Leaf */}
            <motion.div
              initial={{ x: '0%', rotateY: 0, opacity: 0 }}
              animate={
                isDoorOpen
                  ? { x: '-96%', rotateY: 56, opacity: 0.92 }
                  : isZooming
                  ? { x: '-6%', rotateY: 6, opacity: 0.65 }
                  : { x: '0%', rotateY: 0, opacity: 0 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-1/2 border-y border-l border-[#D4AF37]/80 border-r border-r-[#FFF9ED]/85 bg-gradient-to-br from-[#FFF9ED]/25 via-[#D4AF37]/15 to-[#593719]/35 backdrop-blur-[1px] shadow-[inset_0_0_14px_rgba(212,175,55,0.35)] flex items-center justify-end pr-1"
            >
              <span className="h-5 w-0.5 rounded-full bg-gradient-to-b from-[#FFF9ED] via-[#D4AF37] to-[#C18A32] shadow-sm" />
            </motion.div>

            {/* Right Door Leaf */}
            <motion.div
              initial={{ x: '0%', rotateY: 0, opacity: 0 }}
              animate={
                isDoorOpen
                  ? { x: '96%', rotateY: -56, opacity: 0.92 }
                  : isZooming
                  ? { x: '6%', rotateY: -6, opacity: 0.65 }
                  : { x: '0%', rotateY: 0, opacity: 0 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'right center' }}
              className="h-full w-1/2 border-y border-r border-[#D4AF37]/80 border-l border-l-[#FFF9ED]/85 bg-gradient-to-bl from-[#FFF9ED]/25 via-[#D4AF37]/15 to-[#593719]/35 backdrop-blur-[1px] shadow-[inset_0_0_14px_rgba(212,175,55,0.35)] flex items-center justify-start pl-1"
            >
              <span className="h-5 w-0.5 rounded-full bg-gradient-to-b from-[#FFF9ED] via-[#D4AF37] to-[#C18A32] shadow-sm" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Subtle Flanking Lanterns */}
      <motion.div
        animate={{ opacity: isZooming ? 0 : 0.85 }}
        transition={{ duration: 0.5 }}
        className="absolute top-0 left-4 sm:left-14 z-10 pointer-events-none"
      >
        <IslamicLantern chainLength={34} delay={0.2} />
      </motion.div>
      <motion.div
        animate={{ opacity: isZooming ? 0 : 0.85 }}
        transition={{ duration: 0.5 }}
        className="absolute top-0 right-4 sm:right-14 z-10 pointer-events-none"
      >
        <IslamicLantern chainLength={46} delay={1.3} />
      </motion.div>

      {/* Full-Page Falling Gold Glitter */}
      <GoldGlitterOverlay className="absolute inset-0 z-20" />

      {/* Warm Sanctuary Light Flood Expanding from the Open Doorway */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isEntering ? 1 : isDoorOpen ? 0.55 : isZooming ? 0.2 : 0 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            'radial-gradient(circle at 50% 54%, rgba(255,249,237,0.92) 0%, rgba(232,211,177,0.58) 42%, rgba(56,35,19,0) 78%)',
        }}
        aria-hidden="true"
      />

      {isEntering && (
        <motion.div
          initial={{ x: '-110%', opacity: 0 }}
          animate={{ x: '130%', opacity: [0, 0.85, 0] }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 z-20 w-48 -skew-x-12"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(248,240,227,0.75) 50%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* RAC Branding Reveal Inside the Open Hall Portal */}
      <AnimatePresence>
        {isEntering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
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

      {/* Bottom Supporting Text & OPEN INVITATION CTA */}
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
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] animate-pulse" aria-hidden="true" />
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
