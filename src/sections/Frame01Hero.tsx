import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import frame1Desktop from '@/assets/bg/frame_1.webp';
import frame1Mobile from '@/assets/bg/frame_1_mobile.webp';
import rifahLogoDefault from '@/assets/bg/rifah-logo.webp';
import racLogoDefault from '@/assets/bg/rac-logo.webp';
import { resolveBrandLogo } from '@/utils/assetResolver';
import { EVENT_DETAILS } from '@/data/eventData';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

gsap.registerPlugin(ScrollTrigger);

export const Frame01Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const rifahLogo = resolveBrandLogo('rifah-logo.png') ?? rifahLogoDefault;
  const racLogo = resolveBrandLogo('rac-logo') ?? racLogoDefault;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = () => {
    document.getElementById('frame-02')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="frame-01"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden py-10 sm:py-16 flex items-center"
    >
      {/* Background Image Layer (Separate Desktop & Mobile) */}
      <div ref={bgRef} className="absolute inset-0 scale-105 will-change-transform">
        <ResponsivePicture
          desktopSrc={frame1Desktop}
          mobileSrc={frame1Mobile}
          alt="RIFAH Annual Conclave 2027 Grand Islamic Summit Atrium"
          loading="eager"
          objectPosition="center center"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto px-4 sm:px-10 lg:px-16 py-10 sm:py-14 text-center">

          {/* 1. Presenter Line */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base md:text-lg uppercase tracking-[0.28em] font-bold text-[#C18A32]"
          >
            {EVENT_DETAILS.presenter}
          </motion.p>

          {/* 2. Brand Logos Pair (Large Size) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-center gap-5 sm:gap-9 mt-5 mb-5"
          >
            <img
              src={rifahLogo}
              alt="RIFAH Chamber of Commerce and Industry"
              className="h-16 sm:h-24 md:h-28 w-auto object-contain"
            />
            <span className="h-14 sm:h-20 w-px bg-[#C18A32]/50" />
            <img
              src={racLogo}
              alt="RAC — RIFAH Annual Conclave"
              className="h-16 sm:h-24 md:h-28 w-auto object-contain"
            />
          </motion.div>

          {/* 3. Grand Title (Word-by-Word Reveal) */}
          <WordReveal
            as="h1"
            text={EVENT_DETAILS.eventName}
            highlightWords={['2027']}
            delay={0.55}
            immediate
            className="mt-2 font-cormorant text-4xl sm:text-6xl lg:text-7xl font-bold tracking-wide text-[#382313] leading-[1.06]"
          />

          {/* 4. Host & Chapters (Sequential One-by-One) */}
          <div className="mt-5 space-y-1.5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-xl md:text-2xl font-bold tracking-wider uppercase text-[#593719]"
            >
              {EVENT_DETAILS.hostLine}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base md:text-lg font-semibold tracking-[0.18em] uppercase text-[#C18A32]"
            >
              {EVENT_DETAILS.chapters}
            </motion.p>
          </div>

          <OrnamentalDivider className="my-6" width="lg" />

          {/* 5. Theme Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.28, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block rounded-full border border-[#C18A32]/55 bg-[#F8F0E3]/90 px-6 sm:px-9 py-2.5 shadow-sm"
          >
            <span className="text-xs sm:text-sm md:text-base font-bold tracking-[0.22em] uppercase text-[#593719]">
              Theme: <span className="text-[#C18A32]">{EVENT_DETAILS.theme}</span>
            </span>
          </motion.div>

          {/* 6. Main Tagline (Sequential One-by-One) */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 font-playfair italic text-lg sm:text-xl lg:text-2xl text-[#593719]">
            {EVENT_DETAILS.taglines.map((line, i) => (
              <React.Fragment key={line}>
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 1.45 + i * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
                {i < EVENT_DETAILS.taglines.length - 1 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 1.52 + i * 0.14 }}
                    className="hidden sm:inline text-[#C18A32]"
                    aria-hidden="true"
                  >
                    ·
                  </motion.span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* 7. Scroll Invitation Cue */}
          <motion.button
            type="button"
            onClick={scrollToAbout}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.9 }}
            className="mt-8 inline-flex flex-col items-center gap-1.5 text-sm sm:text-base font-semibold uppercase tracking-[0.22em] text-[#593719] hover:text-[#C18A32] transition-colors cursor-pointer"
          >
            <span>Explore the Invitation</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-[#C18A32]" />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
