import React from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Sparkles, ExternalLink } from 'lucide-react';
import thankYouDesktop from '@/assets/frames/frame11/desktop/thankyou-mosque-desktop.svg';
import thankYouMobile from '@/assets/frames/frame11/mobile/thankyou-mosque-mobile.jpg';
import racLogoDefault from '@/assets/branding/rac-logo.svg';
import { resolveBrandLogo } from '@/utils/assetResolver';
import { EVENT_DETAILS } from '@/data/eventData';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { IslamicLantern } from '@/components/common/IslamicLantern';
import { MaskReveal } from '@/components/animations/MaskReveal';
import { WordReveal } from '@/components/animations/RevealText';

export const Frame11ThankYou: React.FC = () => {
  const racLogo = resolveBrandLogo('rac-logo') ?? racLogoDefault;
  const configuredUrl = EVENT_DETAILS.officialDestinationUrl;
  const hasOfficialUrl = Boolean(configuredUrl);
  const qrValue = hasOfficialUrl
    ? configuredUrl
    : typeof window !== 'undefined'
    ? window.location.href
    : 'https://rifah.org';

  return (
    <footer
      id="frame-11"
      className="relative py-20 sm:py-28 bg-[#DFC7A0] bg-islamic-lattice-subtle overflow-hidden"
    >
      {/* Background Architectural Twilight Mosque Scene */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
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
              'linear-gradient(180deg, rgba(223,199,160,0.92) 0%, rgba(232,211,177,0.72) 50%, rgba(56,35,19,0.22) 100%)',
          }}
        />
      </div>

      {/* Sparing Golden Lanterns */}
      <div className="hidden sm:block absolute top-0 left-12 z-10 opacity-80">
        <IslamicLantern chainLength={38} delay={0.3} />
      </div>
      <div className="hidden sm:block absolute top-0 right-12 z-10 opacity-80">
        <IslamicLantern chainLength={38} delay={1.1} />
      </div>

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MaskReveal variant="islamic-arch">
          <div className="rounded-t-[160px] sm:rounded-t-[240px] rounded-b-3xl bg-[#FFF9ED]/92 backdrop-blur-md border border-[#C18A32]/55 shadow-gold-lg px-6 sm:px-12 lg:px-16 pt-14 sm:pt-18 pb-12 text-center">
            {/* RAC Logo */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center"
            >
              <img src={racLogo} alt="RAC Logo" className="h-14 sm:h-16 w-auto object-contain" />
            </motion.div>

            {/* Arabic Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              lang="ar"
              dir="rtl"
              className="mt-5 font-arabic text-4xl sm:text-5xl lg:text-6xl font-bold text-[#C18A32]"
            >
              جزاك الله خيراً
            </motion.p>

            {/* English Thank You */}
            <WordReveal
              as="h2"
              text="Thank You!"
              highlightWords={['You!']}
              className="mt-2 font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
            />

            <OrnamentalDivider className="my-6" width="md" />

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#593719] leading-relaxed">
              We sincerely appreciate your support and participation in the RIFAH Annual Conclave 2027.
            </p>

            <p className="mt-3 font-playfair italic text-base sm:text-xl text-[#C18A32]">
              Building Partnerships. Empowering Entrepreneurs. Creating a Sustainable Future.
            </p>

            {/* Separate Scannable QR Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="mt-10 mx-auto max-w-sm rounded-3xl bg-[#F8F0E3] border border-[#C18A32]/55 p-6 shadow-gold"
            >
              {/* Crisp White Quiet-Space Frame Around Real Scannable QR Code */}
              <div className="mx-auto w-fit rounded-2xl bg-white p-4 border border-[#C18A32]/25 shadow-sm">
                <QRCodeSVG
                  value={qrValue}
                  size={168}
                  bgColor="#FFFFFF"
                  fgColor="#382313"
                  level="M"
                  includeMargin={true}
                  title="QR Code for RIFAH Annual Conclave 2027 Event Details and Enquiries"
                />
              </div>

              <p className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#382313]">
                Scan for Event Details &amp; Enquiries
              </p>

              {hasOfficialUrl ? (
                <a
                  href={configuredUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#C18A32] hover:underline break-all"
                >
                  <span>{configuredUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ) : (
                <div className="mt-3 rounded-xl bg-[#FFF9ED] border border-[#C18A32]/35 px-3 py-2 text-[11px] text-[#593719] leading-relaxed">
                  <span className="font-semibold text-[#C18A32]">Official URL Placeholder:</span>{' '}
                  Set <code className="font-mono text-[#382313]">VITE_EVENT_URL</code> to your verified event registration or enquiry URL before publishing.
                </div>
              )}
            </motion.div>

            {/* Closing Gold Sparkle & Metadata */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mt-10 pt-6 border-t border-[#C18A32]/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#593719]"
            >
              <span>
                {EVENT_DETAILS.organiser} · {EVENT_DETAILS.chapters}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#C18A32] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{EVENT_DETAILS.dateLabel} · {EVENT_DETAILS.venueName}</span>
              </span>
            </motion.div>
          </div>
        </MaskReveal>
      </div>
    </footer>
  );
};
