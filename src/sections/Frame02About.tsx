import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, BookOpenCheck, Rocket, Sprout } from 'lucide-react';
import aboutDesktop from '@/assets/bg/about-chamber-desktop.webp';
import aboutMobile from '@/assets/bg/about-chamber-mobile.webp';
import bgFrame2Desktop from '@/assets/bg/frame_2.webp';
import bgFrame2Mobile from '@/assets/bg/frame_2_mobile.webp';
import { ABOUT_FOCUS_ITEMS, EVENT_DETAILS } from '@/data/eventData';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { MaskReveal } from '@/components/animations/MaskReveal';
import { WordReveal, LineReveal } from '@/components/animations/RevealText';

const FOCUS_ICONS = [Handshake, BookOpenCheck, Rocket, Sprout];

export const Frame02About: React.FC = () => {
  return (
    <section
      id="frame-02"
      className="relative py-20 sm:py-28 bg-[#F8F0E3] bg-islamic-lattice-subtle overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame2Desktop} mobileSrc={bgFrame2Mobile} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Arch-Masked Corporate Image (Vertical Curtain + Islamic Arch Shape) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <MaskReveal variant="vertical-curtain">
              <div className="relative mx-auto max-w-[420px] lg:max-w-none">
                <div className="p-2.5 sm:p-3.5 rounded-t-[240px] rounded-b-2xl border border-[#C18A32]/55 bg-[#FFF9ED] shadow-gold-lg">
                  <div className="aspect-[3/4] lg:aspect-[4/5] overflow-hidden rounded-t-[228px] rounded-b-xl bg-[#E8D3B1]">
                    <ResponsivePicture
                      desktopSrc={aboutDesktop}
                      mobileSrc={aboutMobile}
                      alt="RIFAH Chamber of Commerce and Industry executive collaboration"
                      objectPosition="center center"
                    />
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C18A32]">
                    {EVENT_DETAILS.organiser}
                  </span>
                </div>
              </div>
            </MaskReveal>
          </div>

          {/* Editorial Narrative & 4 Core Focus Cards */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[#C18A32]"
            >
              The Organising Body
            </motion.span>

            <WordReveal
              as="h2"
              text="About RIFAH Chamber of Commerce and Industry."
              highlightWords={['RIFAH', 'Industry.']}
              className="mt-3 font-cormorant text-3xl sm:text-5xl font-bold text-[#382313] leading-[1.12]"
            />

            <OrnamentalDivider className="my-6 !mx-0" width="md" />

            <LineReveal
              lines={[
                'RIFAH is a business network bringing together entrepreneurs, professionals and change-makers to encourage ethical business practices, networking, collaboration and inclusive growth.',
              ]}
              lineClassName="text-base sm:text-lg leading-relaxed text-[#593719]"
            />

            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#593719] mb-4">
                Core Focus
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_FOCUS_ITEMS.map((item, idx) => {
                  const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="group rounded-2xl bg-[#FFF9ED] border border-[#C18A32]/35 hover:border-[#C18A32] p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F0E3] border border-[#C18A32]/35 text-[#C18A32] group-hover:bg-[#C18A32] group-hover:text-[#FFF9ED] transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#382313]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#593719]/90">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
