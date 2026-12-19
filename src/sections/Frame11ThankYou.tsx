import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Calendar, MapPin } from 'lucide-react';
import thankYouDesktop from '@/assets/bg/thankyou-mosque-desktop.webp';
import thankYouMobile from '@/assets/bg/thankyou-mosque-mobile.webp';
import qrCodeImg from '@/assets/bg/qr-code.png';
import { EVENT_DETAILS } from '@/data/eventData';
import { SectionBackground } from '@/components/common/SectionBackground';
import { IslamicLantern } from '@/components/common/IslamicLantern';
import { WordReveal } from '@/components/animations/RevealText';

const CLOSING_SPARKLES = [
  { id: 1, x: '12%', y: '22%', size: 4, delay: 0.2, dur: 4.8 },
  { id: 2, x: '24%', y: '74%', size: 3, delay: 1.0, dur: 5.5 },
  { id: 3, x: '78%', y: '24%', size: 4, delay: 0.6, dur: 5.1 },
  { id: 4, x: '88%', y: '68%', size: 3, delay: 1.4, dur: 4.9 },
];

export const Frame11ThankYou: React.FC = () => {
  const configuredUrl = EVENT_DETAILS.officialDestinationUrl;
  const hasOfficialUrl = Boolean(configuredUrl);

  return (
    <footer
      id="frame-11"
      className="relative pt-24 pb-2 sm:pt-28 sm:pb-3 sm:min-h-screen sm:flex sm:flex-col sm:justify-between bg-[#DFC7A0] bg-islamic-lattice-subtle overflow-hidden"
    >
      {/* Full-Fit Background Architectural Twilight Mosque Scene (No Zoom) */}
      <SectionBackground
        desktopSrc={thankYouDesktop}
        mobileSrc={thankYouMobile}
        fitClassName="object-fill"
        opacityClassName="opacity-100"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(223,199,160,0.32) 0%, rgba(232,211,177,0.18) 50%, rgba(56,35,19,0.16) 100%)',
        }}
        aria-hidden="true"
      />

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

      {/* Top-Centered Logos + Arabic Greeting + Thank You, then Left QR / Right Details */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 sm:px-10">
        {/* Top Center Header */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 inline-flex items-center justify-center gap-5 sm:gap-12 px-4 py-2"
          >
            {/* Soft White Radial Glow Behind Logos (No Box) */}
            {/* <div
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
              className="h-14 sm:h-24 md:h-28 w-auto object-contain drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)]"
            />
            <span className="h-12 sm:h-20 w-px bg-[#C18A32]/50" />
            <img
              src={racLogo}
              alt="RAC — RIFAH Annual Conclave"
              className="h-14 sm:h-24 md:h-28 w-auto object-contain drop-shadow-[0_4px_14px_rgba(255,255,255,0.95)]"
            /> */}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            lang="ar"
            dir="rtl"
            className="mt-5 font-arabic text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06] text-[#5C170E] drop-shadow-[0_2px_10px_rgba(193,138,50,0.25)]"
          >
            جزاك الله خيراً
          </motion.p>

          <WordReveal
            as="h2"
            text="Thank You!"
            highlightWords={['You!']}
            immediate
            className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06] text-[#5C170E] drop-shadow-[0_2px_10px_rgba(193,138,50,0.25)]"
          />
        </div>

        {/* Left: QR Code | Right: Appreciation Message, Taglines & Event Details */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Stored QR Code & Back to Top */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="w-full max-w-xs mt-[-20px] text-center">
              <p className="mt-4 text-xs pb-4 sm:text-sm font-bold uppercase tracking-[0.18em] text-[#382313]">
                Scan for Participant registration
              </p>
              <img
                src={qrCodeImg}
                alt="QR Code for RIFAH Annual Conclave 2027 Event Details and Enquiries"
                className="mx-auto h-36 w-36 sm:h-44 sm:w-44 object-contain mix-blend-multiply"
              />



              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="relative mt-4 inline-flex items-center justify-center rounded-full p-[5px] overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.5),0_6px_16px_rgba(92,23,14,0.35)]"
              >
                {/* Rotating Conic-Gradient Light Ring */}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute -inset-[100%]"
                  style={{
                    background:
                      'conic-gradient(rgb(92, 23, 14) 0deg, rgb(193, 138, 50) 55deg, rgb(255, 243, 176) 105deg, rgb(212, 175, 55) 155deg, rgb(92, 23, 14) 220deg, rgb(232, 202, 100) 295deg, rgb(92, 23, 14) 360deg)',
                  }}
                />
                <a
                  href="https://rac27.rifahtrichy.org/registration"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5C170E] via-[#7A2014] to-[#5C170E] px-7 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#FFF9ED] hover:brightness-110 transition-all"
                >
                  <span>Register</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#F5DC86]" />
                </a>
              </motion.div>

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
            </div>
          </motion.div>

          {/* Right Column: Explore Our Sites & Event Details */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#382313]">
              Explore Our Sites
            </p>

            <div className="mt-3.5 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="https://rifah.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5C170E] via-[#7A2014] to-[#5C170E] border border-[#D4AF37]/80 px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#FFF9ED] shadow-md hover:brightness-110 transition-all"
              >
                <span>Our Zonal</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#F5DC86]" />
              </a>
              <a
                href="https://www.rifahtrichy.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5C170E] via-[#7A2014] to-[#5C170E] border border-[#D4AF37]/80 px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#FFF9ED] shadow-md hover:brightness-110 transition-all"
              >
                <span>Trichy</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#F5DC86]" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF9ED] border border-[#C18A32]/45 px-4 py-2 text-xs sm:text-sm font-medium text-[#382313] shadow-sm">
                <Calendar className="w-4 h-4 text-[#382313]" />
                <span>{EVENT_DETAILS.dateLabel}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF9ED] border border-[#C18A32]/45 px-4 py-2 text-xs sm:text-sm font-medium text-[#382313] shadow-sm">
                <MapPin className="w-4 h-4 text-[#382313]" />
                <span>
                  {EVENT_DETAILS.venueName}, {EVENT_DETAILS.venueLocality}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* iZone Technologies Branding & Contact Footer (Pinned to Bottom on Desktop) */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-6 sm:px-10 mt-6 sm:mt-auto">
        <div
          className="closing-izone-footer rounded-2xl bg-[#FFF9ED]/85 backdrop-blur-sm border border-[#C18A32]/35 px-4 py-3 text-center shadow-sm"
          aria-label="Branding and Contact"
        >
          <div className="closing-izone-footer-inner flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#593719]">
            <span>
              Designed &amp; Developed by{' '}
              <a
                href="https://www.izonetech.in/?utm_source=chatgpt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="closing-izone-link font-semibold text-[#C18A32] hover:text-[#382313] underline decoration-[#C18A32]/50 underline-offset-4 transition-colors"
              >
                iZone Technologies
              </a>
            </span>
            <span className="closing-izone-divider hidden sm:inline text-[#C18A32]/60" aria-hidden="true">
              |
            </span>
            <span>
              Want an e-invitation like this?{' '}
              <a
                href="https://wa.me/919943077284?utm_source=chatgpt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="closing-izone-link font-semibold text-[#C18A32] hover:text-[#382313] underline decoration-[#C18A32]/50 underline-offset-4 transition-colors"
              >
                Contact us on WhatsApp
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
