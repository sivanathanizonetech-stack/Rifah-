import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Gem, ShieldCheck, Store, Flag, Tv } from 'lucide-react';
import { INDIVIDUAL_BOOKINGS, SPONSORSHIP_TIERS } from '@/data/eventData';
import bgFrame4Desktop from '@/assets/bg/frame_4.webp';
import bgFrame4Mobile from '@/assets/bg/frame_4_mobile.webp';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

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
    <span ref={ref} className="font-cormorant text-3xl sm:text-4xl font-bold text-[#C18A32]">
      ₹{val.toLocaleString('en-IN')}
    </span>
  );
};

export const Frame06Sponsorship: React.FC = () => {
  return (
    <section
      id="frame-06"
      className="relative py-20 sm:py-28 bg-[#E8D3B1] bg-islamic-lattice overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame4Desktop} mobileSrc={bgFrame4Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block font-cormorant text-sm sm:text-base md:text-lg font-bold uppercase tracking-[0.26em] text-[#C18A32]">
            Partner With the Summit
          </span>
          <WordReveal
            as="h2"
            text="Sponsorship & Exhibition Opportunities"
            highlightWords={['Sponsorship', 'Opportunities']}
            className="mt-2 font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
          />
          <OrnamentalDivider className="my-5" width="md" />
          <p className="text-sm sm:text-base text-[#593719] leading-relaxed">
            Position your enterprise before 700+ business participants, industry leaders, and regional decision-makers.
          </p>
        </div>

        {/* Sponsorship Packages (no invented pricing) */}
        <div className="mt-12">
          <p className="text-center text-xs font-bold uppercase tracking-[0.24em] text-[#593719] mb-6">
            Sponsorship Packages
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPONSORSHIP_TIERS.map((pkg, idx) => {
              const Icon = TIER_ICONS[idx % TIER_ICONS.length];
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative rounded-2xl bg-[#FFF9ED] border border-[#C18A32]/55 p-6 sm:p-7 shadow-gold flex flex-col justify-between overflow-hidden"
                >
                  {/* Animated gold top line drawing across card */}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.85, delay: 0.15 + idx * 0.1 }}
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C18A32] via-[#D4AF37] to-[#C18A32] origin-left"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F0E3] border border-[#C18A32]/40 text-[#C18A32]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="rounded-full bg-[#F8F0E3] border border-[#C18A32]/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#593719]">
                        {pkg.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 font-cormorant text-2xl sm:text-3xl font-bold text-[#382313]">
                      {pkg.tier}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#593719]/90 leading-relaxed">
                      {pkg.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#C18A32]/20 pt-4 text-xs sm:text-sm text-[#593719]">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C18A32] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 pt-3 border-t border-[#C18A32]/20 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C18A32]">
                    Package Details Upon Enquiry
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Individual Bookings with Verified Brochure Pricing */}
        <div className="mt-14">
          <p className="text-center text-xs font-bold uppercase tracking-[0.24em] text-[#593719] mb-6">
            Individual Bookings &amp; Venue Advertising
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDIVIDUAL_BOOKINGS.map((booking, idx) => {
              const Icon = BOOKING_ICONS[idx % BOOKING_ICONS.length];
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className="relative rounded-2xl bg-[#F8F0E3] border border-[#C18A32]/55 p-6 sm:p-7 shadow-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF9ED] border border-[#C18A32]/40 text-[#C18A32]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C18A32]">
                        {booking.category}
                      </span>
                    </div>

                    <h3 className="mt-5 font-cormorant text-2xl sm:text-3xl font-bold text-[#382313]">
                      {booking.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#593719]/90 leading-relaxed">
                      {booking.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C18A32]/25 space-y-3">
                    {booking.prices.map((price) => (
                      <div
                        key={price.label}
                        className="flex items-baseline justify-between gap-2 rounded-xl bg-[#FFF9ED] border border-[#C18A32]/30 px-4 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#593719]">
                            {price.label}
                          </p>
                          <p className="text-[11px] text-[#593719]/75">{price.unit}</p>
                        </div>
                        <AnimatedRupeePrice amount={price.amount} />
                      </div>
                    ))}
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
