import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import frame1Desktop from '@/assets/bg/frame_1.webp';
import frame1Mobile from '@/assets/bg/frame_1_mobile.webp';
import rifahLogoDefault from '@/assets/bg/rifah-logo.webp';
import racLogoDefault from '@/assets/bg/rac-logo.webp';
import { resolveBrandLogo } from '@/utils/assetResolver';
import { EVENT_DETAILS } from '@/data/eventData';
import { useCountdown } from '@/hooks/useCountdown';
import { IslamicLantern } from '@/components/common/IslamicLantern';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

export const Frame01Hero: React.FC = () => {
  const rifahLogo = resolveBrandLogo('rifah-logo.png') ?? rifahLogoDefault;
  const racLogo = resolveBrandLogo('rac-logo') ?? racLogoDefault;
  const countdown = useCountdown(EVENT_DETAILS.isoDate);

  return (
    <section
      id="frame-01"
      className="relative min-h-screen overflow-hidden bg-[#FBEBD0] py-0 sm:py-12 flex items-center"
    >
      {/* Full-Size Contained Background Image Layer (No Zoom / No Crop / No Top Gap) */}
      <div className="absolute inset-0">
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet={frame1Desktop} />
          <img
            src={frame1Mobile}
            alt="RIFAH Annual Conclave 2027 Grand Islamic Summit Atrium"
            loading="eager"
            className="h-full w-full object-fill"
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
      <div className="relative z-10 mx-auto w-full max-w-4xl px-8 sm:px-10">
        <div className="relative mx-auto px-1 sm:px-6 pt-[72px] pb-[98px] sm:pt-20 sm:pb-8 text-center flex flex-col items-center">

          {/* 1. Stacked Brand Logos with Soft White Radial Shadow (No Box) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-2 sm:gap-4"
          >
            {/* Soft White Radial Glow Behind Logos */}
            <div
              className="pointer-events-none absolute -inset-x-10 -inset-y-5 -z-10"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.5) 45%, rgba(255,255,255,0) 74%)',
              }}
              aria-hidden="true"
            />
            <img
              src={rifahLogo}
              alt="RIFAH Chamber of Commerce and Industry"
              className="h-11 sm:h-16 md:h-18 w-auto object-contain drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)]"
            />
            <img
              src={racLogo}
              alt="RAC — RIFAH Annual Conclave"
              className="w-[195px] sm:w-[290px] md:w-[340px] h-auto object-contain drop-shadow-[0_4px_14px_rgba(255,255,255,0.95)]"
            />
          </motion.div>

          {/* 2. Grand Title */}
          <WordReveal
            as="h1"
            text="RIFAH ANNUAL CONCLAVE"
            delay={0.45}
            immediate
            className="mt-3 sm:mt-5 font-playfair text-[26px] sm:text-5xl lg:text-6xl font-bold uppercase tracking-wide text-[#2A180B] leading-[1.08]"
          />

          {/* Gold Ornamental Divider Under Title */}
          <OrnamentalDivider className="my-2 sm:my-3 !max-w-[230px] sm:!max-w-[320px]" />

          {/* 3. Date & Time */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1.5 sm:mt-2.5 flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-5 gap-y-1.5 sm:gap-y-2 font-playfair font-semibold text-[15px] sm:text-xl md:text-2xl text-[#2A180B]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-[#5C170E] via-[#7A2014] to-[#5C170E] border border-[#D4AF37]/75 shadow-[0_2px_8px_rgba(92,23,14,0.28)]">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F5DC86]" />
              </span>
              <span>{EVENT_DETAILS.dateLabel}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-[#5C170E] via-[#7A2014] to-[#5C170E] border border-[#D4AF37]/75 shadow-[0_2px_8px_rgba(92,23,14,0.28)]">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F5DC86]" />
              </span>
              <span>9:00 AM Onwards</span>
            </span>
          </motion.div>

          {/* 4. Live Conclave Countdown Timer (Sequential Upward Reveal: Days -> Hours -> Minutes -> Seconds) */}
          <div className="mt-4 sm:mt-5 w-full max-w-[295px] sm:max-w-md">
            <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Minutes', value: countdown.minutes },
                { label: 'Seconds', value: countdown.seconds },
              ].map((unit, idx) => (
                <motion.div
                  key={unit.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.95 + idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative rounded-lg sm:rounded-xl p-[2px] overflow-hidden shadow-md"
                >
                  {/* Rotating Mixed-Color Gradient Light Ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: idx * 0.35,
                    }}
                    className="pointer-events-none absolute -inset-[80%] z-0"
                    style={{
                      background:
                        'conic-gradient(from 0deg, #5C170E 0deg, #C18A32 55deg, #FFF3B0 105deg, #D4AF37 155deg, #5C170E 220deg, #E8CA64 295deg, #5C170E 360deg)',
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 rounded-[16px] sm:rounded-[18px] py-2 sm:py-2.5 px-1 sm:px-1.5 text-center bg-[#5C170E]">
                    <span className="block font-playfair text-xl sm:text-3xl font-bold leading-none text-[#F5DC86]">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="mt-1 sm:mt-1.5 block text-[9px] sm:text-[11px] font-semibold tracking-[0.06em] sm:tracking-[0.08em] text-[#F8F0E3]">
                      {unit.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 5. Venue Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 sm:mt-10 md:mt-12 flex items-center justify-center font-playfair font-semibold text-[15px] sm:text-xl md:text-2xl leading-snug text-[#2A180B]"
          >
            <div className="inline-flex items-start sm:items-center justify-center gap-2 text-center">
              <span className="mt-0.5 sm:mt-0 inline-flex items-center justify-center shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-[#5C170E] via-[#7A2014] to-[#5C170E] border border-[#D4AF37]/75 shadow-[0_2px_8px_rgba(92,23,14,0.28)]">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F5DC86]" />
              </span>
              <span className="sm:whitespace-nowrap">
                {EVENT_DETAILS.venueName},
                <br className="sm:hidden" />{' '}
                {EVENT_DETAILS.venueLocality}
              </span>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  );
};
