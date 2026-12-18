import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Gem, ShieldCheck, Store, Flag, Tv } from 'lucide-react';
import { SPONSORSHIP_TIERS, INDIVIDUAL_BOOKINGS } from '@/data/eventData';
import kpi2Frame from '@/assets/bg/kpi_2.webp';
import bgFrame5Desktop from '@/assets/bg/frame_5.webp';
import bgFrame5Mobile from '@/assets/bg/frame_5_mobile.webp';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';

const TIER_ICONS = [Crown, Gem, ShieldCheck];
const BOOKING_ICONS = [Store, Flag, Tv];

const AnimatedRupeePrice: React.FC<{ amount: number }> = ({ amount }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(amount);
      setDone(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !done) {
          setDone(true);
          const start = performance.now();
          const duration = 950;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * amount));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [amount, done]);

  return (
    <span ref={ref} className="font-playfair sm:font-cormorant text-xs sm:text-base font-extrabold text-[#FFF9ED]">
      ₹{val.toLocaleString('en-IN')}
    </span>
  );
};

export const Frame06Sponsorship: React.FC = () => {
  const unifiedCards = [
    ...SPONSORSHIP_TIERS.map((tier, idx) => ({
      kind: 'tier' as const,
      id: tier.id,
      badge: tier.badge,
      title: tier.tier,
      highlights: tier.highlights,
      icon: TIER_ICONS[idx % TIER_ICONS.length],
    })),
    ...INDIVIDUAL_BOOKINGS.map((booking, idx) => ({
      kind: 'booking' as const,
      id: booking.id,
      badge: booking.category,
      title: booking.title,
      description: booking.description,
      prices: booking.prices,
      icon: BOOKING_ICONS[idx % BOOKING_ICONS.length],
    })),
  ];

  return (
    <section
      id="frame-06"
      className="relative pt-24 pb-24 sm:py-24 bg-[#E8D3B1] bg-islamic-lattice overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame5Desktop} mobileSrc={bgFrame5Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block font-playfair sm:font-cormorant text-xs sm:text-base md:text-lg font-extrabold sm:font-bold uppercase tracking-[0.24em] text-[#382313] sm:text-[#5C170E]">
            Partner With the Summit
          </span>
          <OrnamentalDivider className="my-2.5" width="sm" />
          <h2 className="mt-1 font-playfair sm:font-cormorant text-3xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.08] text-[#5C170E]">
            <span className="block">Sponsorship &amp; Exhibition</span>
            <span className="mt-2 inline-block rounded-md bg-gradient-to-r from-[#C18A32] via-[#F5DC86] to-[#C18A32] border border-[#C18A32] px-5 sm:px-8 py-1 text-[#5C170E] shadow-sm">
              Opportunities
            </span>
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-xs sm:text-base font-medium text-[#382313] leading-relaxed">
            Position your enterprise before 700+ business participants, industry leaders, and regional decision-makers.
          </p>
        </div>

        {/* Staggered 2-Column Tree Alignment with Central Connector */}
        <div className="relative mt-10 sm:mt-14">
          {/* Central Vertical Maroon & Gold Connector Line */}
          <div
            className="pointer-events-none absolute left-1/2 top-16 bottom-16 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#5C170E]/40 via-[#C18A32] to-[#5C170E]/40"
            aria-hidden="true"
          />

          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-12 sm:gap-y-8 items-start">
            {unifiedCards.map((card, idx) => {
              const Icon = card.icon;
              const isRightCol = idx % 2 === 1;

              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, x: isRightCol ? 24 : -24, y: 14 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.6, delay: (idx % 2) * 0.1 }}
                  className={`group relative w-full pt-9 pb-9 px-3.5 sm:pt-14 sm:pb-14 sm:px-9 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                    isRightCol ? 'mt-8 sm:mt-14' : ''
                  }`}
                >
                  {/* Connector Node Dot Toward Center Stem */}
                  <span
                    className={`pointer-events-none absolute top-1/2 -translate-y-1/2 z-20 h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-[#F5DC86] border-2 border-[#5C170E] shadow-sm ${
                      isRightCol ? '-left-[14px] sm:-left-[32px]' : '-right-[14px] sm:-right-[32px]'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Ornate Gold Arch Card Frame (kpi_2.webp) */}
                  <img
                    src={kpi2Frame}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-fill mix-blend-multiply"
                  />

                  <div className="relative z-10 text-center">
                    {/* Bold Maroon Icon */}
                    <div className="mx-auto flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#FFF9ED] border-2 border-[#C18A32] text-[#5C170E] shadow-sm">
                      <Icon className="w-4 h-4 sm:w-6 sm:h-6" strokeWidth={2.5} />
                    </div>

                    {/* Maroon Category/Partner Pill */}
                    <span className="mt-2 inline-block rounded-full bg-[#5C170E] px-2.5 sm:px-4 py-0.5 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFF9ED] shadow-sm">
                      {card.badge}
                    </span>

                    <h3 className="mt-1.5 font-playfair sm:font-cormorant text-base sm:text-2xl lg:text-3xl font-extrabold sm:font-bold text-[#5C170E] leading-tight">
                      {card.title}
                    </h3>

                    <OrnamentalDivider className="my-1.5 sm:my-2.5" width="sm" />

                    {card.kind === 'tier' ? (
                      <ul className="mt-1.5 space-y-1 text-left">
                        {card.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-1.5 text-[10px] sm:text-xs font-medium text-[#382313] leading-snug"
                          >
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C18A32]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-[10px] sm:text-xs font-medium text-[#382313]/95 leading-snug sm:leading-relaxed text-center">
                        {card.description}
                      </p>
                    )}
                  </div>

                  <div className="relative z-10 mt-3 sm:mt-4">
                    {card.kind === 'tier' ? (
                      <div className="mx-auto w-fit rounded-full bg-gradient-to-r from-[#E8CA64] via-[#F5DC86] to-[#E8CA64] border border-[#C18A32] px-3 sm:px-5 py-1 text-center shadow-sm">
                        <span className="block text-[8px] sm:text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#382313] leading-tight">
                          Package Details Upon Enquiry
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {card.prices.map((price) => (
                          <div
                            key={price.label}
                            className="flex items-center justify-between gap-1.5 rounded-full bg-[#F8F0E3]/70 border border-[#C18A32]/55 pl-2.5 pr-1 py-0.5 sm:pl-3.5 sm:pr-1.5 sm:py-1 shadow-sm"
                          >
                            <span className="text-[8px] sm:text-[11px] font-bold uppercase tracking-wider text-[#382313] truncate">
                              {price.label}
                            </span>
                            <span className="shrink-0 rounded-full bg-[#5C170E] px-2 sm:px-3 py-0.5">
                              <AnimatedRupeePrice amount={price.amount} />
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
