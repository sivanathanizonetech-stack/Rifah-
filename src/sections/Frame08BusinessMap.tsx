import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, ExternalLink, MapPin, Navigation } from 'lucide-react';
import imgIndustrial from '@/assets/bg/trichy-industrial-hub.webp';
import imgMsme from '@/assets/bg/trichy-msme-centre.webp';
import imgWholesale from '@/assets/bg/trichy-wholesale-market.webp';
import imgPark from '@/assets/bg/trichy-business-park.webp';
import imgCoworking from '@/assets/bg/trichy-coworking-hub.webp';
import bgFrame3Desktop from '@/assets/bg/frame_3.webp';
import bgFrame3Mobile from '@/assets/bg/frame_3_mobile.webp';
import { SectionBackground } from '@/components/common/SectionBackground';
import { EVENT_DETAILS } from '@/data/eventData';
import {
  MAP_CATEGORIES,
  MapCategory,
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

// Map projection bounds across Tiruchirappalli business corridor
// Lng: 78.665 -> 78.855, Lat: 10.720 -> 10.840
function projectCoord(lat: number, lng: number): { x: number; y: number } {
  const minLng = 78.665;
  const maxLng = 78.855;
  const minLat = 10.72;
  const maxLat = 10.84;
  const x = 60 + ((lng - minLng) / (maxLng - minLng)) * 680;
  const y = 460 - ((lat - minLat) / (maxLat - minLat)) * 400;
  return { x, y };
}

interface Frame08BusinessMapProps {
  externalSelectedId: string | null;
}

export const Frame08BusinessMap: React.FC<Frame08BusinessMapProps> = ({ externalSelectedId }) => {
  const [activeCategory, setActiveCategory] = useState<MapCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(TRICHY_BUSINESS_LOCATIONS[0].id);

  useEffect(() => {
    if (externalSelectedId) {
      setActiveCategory('All');
      setSelectedId(externalSelectedId);
    }
  }, [externalSelectedId]);

  const visibleMarkers =
    activeCategory === 'All'
      ? TRICHY_BUSINESS_LOCATIONS
      : TRICHY_BUSINESS_LOCATIONS.filter((m) => m.mapCategory === activeCategory);

  const selectedLocation =
    TRICHY_BUSINESS_LOCATIONS.find((l) => l.id === selectedId) ?? visibleMarkers[0] ?? TRICHY_BUSINESS_LOCATIONS[0];

  const venuePt = projectCoord(
    EVENT_DETAILS.venueCoordinates.lat,
    EVENT_DETAILS.venueCoordinates.lng
  );

  return (
    <section
      id="frame-08"
      className="relative py-20 sm:py-28 bg-[#DFC7A0] bg-islamic-lattice overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame3Desktop} mobileSrc={bgFrame3Mobile} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[#593719]">
            Geographical Orientation
          </span>
          <WordReveal
            as="h2"
            text="Trichy Business Discovery Map"
            highlightWords={['Discovery', 'Map']}
            className="mt-2 font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
          />
          <OrnamentalDivider className="my-5" width="md" />
          <p className="text-sm sm:text-base text-[#593719] leading-relaxed">
            Explore verified industrial clusters, MSME associations, wholesale hubs, and business parks relative to Grand Empire Convention Hall, Kattur.
          </p>
        </div>

        {/* Category Filter Panel */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {MAP_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  const firstMatch =
                    cat === 'All'
                      ? TRICHY_BUSINESS_LOCATIONS[0]
                      : TRICHY_BUSINESS_LOCATIONS.find((m) => m.mapCategory === cat);
                  if (firstMatch) setSelectedId(firstMatch.id);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#382313] text-[#FFF9ED] border-[#382313] shadow-sm'
                    : 'bg-[#FFF9ED]/90 text-[#593719] border-[#C18A32]/45 hover:border-[#C18A32]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Interactive Sandal Map + Detail Card Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Sandal Cartographic Map */}
          <MaskReveal variant="polygon-diamond" className="lg:col-span-8 flex flex-col">
          <div className="h-full rounded-3xl bg-[#F8F0E3] border border-[#C18A32]/55 shadow-gold-lg p-3 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between px-2 pb-3 border-b border-[#C18A32]/25">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#593719]">
                <Compass className="w-4 h-4 text-[#C18A32]" />
                <span>Tiruchirappalli Business Corridor</span>
              </div>
              <span className="text-[11px] font-medium text-[#C18A32]">
                Click any gold marker
              </span>
            </div>

            <div className="relative mt-3 w-full overflow-hidden rounded-2xl bg-[#E8D3B1]/65 border border-[#C18A32]/30">
              <svg
                viewBox="0 0 800 500"
                className="w-full h-auto min-h-[300px] sm:min-h-[380px]"
                role="img"
                aria-label="Interactive map of Tiruchirappalli business locations and event venue"
              >
                <defs>
                  <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#C18A32"
                      strokeOpacity="0.14"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="500" fill="#F2E4CC" />
                <rect width="800" height="500" fill="url(#mapGrid)" />

                {/* Kaveri River Stylized Ribbon across northern Tiruchirappalli */}
                <path
                  d="M0 105 C160 88 280 135 450 112 C600 92 710 118 800 104"
                  fill="none"
                  stroke="#C18A32"
                  strokeOpacity="0.28"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <text x="110" y="96" fill="#724924" fillOpacity="0.7" fontSize="11" fontWeight="600" letterSpacing="2">
                  KAVERI RIVER
                </text>

                {/* Key Arterial Highways */}
                {/* Trichy - Thanjavur Hwy (NH-83) */}
                <path
                  d="M150 185 Q380 215 740 245"
                  fill="none"
                  stroke="#9D6C21"
                  strokeOpacity="0.38"
                  strokeWidth="3"
                  strokeDasharray="6 5"
                />
                <text x="530" y="218" fill="#593719" fillOpacity="0.75" fontSize="10" fontWeight="600">
                  Thanjavur Rd (NH-83)
                </text>

                {/* Trichy - Pudukkottai Hwy */}
                <path
                  d="M205 170 Q315 305 460 465"
                  fill="none"
                  stroke="#9D6C21"
                  strokeOpacity="0.32"
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                />
                <text x="275" y="395" fill="#593719" fillOpacity="0.72" fontSize="10" fontWeight="600">
                  Pudukkottai Hwy
                </text>

                {/* Conclave Venue Marker (Grand Empire Convention Hall, Kattur) */}
                <g transform={`translate(${venuePt.x}, ${venuePt.y})`}>
                  <circle r="19" fill="#382313" fillOpacity="0.16" />
                  <circle r="11" fill="#382313" stroke="#D4AF37" strokeWidth="2.5" />
                  <circle r="3.5" fill="#FFF9ED" />
                  <rect
                    x="-76"
                    y="-36"
                    width="152"
                    height="20"
                    rx="10"
                    fill="#382313"
                    stroke="#D4AF37"
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="-22"
                    textAnchor="middle"
                    fill="#FFF9ED"
                    fontSize="9.5"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    VENUE · KATTUR
                  </text>
                </g>

                {/* Interactive Business Markers */}
                {visibleMarkers.map((marker) => {
                  const pt = projectCoord(marker.lat, marker.lng);
                  const isSelected = selectedLocation.id === marker.id;

                  return (
                    <g
                      key={marker.id}
                      transform={`translate(${pt.x}, ${pt.y})`}
                      onClick={() => setSelectedId(marker.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${marker.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(marker.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle
                          r="22"
                          fill="#D4AF37"
                          fillOpacity="0.35"
                          stroke="#C18A32"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        r={isSelected ? 12 : 9}
                        fill={isSelected ? '#C18A32' : '#FFF9ED'}
                        stroke="#382313"
                        strokeWidth="2.2"
                      />
                      <circle
                        r={isSelected ? 4 : 3}
                        fill={isSelected ? '#FFF9ED' : '#C18A32'}
                      />
                      <g transform="translate(0, 22)">
                        <rect
                          x="-66"
                          y="-10"
                          width="132"
                          height="18"
                          rx="9"
                          fill={isSelected ? '#382313' : '#FFF9ED'}
                          fillOpacity="0.94"
                          stroke="#C18A32"
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="2.5"
                          textAnchor="middle"
                          fill={isSelected ? '#FFF9ED' : '#382313'}
                          fontSize="8.8"
                          fontWeight="700"
                        >
                          {marker.name.length > 22
                            ? `${marker.name.slice(0, 21)}…`
                            : marker.name}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-[#593719]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#382313] border border-[#D4AF37]" />
                  <span>Conclave Venue (Kattur)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#C18A32] border border-[#382313]" />
                  <span>Business Hub</span>
                </span>
              </div>
              <span className="text-[11px] opacity-80">
                Coordinates verified for Tiruchirappalli District
              </span>
            </div>
          </div>
          </MaskReveal>

          {/* Selected Location Detail Card */}
          <div className="lg:col-span-4 flex flex-col">
            <motion.div
              key={selectedLocation.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="h-full rounded-3xl bg-[#FFF9ED] border border-[#C18A32]/55 p-5 sm:p-6 shadow-gold-lg flex flex-col justify-between"
            >
              <div>
                <MaskReveal variant="circular">
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#C18A32]/35 bg-[#E8D3B1]">
                    <img
                      src={BUSINESS_IMAGES[selectedLocation.imageKey]}
                      alt={selectedLocation.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </MaskReveal>

                <div className="mt-4">
                  <span className="inline-block rounded-full bg-[#F8F0E3] border border-[#C18A32]/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C18A32]">
                    {selectedLocation.mapCategory}
                  </span>
                  <h3 className="mt-2.5 font-cormorant text-2xl sm:text-3xl font-bold text-[#382313] leading-tight">
                    {selectedLocation.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#C18A32]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{selectedLocation.area}</span>
                  </p>
                  <p className="mt-3 text-sm text-[#593719] leading-relaxed">
                    {selectedLocation.description}
                  </p>
                  <p className="mt-3 rounded-xl bg-[#F8F0E3] border border-[#C18A32]/25 px-3.5 py-2.5 text-xs text-[#593719]/90 leading-relaxed">
                    {selectedLocation.accessNote}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#C18A32]/25 space-y-3">
                <p className="text-[11px] font-mono text-[#593719]/80">
                  Coordinates: {selectedLocation.lat.toFixed(4)}° N, {selectedLocation.lng.toFixed(4)}° E
                </p>
                <a
                  href={selectedLocation.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#382313] hover:bg-[#593719] text-[#FFF9ED] border border-[#D4AF37]/50 px-5 py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors shadow-sm"
                >
                  <Navigation className="w-4 h-4 text-[#D4AF37]" />
                  <span>Navigate via Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
