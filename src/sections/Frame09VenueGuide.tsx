import React from 'react';
import { motion } from 'framer-motion';
import { CarFront, ExternalLink, Info, MapPin, Navigation, Plane } from 'lucide-react';
import venueDesktop from '@/assets/bg/venue-convention-desktop.webp';
import venueMobile from '@/assets/bg/venue-convention-mobile.webp';
import bgFrame5Desktop from '@/assets/bg/frame_5.webp';
import bgFrame5Mobile from '@/assets/bg/frame_5_mobile.webp';
import { EVENT_DETAILS } from '@/data/eventData';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { MaskReveal } from '@/components/animations/MaskReveal';
import { WordReveal } from '@/components/animations/RevealText';

export const Frame09VenueGuide: React.FC = () => {
  return (
    <section
      id="frame-09"
      className="relative py-20 sm:py-28 bg-[#F8F0E3] bg-islamic-lattice-subtle overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame5Desktop} mobileSrc={bgFrame5Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block font-cormorant text-sm sm:text-base md:text-lg font-bold uppercase tracking-[0.26em] text-[#C18A32]">
            Venue &amp; Guest Guide
          </span>
          <WordReveal
            as="h2"
            text="Grand Empire Convention Hall"
            highlightWords={['Grand', 'Empire']}
            className="mt-2 font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
          />
          <OrnamentalDivider className="my-5" width="md" />
          <p className="text-sm sm:text-base text-[#593719] leading-relaxed">
            {EVENT_DETAILS.venueLocality} · {EVENT_DETAILS.dateLabel}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Venue Architectural Visual with Rounded Expand Mask */}
          <div className="lg:col-span-7">
            <MaskReveal variant="rounded-expand">
              <div className="relative p-2.5 sm:p-3.5 rounded-t-[200px] sm:rounded-t-[260px] rounded-b-3xl bg-[#FFF9ED] border border-[#C18A32]/55 shadow-gold-lg">
                <div className="aspect-[3/4] sm:aspect-[16/10] overflow-hidden rounded-t-[190px] sm:rounded-t-[250px] rounded-b-2xl bg-[#E8D3B1] relative">
                  <ResponsivePicture
                    desktopSrc={venueDesktop}
                    mobileSrc={venueMobile}
                    alt="Grand Empire Convention Hall, Kattur, Tiruchirappalli"
                    objectPosition="center center"
                  />

                  {/* Animated Location Pin Badge */}
                  <motion.div
                    initial={{ y: -12, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm rounded-2xl bg-[#FFF9ED]/92 backdrop-blur-md border border-[#C18A32]/50 px-4 py-3 shadow-gold flex items-center gap-3"
                  >
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#382313] text-[#D4AF37]"
                    >
                      <MapPin className="w-5 h-5" />
                    </motion.div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C18A32]">
                        Event Venue
                      </p>
                      <p className="font-cormorant text-lg font-bold text-[#382313] leading-tight">
                        {EVENT_DETAILS.venueName}
                      </p>
                      <p className="text-xs text-[#593719]">Kattur, Tiruchirappalli</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </MaskReveal>
          </div>

          {/* Location Details, Verified Transport Guidance & Directions */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl bg-[#FFF9ED] border border-[#C18A32]/50 p-6 sm:p-7 shadow-gold"
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C18A32]">
                Address &amp; Navigation
              </p>
              <h3 className="mt-2 font-cormorant text-2xl sm:text-3xl font-bold text-[#382313]">
                {EVENT_DETAILS.venueName}
              </h3>
              <p className="mt-2 text-sm text-[#593719] leading-relaxed">
                {EVENT_DETAILS.venueFullAddress}
              </p>

              <motion.a
                href={EVENT_DETAILS.venueGoogleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#382313] hover:bg-[#593719] text-[#FFF9ED] border border-[#D4AF37]/60 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors shadow-gold"
              >
                <Navigation className="w-4 h-4 text-[#D4AF37]" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </motion.a>
            </motion.div>

            {/* Verified Connectivity & Guest Information */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl bg-[#FFF9ED] border border-[#C18A32]/40 p-6 space-y-4 shadow-card"
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#593719]">
                Transport &amp; Guest Guidance
              </p>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F0E3] border border-[#C18A32]/35 text-[#C18A32]">
                  <Plane className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#382313]">
                    Tiruchirappalli International Airport (TRZ)
                  </p>
                  <p className="text-xs text-[#593719]/90 leading-relaxed">
                    Approx. 10–12 km from Kattur (~25–30 minutes by road via Airport–Thanjavur Road corridors).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F0E3] border border-[#C18A32]/35 text-[#C18A32]">
                  <CarFront className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#382313]">
                    City Access (Thanjavur Road / NH-83)
                  </p>
                  <p className="text-xs text-[#593719]/90 leading-relaxed">
                    Approx. 8 km east of central Thillai Nagar (~20 minutes by road). Venue lies along main Thanjavur Road in Pappakurichi, Kattur.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[#C18A32]/20">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F0E3] border border-[#C18A32]/35 text-[#C18A32]">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#382313]">
                    Accommodation &amp; On-Site Assistance
                  </p>
                  <p className="text-xs text-[#593719]/90 leading-relaxed">
                    No official hotel partnerships are listed in the brochure; visiting delegates may book Tiruchirappalli city hotels independently. On-site parking and reception guidance are coordinated at the convention hall entrance.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
