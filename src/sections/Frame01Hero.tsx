import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, ChevronDown } from 'lucide-react';
import heroDesktop from '@/assets/frames/frame01/desktop/hero-summit-desktop.jpg';
import heroMobile from '@/assets/frames/frame01/mobile/hero-summit-mobile.jpg';
import rifahLogoDefault from '@/assets/branding/rifah-logo.svg';
import racLogoDefault from '@/assets/branding/rac-logo.svg';
import { resolveBrandLogo } from '@/utils/assetResolver';
import { EVENT_DETAILS } from '@/data/eventData';
import { useCountdown } from '@/hooks/useCountdown';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

gsap.registerPlugin(ScrollTrigger);

export const Frame01Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const archPathRef = useRef<SVGPathElement>(null);
  const countdown = useCountdown(EVENT_DETAILS.isoDate);

  const rifahLogo = resolveBrandLogo('rifah-logo') ?? rifahLogoDefault;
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
      if (archPathRef.current) {
        const len = archPathRef.current.getTotalLength();
        gsap.fromTo(
          archPathRef.current,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.8, delay: 0.25, ease: 'power3.out' }
        );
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
      className="relative min-h-screen overflow-hidden bg-[#E8D3B1] py-10 sm:py-16 flex items-center"
    >
      {/* Parallax Background Image Layer (Separate Desktop & Mobile) */}
      <div ref={bgRef} className="absolute inset-0 scale-105 will-change-transform">
        <ResponsivePicture
          desktopSrc={heroDesktop}
          mobileSrc={heroMobile}
          alt="RIFAH Annual Conclave 2027 Grand Islamic Summit Atrium"
          loading="eager"
          objectPosition="center center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(248,240,227,0.88) 0%, rgba(232,211,177,0.78) 46%, rgba(232,211,177,0.94) 100%)',
          }}
        />
      </div>

      {/* Subtle Islamic Pattern Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-islamic-lattice-subtle opacity-60" aria-hidden="true" />

      {/* Large Architectural Arch Frame */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0% round 48% 48% 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0 0)' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto rounded-t-[180px] sm:rounded-t-[260px] lg:rounded-t-[320px] rounded-b-3xl bg-[#FFF9ED]/88 backdrop-blur-md border border-[#C18A32]/50 shadow-gold-lg px-5 sm:px-10 lg:px-16 pt-12 sm:pt-16 pb-10 sm:pb-12 text-center"
        >
          {/* SVG Arch Ornament Drawing Itself */}
          <svg
            viewBox="0 0 800 180"
            className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-[92%] max-w-[740px] h-auto opacity-75"
            fill="none"
            aria-hidden="true"
          >
            <path
              ref={archPathRef}
              d="M36 175C58 88 215 18 400 14C585 18 742 88 764 175"
              stroke="#C18A32"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>

          {/* Brand Logos Pair */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative z-10 flex items-center justify-center gap-4 sm:gap-7 mb-5"
          >
            <img
              src={rifahLogo}
              alt="RIFAH Chamber of Commerce and Industry"
              className="h-12 sm:h-16 w-auto object-contain"
            />
            <span className="h-10 w-px bg-[#C18A32]/45" />
            <img
              src={racLogo}
              alt="RAC — RIFAH Annual Conclave"
              className="h-11 sm:h-14 w-auto object-contain"
            />
          </motion.div>

          {/* Presenter Line */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="text-xs sm:text-sm uppercase tracking-[0.3em] font-semibold text-[#C18A32]"
          >
            {EVENT_DETAILS.presenter}
          </motion.p>

          {/* Grand Title (Word-by-Word Reveal) */}
          <WordReveal
            as="h1"
            text={EVENT_DETAILS.eventName}
            highlightWords={['2027']}
            delay={0.42}
            className="mt-3 font-cormorant text-4xl sm:text-6xl lg:text-7xl font-bold tracking-wide text-[#382313] leading-[1.06]"
          />

          {/* Host & Chapters */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65 }}
            className="mt-4 space-y-1"
          >
            <p className="text-sm sm:text-base font-semibold tracking-wider uppercase text-[#593719]">
              {EVENT_DETAILS.hostLine}
            </p>
            <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#C18A32]">
              {EVENT_DETAILS.chapters}
            </p>
          </motion.div>

          <OrnamentalDivider className="my-6" width="lg" />

          {/* Theme Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.78 }}
            className="inline-block rounded-full border border-[#C18A32]/50 bg-[#F8F0E3] px-5 sm:px-8 py-2 shadow-sm"
          >
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.26em] uppercase text-[#593719]">
              Theme: <span className="text-[#C18A32]">{EVENT_DETAILS.theme}</span>
            </span>
          </motion.div>

          {/* Main Tagline (Desktop horizontal / Mobile stacked) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.88 }}
            className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-4 font-playfair italic text-base sm:text-lg lg:text-xl text-[#593719]"
          >
            {EVENT_DETAILS.taglines.map((line, i) => (
              <React.Fragment key={line}>
                <span>{line}</span>
                {i < EVENT_DETAILS.taglines.length - 1 && (
                  <span className="hidden sm:inline text-[#C18A32]" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </motion.div>

          {/* Event Date & Venue Composition (Desktop two-column / Mobile stacked) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.98 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto text-left"
          >
            <div className="flex items-start gap-3.5 rounded-2xl bg-[#F8F0E3]/90 border border-[#C18A32]/35 px-5 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF9ED] border border-[#C18A32]/40 text-[#C18A32]">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C18A32]">
                  Conclave Date
                </p>
                <p className="mt-0.5 font-cormorant text-xl sm:text-2xl font-bold text-[#382313]">
                  {EVENT_DETAILS.dateLabel}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl bg-[#F8F0E3]/90 border border-[#C18A32]/35 px-5 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF9ED] border border-[#C18A32]/40 text-[#C18A32]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C18A32]">
                  Grand Venue
                </p>
                <p className="mt-0.5 font-cormorant text-xl sm:text-2xl font-bold text-[#382313] leading-tight">
                  {EVENT_DETAILS.venueName}
                </p>
                <p className="text-xs sm:text-sm text-[#593719]">{EVENT_DETAILS.venueLocality}</p>
              </div>
            </div>
          </motion.div>

          {/* Smooth Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.08 }}
            className="mt-7"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#593719] mb-3">
              {countdown.hasStarted ? 'Conclave Day Has Arrived' : 'Countdown to the Conclave'}
            </p>
            <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Minutes', value: countdown.minutes },
                { label: 'Seconds', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl bg-[#382313] text-[#FFF9ED] border border-[#D4AF37]/45 py-2.5 sm:py-3 px-2 shadow-sm"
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
          </motion.div>

          {/* Scroll Invitation Cue */}
          <motion.button
            type="button"
            onClick={scrollToAbout}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.25 }}
            className="mt-8 inline-flex flex-col items-center gap-1 text-xs uppercase tracking-[0.22em] text-[#593719] hover:text-[#C18A32] transition-colors cursor-pointer"
          >
            <span>Explore the Invitation</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-[#C18A32]" />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
