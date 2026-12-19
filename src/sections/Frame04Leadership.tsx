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

const PortraitSilverSheen: React.FC<{ delay?: number }> = ({ delay = 0 }) => (
  <motion.div
    initial={{ x: '-140%' }}
    animate={{ x: '240%' }}
    transition={{
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      repeat: Infinity,
      repeatDelay: 3.4,
      delay,
    }}
    className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-1/2 -skew-x-12"
    style={{
      background:
        'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.62) 50%, transparent 100%)',
    }}
    aria-hidden="true"
  />
);

const ProfileArchCard: React.FC<{ person: PersonProfile; index: number }> = ({ person, index }) => {
  const portraitSrc = resolvePortrait(person.assetKey);

  return (
    <motion.article
      initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28, y: 16 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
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
          <PortraitSilverSheen delay={index * 0.4} />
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
    <article
      className={`flex items-center gap-4 sm:gap-8 ${isReversed ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Framed Portrait (Zig-Zag Slide + Silver Sheen Sweep) */}
      <motion.div
        initial={{ opacity: 0, x: isReversed ? 38 : -38 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative shrink-0 w-[40%] max-w-[180px] sm:w-[230px] sm:max-w-none aspect-[4/5] overflow-hidden"
      >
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
          <PortraitSilverSheen delay={(index % 4) * 0.45} />
        </div>
        <img
          src={gustFrame}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full object-fill mix-blend-multiply"
        />
      </motion.div>

      {/* Highlighted Name & Bold Designation (Zig-Zag Slide from Opposite Side) */}
      <motion.div
        initial={{ opacity: 0, x: isReversed ? -38 : 38 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className={`flex-1 min-w-0 ${isReversed ? 'text-right' : 'text-left'}`}
      >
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
      </motion.div>
    </article>
  );
};

export const Frame04Leadership: React.FC = () => {
  return (
    <section
      id="frame-04"
      className="relative pt-28 pb-28 sm:pt-28 sm:pb-28 bg-[#E8D3B1] bg-islamic-lattice-subtle overflow-hidden"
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
            <h3 className="mt-2 inline-block rounded-md bg-gradient-to-r from-[#C18A32] via-[#F5DC86] to-[#C18A32] border border-[#C18A32] px-5 sm:px-8 py-1 font-playfair sm:font-cormorant text-xl sm:text-3xl lg:text-4xl font-extrabold sm:font-bold leading-tight text-[#5C170E] shadow-sm whitespace-nowrap">
              RIFAH Leadership
            </h3>
           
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
            <h3 className="mt-2 inline-block rounded-md bg-gradient-to-r from-[#C18A32] via-[#F5DC86] to-[#C18A32] border border-[#C18A32] px-5 sm:px-8 py-1 font-playfair sm:font-cormorant text-xl sm:text-3xl lg:text-4xl font-extrabold sm:font-bold leading-tight text-[#5C170E] shadow-sm whitespace-nowrap">
              Trainers &amp; Speakers
            </h3>
            
          </div>
          {/* Mobile / Tablet: Zig-Zag Rows */}
          <div className="lg:hidden max-w-4xl mx-auto space-y-7 sm:space-y-10">
            {SPEAKER_PROFILES.map((person, idx) => (
              <ProfileZigZagRow key={person.id} person={person} index={idx} />
            ))}
          </div>
          {/* Desktop: 4-Column Top-View Grid */}
          <div className="hidden lg:flex lg:flex-wrap lg:justify-center gap-6 max-w-6xl mx-auto">
            {SPEAKER_PROFILES.map((person, idx) => (
              <div key={person.id} className="w-[calc(25%-1.125rem)]">
                <ProfileArchCard person={person} index={idx} />
              </div>
            ))}
          </div>
        </div>

        {/* Separate Guests of Honour Section */}
        <div className="mt-16">
          <div className="text-center mb-7">
            <h3 className="mt-2 inline-block rounded-md bg-gradient-to-r from-[#C18A32] via-[#F5DC86] to-[#C18A32] border border-[#C18A32] px-5 sm:px-8 py-1 font-playfair sm:font-cormorant text-xl sm:text-3xl lg:text-4xl font-extrabold sm:font-bold leading-tight text-[#5C170E] shadow-sm whitespace-nowrap">
              Guests of Honour
            </h3>
            <OrnamentalDivider className="mt-3" width="sm" />
          </div>
          {/* Mobile / Tablet: Zig-Zag Rows */}
          <div className="lg:hidden max-w-4xl mx-auto space-y-7 sm:space-y-10">
            {GUEST_PROFILES.map((person, idx) => (
              <ProfileZigZagRow key={person.id} person={person} index={idx} />
            ))}
          </div>
          {/* Desktop: 4-Column Top-View Grid (2nd row centered) */}
          <div className="hidden lg:flex lg:flex-wrap lg:justify-center gap-6 max-w-6xl mx-auto">
            {GUEST_PROFILES.map((person, idx) => (
              <div key={person.id} className="w-[calc(25%-1.125rem)]">
                <ProfileArchCard person={person} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
