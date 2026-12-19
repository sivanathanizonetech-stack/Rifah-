import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { RECENT_EVENTS_2026 } from '@/data/recentEventsData';
import bgFrame3Desktop from '@/assets/bg/frame_3.webp';
import bgFrame3Mobile from '@/assets/bg/frame_3_mobile.webp';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

export const Frame04RecentEvents: React.FC = () => {
  return (
    <section
      id="frame-04-events"
      className="relative pt-24 pb-20 sm:py-28 bg-[#DFC7A0] bg-islamic-lattice overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame3Desktop} mobileSrc={bgFrame3Mobile} fitClassName="object-fill" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block font-cormorant text-sm sm:text-base md:text-lg font-bold uppercase tracking-[0.26em] text-[#593719]">
            RIFAH National Calendar · 2026
          </span>
          <WordReveal
            as="h2"
            text="Our Recent Event"
            highlightWords={['Recent', 'Event']}
            className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06] text-[#5C170E] drop-shadow-[0_2px_10px_rgba(193,138,50,0.25)]"
          />
          <OrnamentalDivider className="my-5" width="md" />
          <p className="text-sm sm:text-base text-[#593719] leading-relaxed">
            Highlights from the latest 2026 chapter gatherings and business networking meets across India.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {RECENT_EVENTS_2026.map((ev, idx) => (
            <motion.article
              key={ev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl bg-[#FFF9ED] border border-[#C18A32]/45 hover:border-[#D4AF37] p-5 shadow-card hover:shadow-gold transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-[#F8F0E3] border border-[#C18A32]/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C18A32]">
                    {ev.chapter}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#593719]/75">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-4 font-cormorant text-xl sm:text-2xl font-bold text-[#382313] leading-snug">
                  {ev.title}
                </h3>

                <div className="mt-4 space-y-2 text-xs sm:text-sm text-[#593719]">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 shrink-0 text-[#382313]" />
                    <span>{ev.dateLabel}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0 text-[#382313]" />
                    <span>{ev.timeLabel}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#382313]" />
                    <span className="leading-snug">{ev.venue}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#C18A32]/20">
                <a
                  href={ev.eventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C18A32] hover:text-[#382313] transition-colors"
                >
                  <span>View Event</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        
      </div>
    </section>
  );
};
