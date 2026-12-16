import React from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Sparkles, ExternalLink, Calendar, MapPin, ArrowUp } from 'lucide-react';
import thankYouDesktop from '@/assets/bg/thankyou-mosque-desktop.webp';
import thankYouMobile from '@/assets/bg/thankyou-mosque-mobile.webp';
import rifahLogoDefault from '@/assets/bg/rifah-logo.webp';
import racLogoDefault from '@/assets/bg/rac-logo.webp';
import { resolveBrandLogo } from '@/utils/assetResolver';
import { EVENT_DETAILS } from '@/data/eventData';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { IslamicLantern } from '@/components/common/IslamicLantern';
import { WordReveal } from '@/components/animations/RevealText';

const CLOSING_SPARKLES = [
  { id: 1, x: '12%', y: '22%', size: 4, delay: 0.2, dur: 4.8 },
  { id: 2, x: '24%', y: '74%', size: 3, delay: 1.0, dur: 5.5 },
  { id: 3, x: '78%', y: '24%', size: 4, delay: 0.6, dur: 5.1 },
  { id: 4, x: '88%', y: '68%', size: 3, delay: 1.4, dur: 4.9 },
];

export const Frame11ThankYou: React.FC = () => {
  const rifahLogo = resolveBrandLogo('rifah-logo.png') ?? rifahLogoDefault;
  const racLogo = resolveBrandLogo('rac-logo') ?? racLogoDefault;
  const configuredUrl = EVENT_DETAILS.officialDestinationUrl;
  const hasOfficialUrl = Boolean(configuredUrl);
  const qrValue = hasOfficialUrl
    ? configuredUrl
    : typeof window !== 'undefined'
      ? window.location.href
      : 'https://rifah.org';

  const scrollToTop = () => {
    document.getElementById('frame-01')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="frame-11"
      className="relative py-20 sm:py-28 bg-[#DFC7A0] bg-islamic-lattice-subtle overflow-hidden"
    >
      {/* Background Architectural Twilight Mosque Scene */}
      <div className="absolute inset-0 opacity-75 pointer-events-none">
        <ResponsivePicture
          desktopSrc={thankYouDesktop}
          mobileSrc={thankYouMobile}
          alt="Sandal and gold Islamic arch framing mosque skyline"
          objectPosition="center center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(223,199,160,0.45) 0%, rgba(232,211,177,0.28) 50%, rgba(56,35,19,0.24) 100%)',
          }}
        />
      </div>

      {/* Sparing Golden Lanterns */}
      <div className="hidden sm:block absolute top-0 left-12 z-10 opacity-85 pointer-events-none">
        <IslamicLantern chainLength={42} delay={0.3} />
      </div>
      <div className="hidden sm:block absolute top-0 right-12 z-10 opacity-85 pointer-events-none">
        <IslamicLantern chainLength={42} delay={1.1} />
      </div>

      {/* Subtle Ambient Closing Sparkles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        {CLOSING_SPARKLES.map((s) => (
          <motion.span
            key={s.id}
            animate={{ opacity: [0.2, 0.85, 0.2], y: [-10, 10, -10] }}
            transition={{ duration: s.dur, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
            style={{
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              backgroundColor: '#FFF9ED',
              boxShadow: '0 0 10px 2px rgba(212, 175, 55, 0.65)',
            }}
            className="absolute rounded-full"
          />
        ))}
      </div>

      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-t-[150px] sm:rounded-t-[230px] rounded-b-3xl bg-[#FFF9ED]/92 backdrop-blur-md border border-[#C18A32]/60 shadow-gold-lg px-6 sm:px-12 lg:px-16 pt-14 sm:pt-18 pb-10 sm:pb-12 text-center"
        >
          {/* Inner Ornamental Double-Border Frame */}
          <span
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-t-[140px] sm:rounded-t-[218px] rounded-b-2xl border border-[#C18A32]/25"
            aria-hidden="true"
          />

          {/* Bookend Brand Logos Pair (RIFAH & RAC) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex items-center justify-center gap-4 sm:gap-7"
          >
            <img
              src={rifahLogo}
              alt="RIFAH Chamber of Commerce and Industry"
              className="h-12 sm:h-16 w-auto object-contain"
            />
            <span className="h-10 sm:h-12 w-px bg-[#C18A32]/45" />
            <img
              src={racLogo}
              alt="RAC — RIFAH Annual Conclave"
              className="h-12 sm:h-16 w-auto object-contain"
            />
          </motion.div>

          {/* Arabic Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            lang="ar"
            dir="rtl"
            className="relative z-10 mt-6 font-arabic text-4xl sm:text-5xl lg:text-6xl font-bold text-[#C18A32] drop-shadow-[0_2px_10px_rgba(193,138,50,0.18)]"
          >
            جزاك الله خيراً
          </motion.p>

          {/* English Thank You */}
          <WordReveal
            as="h2"
            text="Thank You!"
            highlightWords={['You!']}
            className="relative z-10 mt-2 font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
          />

          <OrnamentalDivider className="my-6" width="md" />

          <p className="relative z-10 mx-auto max-w-2xl text-base sm:text-lg text-[#593719] leading-relaxed">
            We sincerely appreciate your support and participation in the{' '}
            <span className="font-semibold text-[#382313]">{EVENT_DETAILS.eventName}</span>.
          </p>

          <p className="relative z-10 mt-2.5 font-playfair italic text-base sm:text-xl text-[#C18A32]">
            {EVENT_DETAILS.taglines.join(' · ')}
          </p>

          {/* Event Summary Pills */}
          <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F0E3] border border-[#C18A32]/40 px-4 py-2 text-xs sm:text-sm font-medium text-[#382313]">
              <Calendar className="w-4 h-4 text-[#C18A32]" />
              <span>{EVENT_DETAILS.dateLabel}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F0E3] border border-[#C18A32]/40 px-4 py-2 text-xs sm:text-sm font-medium text-[#382313]">
              <MapPin className="w-4 h-4 text-[#C18A32]" />
              <span>
                {EVENT_DETAILS.venueName}, {EVENT_DETAILS.venueLocality}
              </span>
            </div>
          </div>

          {/* Scannable Official QR Invitation Pass */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative z-10 mt-8 mx-auto max-w-sm rounded-3xl bg-[#F8F0E3] border border-[#C18A32]/55 p-6 shadow-gold"
          >
            <div className="mx-auto w-fit rounded-2xl bg-white p-3.5 border border-[#C18A32]/30 shadow-sm">
              <QRCodeSVG
                value={qrValue}
                size={160}
                bgColor="#FFFFFF"
                fgColor="#382313"
                level="M"
                includeMargin={true}
                title="QR Code for RIFAH Annual Conclave 2027 Event Details and Enquiries"
              />
            </div>

            <p className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#382313]">
              Scan for Event Details &amp; Enquiries
            </p>
            <p className="mt-1 text-xs text-[#593719]/85">
              Official Digital Invitation · {EVENT_DETAILS.hostLine}
            </p>

            {hasOfficialUrl && (
              <a
                href={configuredUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#382313] px-4 py-1.5 text-xs font-semibold text-[#FFF9ED] hover:bg-[#593719] transition-colors"
              >
                <span>Open Official Link</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
              </a>
            )}
          </motion.div>

          {/* Back to Top Action */}
          <div className="relative z-10 mt-7 flex justify-center">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-[#C18A32]/55 bg-[#FFF9ED] hover:bg-[#F8F0E3] px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#593719] hover:text-[#C18A32] shadow-sm transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#C18A32]" />
              <span>Back to Top</span>
            </button>
          </div>

          {/* Closing Metadata Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10 mt-8 pt-5 border-t border-[#C18A32]/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#593719]"
          >
            <span>
              {EVENT_DETAILS.organiser} · {EVENT_DETAILS.chapters}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#C18A32] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{EVENT_DETAILS.presenter}</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};
