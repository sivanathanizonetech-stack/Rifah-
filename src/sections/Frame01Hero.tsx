import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import frame1Desktop from '@/assets/bg/frame_1.webp';
import frame1Mobile from '@/assets/bg/frame_1_mobile.webp';
import rifahLogoDefault from '@/assets/bg/rifah-logo.webp';
import racLogoDefault from '@/assets/bg/rac-logo.webp';
import { resolveBrandLogo } from '@/utils/assetResolver';
import { EVENT_DETAILS } from '@/data/eventData';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { IslamicLantern } from '@/components/common/IslamicLantern';
import { WordReveal } from '@/components/animations/RevealText';

export const Frame01Hero: React.FC = () => {
  const rifahLogo = resolveBrandLogo('rifah-logo.png') ?? rifahLogoDefault;
  const racLogo = resolveBrandLogo('rac-logo') ?? racLogoDefault;

  const scrollToAbout = () => {
    document.getElementById('frame-02')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="frame-01"
      className="relative min-h-screen overflow-hidden bg-[#FBEBD0] py-8 sm:py-12 flex items-center"
    >
      {/* Full-Size Contained Background Image Layer (No Zoom / No Crop / No Top Gap) */}
      <div className="absolute inset-0">
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet={frame1Desktop} />
          <img
            src={frame1Mobile}
            alt="RIFAH Annual Conclave 2027 Grand Islamic Summit Atrium"
            loading="eager"
            className="h-full w-full object-contain object-top"
          />
        </picture>
      </div>

      {/* Flanking Hanging Golden Lamps */}
      <div className="pointer-events-none absolute top-0 left-[5%] sm:left-[12%] z-10">
        <IslamicLantern chainLength={34} delay={0.2} />
      </div>
      <div className="pointer-events-none absolute top-0 right-[5%] sm:right-[12%] z-10">
        <IslamicLantern chainLength={34} delay={1.1} />
      </div>

      {/* Hero Content Positioned Cleanly Inside the Arch */}
      <div className="relative z-10 mx-auto w-full max-w-3xl px-5 sm:px-10">
        <div className="relative mx-auto px-2 sm:px-6 pt-24 sm:pt-28 pb-4 text-center">

          {/* 1. Presenter Line */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs sm:text-base md:text-lg uppercase tracking-[0.26em] font-bold text-[#C18A32]"
          >
            {EVENT_DETAILS.presenter}
          </motion.p>

          {/* 2. Brand Logos Pair */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 inline-flex items-center justify-center gap-4 sm:gap-7 mt-2.5 sm:mt-3 mb-2.5 sm:mb-3 rounded-2xl bg-white/80 backdrop-blur-[2px] border border-[#C18A32]/25 px-5 py-2.5 sm:px-8 sm:py-3 shadow-sm"
          >
            <img
              src={rifahLogo}
              alt="RIFAH Chamber of Commerce and Industry"
              className="h-11 sm:h-16 md:h-20 w-auto object-contain"
            />
            <span className="h-9 sm:h-14 w-px bg-[#C18A32]/50" />
            <img
              src={racLogo}
              alt="RAC — RIFAH Annual Conclave"
              className="h-11 sm:h-16 md:h-20 w-auto object-contain"
            />
          </motion.div>

          {/* 3. Grand Title (Word-by-Word Reveal) */}
          <WordReveal
            as="h1"
            text={EVENT_DETAILS.eventName}
            highlightWords={['2027']}
            delay={0.55}
            immediate
            className="mt-1.5 sm:mt-2 font-cormorant text-[28px] sm:text-5xl lg:text-6xl font-bold tracking-wide text-[#382313] leading-[1.06]"
          />

          {/* 4. Host & Chapters (Sequential One-by-One) */}
          <div className="mt-5 space-y-1.5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="font-cormorant text-xl sm:text-2xl md:text-3xl font-bold tracking-wider uppercase text-[#593719]"
            >
              {EVENT_DETAILS.hostLine}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-playfair text-sm sm:text-base md:text-lg font-semibold tracking-[0.16em] uppercase text-[#C18A32]"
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
            <span className="font-cormorant text-sm sm:text-base md:text-lg font-bold tracking-[0.2em] uppercase text-[#593719]">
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
