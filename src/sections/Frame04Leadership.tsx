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
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group mx-auto w-full max-w-[260px] sm:max-w-none p-2 sm:p-3 flex flex-col items-center text-center"
    >
      {/* Ornate Islamic Filigree Portrait Frame (gust_frame.png) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.55, delay: 0.06 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-44 h-56 sm:w-52 sm:h-64 overflow-hidden"
      >
        <div className="absolute inset-x-3.5 inset-y-4 overflow-hidden bg-gradient-to-b from-[#E8D3B1] to-[#F8F0E3] flex flex-col items-center justify-center">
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

      {/* Name & Bold Designation Below Frame (No Background Box) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.16 + index * 0.06 }}
        className="mt-2.5 w-full px-1"
      >
        <h4 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#5C170E] leading-snug">
          {person.name}
        </h4>
        <p className="mt-1 text-sm sm:text-base font-semibold text-[#382313] leading-snug">
          {person.role}
        </p>
        <OrnamentalDivider className="mt-2" width="sm" />
      </motion.div>
    </motion.article>
  );
};

const ProfileZigZagRow: React.FC<{ person: PersonProfile; index: number }> = ({
  person,
  index,
}) => {
  const portraitSrc = resolvePortrait(person.assetKey);
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: 0.05 }}
      className={`flex items-center gap-4 sm:gap-8 ${isReversed ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Framed Portrait */}
      <div className="relative shrink-0 w-[40%] max-w-[180px] sm:w-[230px] sm:max-w-none aspect-[4/5] overflow-hidden">
        <div className="absolute inset-x-3.5 inset-y-4 overflow-hidden bg-gradient-to-b from-[#E8D3B1] to-[#F8F0E3] flex items-center justify-center">
          {portraitSrc ? (
            <img
              src={portraitSrc}
              alt={`${person.name} — ${person.role}`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <span className="font-cormorant text-2xl font-bold text-[#C18A32]">
              {person.initials}
            </span>
          )}
        </div>
        <img
          src={gustFrame}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full object-fill mix-blend-multiply"
        />
      </div>

      {/* Highlighted Name & Bold Designation */}
      <div className={`flex-1 min-w-0 ${isReversed ? 'text-right' : 'text-left'}`}>
        <h4 className="font-cormorant text-xl sm:text-3xl lg:text-4xl font-bold text-[#5C170E] leading-tight drop-shadow-[0_2px_8px_rgba(193,138,50,0.22)]">
          {person.name}
        </h4>
        <div
          className={`mt-2 h-0.5 w-14 bg-gradient-to-r from-[#C18A32] to-[#D4AF37] ${
            isReversed ? 'ml-auto' : ''
          }`}
          aria-hidden="true"
        />
        <p className="mt-2.5 text-sm sm:text-base lg:text-lg font-semibold text-[#382313] leading-relaxed">
          {person.role}
        </p>
      </div>
    </motion.article>
  );
};

export const Frame04Leadership: React.FC = () => {
  return (
    <section
      id="frame-04"
      className="relative pt-48 pb-48 sm:pt-28 sm:pb-36 bg-[#E8D3B1] bg-islamic-lattice-subtle overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame4Desktop} mobileSrc={bgFrame4Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-7xl px-9 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">

          <WordReveal
            as="h2"
            text="Leadership, Speakers & Guests of Honour"
            highlightWords={['Leadership,', 'Honour']}
            className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06] text-[#5C170E] drop-shadow-[0_2px_10px_rgba(193,138,50,0.25)]"
          />
          <OrnamentalDivider className="my-5" width="md" />
        </div>

        {/* Separate Leadership Section */}
        <div className="mt-12">
          <div className="text-center mb-7">
            <h3 className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06]">
              <span className="block sm:inline text-[#5C170E]">RIFAH </span>
              <span className="block sm:inline text-[#B8781C] sm:text-[#C18A32]">Leadership</span>
            </h3>
            <OrnamentalDivider className="mt-3" width="sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {LEADERSHIP_PROFILES.map((person, idx) => (
              <ProfileArchCard key={person.id} person={person} index={idx} />
            ))}
          </div>
        </div>

        {/* Separate Trainers and Speakers Section */}
        <div className="mt-16">
          <div className="text-center mb-7">
            <h3 className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06]">
              <span className="block sm:inline text-[#5C170E]">Trainers &amp; </span>
              <span className="block sm:inline text-[#B8781C] sm:text-[#C18A32]">Speakers</span>
            </h3>
            <OrnamentalDivider className="mt-3" width="sm" />
          </div>
          <div className="max-w-4xl mx-auto space-y-7 sm:space-y-10">
            {SPEAKER_PROFILES.map((person, idx) => (
              <ProfileZigZagRow key={person.id} person={person} index={idx} />
            ))}
          </div>
        </div>

        {/* Separate Guests of Honour Section */}
        <div className="mt-16">
          <div className="text-center mb-7">
            <h3 className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06]">
              <span className="block sm:inline text-[#5C170E]">Guests of </span>
              <span className="block sm:inline text-[#B8781C] sm:text-[#C18A32]">Honour</span>
            </h3>
            <OrnamentalDivider className="mt-3" width="sm" />
          </div>
          <div className="max-w-4xl mx-auto space-y-7 sm:space-y-10">
            {GUEST_PROFILES.map((person, idx) => (
              <ProfileZigZagRow key={person.id} person={person} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
