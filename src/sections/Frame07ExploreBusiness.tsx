import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import imgIndustrial from '@/assets/bg/trichy-industrial-hub.webp';
import imgMsme from '@/assets/bg/trichy-msme-centre.webp';
import imgWholesale from '@/assets/bg/trichy-wholesale-market.webp';
import imgPark from '@/assets/bg/trichy-business-park.webp';
import imgCoworking from '@/assets/bg/trichy-coworking-hub.webp';
import bgFrame2Desktop from '@/assets/bg/frame_2.webp';
import bgFrame2Mobile from '@/assets/bg/frame_2_mobile.webp';
import { SectionBackground } from '@/components/common/SectionBackground';
import {
  BusinessCategory,
  TRICHY_BUSINESS_LOCATIONS,
  TrichyBusinessLocation,
} from '@/data/trichyBusinessData';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { MaskReveal } from '@/components/animations/MaskReveal';
import { WordReveal } from '@/components/animations/RevealText';

const BUSINESS_IMAGES: Record<TrichyBusinessLocation['imageKey'], string> = {
  industrial: imgIndustrial,
  msme: imgMsme,
  wholesale: imgWholesale,
  park: imgPark,
  coworking: imgCoworking,
};

const CATEGORIES: Array<'All' | BusinessCategory> = [
  'All',
  'Industrial & Manufacturing',
  'MSME & Associations',
  'Wholesale & Commercial Markets',
  'Business Parks',
  'Startups & Coworking',
];

interface Frame07ExploreBusinessProps {
  onSelectLocationForMap: (locationId: string) => void;
}

export const Frame07ExploreBusiness: React.FC<Frame07ExploreBusinessProps> = ({
  onSelectLocationForMap,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BusinessCategory>('All');

  const filteredLocations =
    selectedCategory === 'All'
      ? TRICHY_BUSINESS_LOCATIONS
      : TRICHY_BUSINESS_LOCATIONS.filter((loc) => loc.category === selectedCategory);

  const handleInspectOnMap = (id: string) => {
    onSelectLocationForMap(id);
    document.getElementById('frame-08')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="frame-07"
      className="relative py-20 sm:py-28 bg-[#F8F0E3] bg-islamic-lattice-subtle overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame2Desktop} mobileSrc={bgFrame2Mobile} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[#C18A32]">
            Entrepreneur&apos;s City Brief
          </span>
          <WordReveal
            as="h2"
            text="Explore Trichy Business Ecosystem"
            highlightWords={['Trichy', 'Business']}
            className="mt-2 font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
          />
          <OrnamentalDivider className="my-5" width="md" />
          <p className="text-sm sm:text-base text-[#593719] leading-relaxed">
            A curated commercial orientation for visiting delegates — highlighting Tiruchirappalli&apos;s industrial estates, MSME associations, wholesale trade hubs, business parks, and startup workspaces.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#382313] text-[#FFF9ED] border-[#382313] shadow-sm'
                    : 'bg-[#FFF9ED] text-[#593719] border-[#C18A32]/40 hover:border-[#C18A32]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Location Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLocations.map((loc, idx) => (
            <motion.article
              key={loc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group rounded-2xl bg-[#FFF9ED] border border-[#C18A32]/40 hover:border-[#D4AF37] p-5 shadow-card hover:shadow-gold transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Horizontal Wipe Mask inside Islamic Arch Container */}
                <MaskReveal variant="horizontal-wipe" delay={idx * 0.05}>
                  <div className="p-1.5 rounded-t-[130px] rounded-b-xl border border-[#C18A32]/45 bg-[#F8F0E3]">
                    <div className="aspect-[4/3] overflow-hidden rounded-t-[122px] rounded-b-lg">
                      <img
                        src={BUSINESS_IMAGES[loc.imageKey]}
                        alt={loc.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </MaskReveal>

                <div className="mt-4">
                  <span className="inline-block rounded-full bg-[#F8F0E3] border border-[#C18A32]/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#C18A32]">
                    {loc.category}
                  </span>
                  <h3 className="mt-2.5 font-cormorant text-2xl font-bold text-[#382313] leading-snug">
                    {loc.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#C18A32]">{loc.area}</p>
                  <p className="mt-2.5 text-sm text-[#593719]/90 leading-relaxed">
                    {loc.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#C18A32]/20 space-y-2.5">
                <p className="text-[11px] text-[#593719]/80 leading-snug">{loc.accessNote}</p>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleInspectOnMap(loc.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#382313] hover:text-[#C18A32] transition-colors cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C18A32]" />
                    <span>View on Map</span>
                  </button>
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F0E3] hover:bg-[#C18A32] text-[#382313] hover:text-[#FFF9ED] border border-[#C18A32]/40 px-3 py-1.5 text-xs font-semibold transition-colors"
                  >
                    <span>Explore Location</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
