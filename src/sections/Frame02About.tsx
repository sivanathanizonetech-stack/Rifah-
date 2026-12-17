import React from 'react';
import { motion } from 'framer-motion';
import aboutDesktop from '@/assets/bg/about-chamber-desktop.webp';
import aboutMobile from '@/assets/bg/about-chamber-mobile.webp';
import aboutFrame from '@/assets/bg/about_frame.webp';
import bgFrame2Desktop from '@/assets/bg/frame_2.webp';
import bgFrame2Mobile from '@/assets/bg/frame_2_mobile.png';
import { ABOUT_FOCUS_ITEMS, EVENT_DETAILS } from '@/data/eventData';
import { useCountdown } from '@/hooks/useCountdown';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

const GROWTH_BARS = [
  { x: 34, height: 42 },
  { x: 96, height: 32 },
  { x: 158, height: 54 },
  { x: 220, height: 82 },
  { x: 282, height: 64 },
  { x: 344, height: 96 },
  { x: 406, height: 122 },
];

export const Frame02About: React.FC = () => {
  const countdown = useCountdown(EVENT_DETAILS.isoDate);

  return (
    <section
      id="frame-02"
      className="relative py-16 sm:py-24 bg-[#F8F0E3] bg-islamic-lattice-subtle overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame2Desktop} mobileSrc={bgFrame2Mobile} fitClassName="object-fill" />

      <div className="relative z-10 mx-auto max-w-7xl py-2 px-4 sm:px-6 lg:px-8">
        {/* Section Title Header (All Views) */}
        <div className="text-center max-w-3xl mx-auto">
         

          <WordReveal
            as="h2"
            text="About RIFAH Chamber of Commerce and Industry."
            highlightWords={['RIFAH', 'Industry.']}
            immediate
            className="mt-2 font-cormorant text-3xl sm:text-5xl font-bold text-[#382313] leading-[1.12]"
          />

          <OrnamentalDivider className="my-5" width="md" />
        </div>

        {/* Main Two-Column Grid: Image Left (Desktop) / Below Title (Mobile), Growth Timeline + Story + Countdown */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Framed Corporate Image */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[300px] sm:max-w-[380px] lg:max-w-none">
              <div className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden rounded-2xl bg-[#FFF9ED] shadow-gold-lg">
                <ResponsivePicture
                  desktopSrc={aboutDesktop}
                  mobileSrc={aboutMobile}
                  alt="RIFAH Chamber of Commerce and Industry executive collaboration"
                  objectPosition="center center"
                />
                <img
                  src={aboutFrame}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full object-fill mix-blend-multiply"
                />
              </div>
              <div className="mt-3 text-center">
                <span className="inline-block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C18A32]">
                  {EVENT_DETAILS.organiser}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Intro -> Unified Growth-Graph Story Timeline -> Countdown */}
          <div className="lg:col-span-7 space-y-6">
            {/* Intro Paragraph */}
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-[#593719] text-justify">
              RIFAH is a business network bringing together entrepreneurs, professionals and change-makers to encourage ethical business practices, networking, collaboration and inclusive growth.
            </p>

            {/* Unified Ascending Growth-Graph Timeline with Integrated Core Focus Content */}
            <div className="relative rounded-2xl bg-[#FFF9ED]/92 border border-[#C18A32]/45 p-4 sm:p-6 shadow-card overflow-hidden">
              {/* Subtle Rising Growth Bars & Upward Arrow Backdrop */}
              <svg
                viewBox="0 0 460 180"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="growthBarGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#E8D3B1" stopOpacity="0.04" />
                  </linearGradient>
                  <linearGradient id="growthLineGrad" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#C18A32" />
                    <stop offset="100%" stopColor="#D4AF37" />
                  </linearGradient>
                </defs>

                {GROWTH_BARS.map((bar, idx) => (
                  <motion.rect
                    key={bar.x}
                    x={bar.x}
                    y={170 - bar.height}
                    width="24"
                    height={bar.height}
                    rx="4"
                    fill="url(#growthBarGrad)"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: 'easeOut' }}
                    style={{ transformOrigin: `${bar.x + 12}px 170px` }}
                  />
                ))}

                <motion.path
                  d="M 24 150 L 106 108 L 172 128 L 266 72 L 324 94 L 418 28"
                  fill="none"
                  stroke="url(#growthLineGrad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="560"
                  initial={{ strokeDashoffset: 560 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />

                <motion.polygon
                  points="428,18 406,22 420,40"
                  fill="#D4AF37"
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: 1.05 }}
                  style={{ transformOrigin: '418px 28px' }}
                />
              </svg>

              {/* 4 Core Focus Timeline Steps Directly Over the Growth Graph */}
              <ol className="relative z-10 border-l-2 border-[#C18A32]/50 ml-2.5 pl-5 space-y-4">
                {ABOUT_FOCUS_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="relative"
                  >
                    <span
                      className="absolute -left-[29px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#382313] border border-[#D4AF37] text-[10px] font-bold text-[#E8CA64]"
                      aria-hidden="true"
                    >
                      {idx + 1}
                    </span>
                    <h3 className="font-cormorant text-lg sm:text-xl font-bold text-[#382313] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-[#593719] text-justify">
                      {item.description}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* 3. Live Conclave Countdown Timer (All Views) */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#593719] mb-2.5 text-center lg:text-left">
                {countdown.hasStarted ? 'Conclave Day Has Arrived' : 'Countdown to the Conclave'}
              </p>
              <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto lg:mx-0">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Minutes', value: countdown.minutes },
                  { label: 'Seconds', value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl bg-[#382313] text-[#FFF9ED] border border-[#D4AF37]/45 py-2.5 px-2 text-center shadow-sm"
                  >
                    <span className="block font-cormorant text-2xl sm:text-3xl font-bold text-[#E8CA64] leading-none">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#E8D3B1]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
