import React from 'react';
import { motion } from 'framer-motion';
import {
  ASSOCIATE_SPONSORS,
  CO_SPONSORS,
  SponsorEntry,
  TITLE_SPONSOR,
} from '@/data/sponsorsData';
import { resolveSponsorLogo } from '@/utils/assetResolver';
import sponsorFrame from '@/assets/bg/sponsor_frame.webp';
import coBatchFrame from '@/assets/bg/co_batch.webp';
import bgFrame4Desktop from '@/assets/bg/frame_4.webp';
import bgFrame4Mobile from '@/assets/bg/frame_4_mobile.webp';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

const SponsorBoxCard: React.FC<{
  sponsor: SponsorEntry;
  index: number;
  featured?: boolean;
  frameSrc?: string;
}> = ({ sponsor, index, featured = false, frameSrc = sponsorFrame }) => {
  const logoSrc = resolveSponsorLogo(sponsor.assetKey);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Ornate Gold Sponsor Frame (Omitted for Featured Title Sponsor) */}
      {featured ? (
        <div className="relative w-full flex items-center justify-center py-2">
          {logoSrc && (
            <img
              src={logoSrc}
              alt={`${sponsor.name} Logo`}
              className="w-full max-w-[340px] sm:max-w-[460px] h-auto object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-[1.03]"
            />
          )}
        </div>
      ) : (
        <div className="relative w-full overflow-hidden aspect-[16/10]">
          <img
            src={frameSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-fill mix-blend-multiply"
          />

          <div className="absolute z-10 flex items-center justify-center overflow-hidden inset-x-5 inset-y-4 sm:inset-x-7 sm:inset-y-5">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={`${sponsor.name} Logo`}
                className="h-[88%] w-[88%] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              /* Clean Emblem Seal Placeholder when original sponsor logo file is not yet placed in src/assets/sponsors/ */
              <div className="flex flex-col items-center justify-center gap-1.5">
                <div className="rounded-full border border-[#C18A32]/55 bg-[#FFF9ED] flex items-center justify-center shadow-inner w-12 h-12 sm:w-14 sm:h-14">
                  <span className="font-cormorant font-bold text-[#593719] tracking-wider text-base sm:text-lg">
                    {sponsor.monogram}
                  </span>
                </div>
                <span className="text-[9px] uppercase tracking-[0.18em] text-[#C18A32]/85 font-semibold">
                  Official Logo Slot
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Company Name Cleanly Below the Frame (Never Overlaps Gold Finial) */}
      <div className="mt-2 w-full px-2">
        <h4
          className={`font-cormorant font-bold tracking-wide text-[#382313] leading-snug ${
            featured ? 'text-xl sm:text-2xl' : 'text-sm sm:text-lg'
          }`}
        >
          {sponsor.name}
        </h4>
      </div>
    </motion.article>
  );
};

export const Frame10Sponsors: React.FC = () => {
  return (
    <section
      id="frame-10"
      className="relative pt-24 pb-24 sm:py-24 bg-[#E8D3B1] bg-islamic-lattice overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame4Desktop} mobileSrc={bgFrame4Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-7xl px-7 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block font-cormorant text-xs sm:text-base md:text-lg font-bold uppercase tracking-[0.22em] text-[#C18A32]">
            Partnership &amp; Patronage Gallery
          </span>
          <WordReveal
            as="h2"
            text="Sponsors & Partners"
            highlightWords={['Sponsors', 'Partners']}
            className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06] text-[#5C170E] drop-shadow-[0_2px_10px_rgba(193,138,50,0.25)]"
          />
          <OrnamentalDivider className="my-5" width="md" />
          <p className="text-sm sm:text-base text-[#593719] leading-relaxed">
            With sincere gratitude to the visionary enterprises supporting RIFAH Annual Conclave 2027.
          </p>
        </div>

        {/* TITLE SPONSOR */}
        <div className="mt-12">
          <div className="text-center mb-6">
            <h3 className="mt-2 inline-block rounded-md bg-gradient-to-r from-[#C18A32] via-[#F5DC86] to-[#C18A32] border border-[#C18A32] px-5 sm:px-8 py-1 font-playfair sm:font-cormorant text-xl sm:text-3xl lg:text-4xl font-extrabold sm:font-bold leading-tight text-[#5C170E] shadow-sm whitespace-nowrap">
              Title Sponsor
            </h3>
            <OrnamentalDivider className="mt-3" width="sm" />
          </div>
          <div className="max-w-lg mx-auto">
            <SponsorBoxCard sponsor={TITLE_SPONSOR} index={0} featured />
          </div>
        </div>

        {/* CO-SPONSORS (Desktop: 3 columns, Mobile: 2 columns) */}
        <div className="mt-16">
          <div className="text-center mb-6">
            <h3 className="mt-2 inline-block rounded-md bg-gradient-to-r from-[#C18A32] via-[#F5DC86] to-[#C18A32] border border-[#C18A32] px-5 sm:px-8 py-1 font-playfair sm:font-cormorant text-xl sm:text-3xl lg:text-4xl font-extrabold sm:font-bold leading-tight text-[#5C170E] shadow-sm whitespace-nowrap">
              Co-Sponsors
            </h3>
            <OrnamentalDivider className="mt-3" width="sm" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:max-w-4xl lg:mx-auto">
            {CO_SPONSORS.map((sponsor, idx) => (
              <SponsorBoxCard key={sponsor.id} sponsor={sponsor} index={idx} frameSrc={coBatchFrame} />
            ))}
          </div>
        </div>

        {/* ASSOCIATE SPONSORS (Centered last row on Desktop & Mobile) */}
        <div className="mt-16">
          <div className="text-center mb-6">
            <h3 className="mt-2 inline-block rounded-md bg-gradient-to-r from-[#C18A32] via-[#F5DC86] to-[#C18A32] border border-[#C18A32] px-5 sm:px-8 py-1 font-playfair sm:font-cormorant text-xl sm:text-3xl lg:text-4xl font-extrabold sm:font-bold leading-tight text-[#5C170E] shadow-sm whitespace-nowrap">
              Associate Sponsors
            </h3>
            <OrnamentalDivider className="mt-3" width="sm" />
          </div>
          <div className="flex flex-wrap justify-center gap-3.5 sm:gap-5">
            {ASSOCIATE_SPONSORS.map((sponsor, idx) => (
              <div
                key={sponsor.id}
                className="w-[calc(50%-0.44rem)] lg:w-[calc(25%-0.94rem)]"
              >
                <SponsorBoxCard sponsor={sponsor} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
