import React from 'react';
import { motion } from 'framer-motion';
import {
  GUEST_PROFILES,
  LEADERSHIP_PROFILES,
  PersonProfile,
  SPEAKER_PROFILES,
} from '@/data/leadershipData';
import { resolvePortrait } from '@/utils/assetResolver';
import bgFrame4Desktop from '@/assets/bg/frame_4.webp';
import bgFrame4Mobile from '@/assets/bg/frame_4_mobile.webp';
import gustFrame from '@/assets/bg/gust_frame.png';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

const ProfileArchCard: React.FC<{ person: PersonProfile; index: number }> = ({ person, index }) => {
  const portraitSrc = resolvePortrait(person.assetKey);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group mx-auto w-full max-w-[235px] sm:max-w-none rounded-2xl bg-[#FFF9ED] border border-[#C18A32]/35 hover:border-[#D4AF37] p-3.5 sm:p-5 shadow-card hover:shadow-gold transition-all duration-300 flex flex-col items-center text-center"
    >
      {/* Ornate Islamic Filigree Portrait Frame (gust_frame.png) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.55, delay: 0.06 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-32 h-40 sm:w-40 sm:h-52 overflow-hidden rounded-lg bg-[#FFF9ED] shadow-sm"
      >
        <div className="absolute inset-x-3 inset-y-3.5 overflow-hidden bg-gradient-to-b from-[#E8D3B1] to-[#F8F0E3] flex flex-col items-center justify-center">
          {portraitSrc ? (
            <img
              src={portraitSrc}
              alt={person.name}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            /* Dignified Architectural Seal when original portrait file is pending */
            <div className="flex flex-col items-center justify-center px-3 text-center">
              <div className="w-16 h-16 rounded-full border border-[#C18A32]/50 bg-[#FFF9ED]/80 flex items-center justify-center shadow-inner">
                <span className="font-cormorant text-xl font-bold tracking-wider text-[#593719]">
                  {person.initials}
                </span>
              </div>
              <span className="mt-2.5 text-[9px] uppercase tracking-[0.2em] font-semibold text-[#C18A32]/85">
                Dignitary Crest
              </span>
            </div>
          )}
        </div>
        <img
          src={gustFrame}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full object-fill mix-blend-multiply"
        />
      </motion.div>

      {/* Name & Designation Revealed from Below */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.16 + index * 0.06 }}
        className="mt-3 sm:mt-4"
      >
        <h4 className="font-cormorant text-lg sm:text-2xl font-bold text-[#382313] leading-snug">
          {person.name}
        </h4>
        <p className="mt-1.5 text-xs sm:text-sm text-[#593719]/90 leading-relaxed">
          {person.role}
        </p>
      </motion.div>
    </motion.article>
  );
};

export const Frame04Leadership: React.FC = () => {
  return (
    <section
      id="frame-04"
      className="relative pt-36 pb-20 sm:py-28 bg-[#E8D3B1] bg-islamic-lattice-subtle overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame4Desktop} mobileSrc={bgFrame4Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">

          <WordReveal
            as="h2"
            text="Leadership, Speakers & Guests of Honour"
            highlightWords={['Leadership,', 'Honour']}
            className="mt-2 font-cormorant text-3xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
          />
          <OrnamentalDivider className="my-5" width="md" />
        </div>

        {/* Separate Leadership Section */}
        <div className="mt-12">
          <div className="flex items-center justify-center gap-3 mb-7">
            <span className="h-px w-10 bg-[#C18A32]/60" />
            <h3 className="text-center font-cormorant text-2xl sm:text-3xl font-bold uppercase tracking-widest text-[#593719]">
              RIFAH Leadership
            </h3>
            <span className="h-px w-10 bg-[#C18A32]/60" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {LEADERSHIP_PROFILES.map((person, idx) => (
              <ProfileArchCard key={person.id} person={person} index={idx} />
            ))}
          </div>
        </div>

        {/* Separate Trainers and Speakers Section */}
        <div className="mt-16">
          <div className="flex items-center justify-center gap-3 mb-7">
            <span className="h-px w-10 bg-[#C18A32]/60" />
            <h3 className="text-center font-cormorant text-2xl sm:text-3xl font-bold uppercase tracking-widest text-[#593719]">
              Trainers &amp; Speakers
            </h3>
            <span className="h-px w-10 bg-[#C18A32]/60" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SPEAKER_PROFILES.map((person, idx) => (
              <ProfileArchCard key={person.id} person={person} index={idx} />
            ))}
          </div>
        </div>

        {/* Separate Guests of Honour Section */}
        <div className="mt-16">
          <div className="flex items-center justify-center gap-3 mb-7">
            <span className="h-px w-10 bg-[#C18A32]/60" />
            <h3 className="text-center font-cormorant text-2xl sm:text-3xl font-bold uppercase tracking-widest text-[#593719]">
              Guests of Honour
            </h3>
            <span className="h-px w-10 bg-[#C18A32]/60" />
          </div>
          <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
            {GUEST_PROFILES.map((person, idx) => (
              <div
                key={person.id}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] flex"
              >
                <div className="w-full">
                  <ProfileArchCard person={person} index={idx} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
