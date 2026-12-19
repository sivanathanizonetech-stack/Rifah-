import React from 'react';
import { motion } from 'framer-motion';
import { Award, BriefcaseBusiness, Handshake, Lightbulb } from 'lucide-react';
import netDesktop from '@/assets/bg/networking-handshake-desktop.webp';
import netMobile from '@/assets/bg/networking-handshake-mobile.webp';
import businessFrame from '@/assets/bg/business_frame.webp';
import bgFrame5Desktop from '@/assets/bg/frame_5.webp';
import bgFrame5Mobile from '@/assets/bg/frame_5_mobile.webp';
import { NETWORKING_CARDS } from '@/data/eventData';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { MaskReveal } from '@/components/animations/MaskReveal';
import { WordReveal, LineReveal } from '@/components/animations/RevealText';

const CARD_ICONS = [Award, Handshake, BriefcaseBusiness, Lightbulb];

export const Frame05Networking: React.FC = () => {
  return (
    <section
      id="frame-05"
      className="relative pt-28 pb-20 sm:py-28 bg-[#F8F0E3] bg-islamic-lattice-subtle overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame5Desktop} mobileSrc={bgFrame5Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Narrative + 4 Networking Cards */}
          <div className="lg:col-span-6">
            <div className="text-center lg:text-left">
              <span className="inline-block font-cormorant text-sm sm:text-base md:text-lg font-bold uppercase tracking-[0.26em] text-[#C18A32]">
                Connections &amp; Collaboration
              </span>
              <WordReveal
                as="h2"
                text="Business Networking"
                highlightWords={['Networking']}
                className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06] text-[#5C170E] drop-shadow-[0_2px_10px_rgba(193,138,50,0.25)]"
              />
              <OrnamentalDivider className="my-5 mx-auto lg:!mx-0" width="md" />
            </div>

            <LineReveal
              lines={[
                'Connect with entrepreneurs, traders and professionals.',
                'Discover new opportunities, build meaningful partnerships and strengthen business relationships.',
              ]}
              lineClassName="text-base sm:text-lg leading-relaxed text-[#593719] text-justify mb-1.5"
            />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {NETWORKING_CARDS.map((card, idx) => {
                const Icon = CARD_ICONS[idx % CARD_ICONS.length];
                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, x: -16, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="group rounded-2xl bg-[#FFF9ED] border border-[#C18A32]/35 hover:border-[#C18A32] p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F0E3] border border-[#C18A32]/35 text-[#382313] group-hover:bg-[#382313] group-hover:text-[#FFF9ED] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C18A32]">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#382313]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#593719]/90 leading-relaxed text-justify">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Framed Networking Visual (Matches Left Column Height on Desktop) */}
          <div className="lg:col-span-6 flex">
            <MaskReveal variant="diagonal-split" className="w-full flex">
              <div className="relative w-full h-full rounded-2xl bg-[#FFF9ED] p-2.5 shadow-gold-lg flex flex-col">
                <div className="relative aspect-[3/4] lg:aspect-auto lg:flex-1 overflow-hidden rounded-xl bg-[#E8D3B1]">
                  <ResponsivePicture
                    desktopSrc={netDesktop}
                    mobileSrc={netMobile}
                    alt="Two businessmen shaking hands in a golden-lit Islamic summit hall"
                    objectPosition="center center"
                  />
                  <img
                    src={businessFrame}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 h-full w-full object-fill mix-blend-multiply"
                  />
                </div>
                <div className="mt-3 px-4 pb-1 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#593719] shrink-0">
                  <span>Trusted Relationships</span>
                  <span className="text-[#C18A32] font-semibold">B2B Conclave</span>
                </div>
              </div>
            </MaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
