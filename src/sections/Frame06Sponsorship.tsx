import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Gem, ShieldCheck, Store, Flag, Tv } from 'lucide-react';
import { SPONSORSHIP_TIERS, INDIVIDUAL_BOOKINGS } from '@/data/eventData';
import kpi2Frame from '@/assets/bg/kpi_2.webp';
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
      className="relative pt-56 pb-56 sm:py-28 bg-[#E8D3B1] bg-islamic-lattice overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame4Desktop} mobileSrc={bgFrame4Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block font-cormorant text-xs sm:text-base md:text-lg font-bold uppercase tracking-[0.24em] text-[#C18A32]">
            Partner With the Summit
          </span>
          <WordReveal
            as="h2"
            text="Sponsorship & Exhibition Opportunities"
            highlightWords={['Sponsorship', 'Opportunities']}
            className="mt-2 font-cormorant text-3xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
          />
          <OrnamentalDivider className="my-5" width="md" />
          <p className="text-sm sm:text-base text-[#593719] leading-relaxed">
            Position your enterprise before 700+ business participants, industry leaders, and regional decision-makers.
          </p>
        </div>

        {/* Sponsorship Packages Framed with kpi_2.webp */}
        <div className="mt-12">
          <p className="text-center text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#593719] mb-8">
            Sponsorship Packages
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {SPONSORSHIP_TIERS.map((tier, idx) => {
              const Icon = TIER_ICONS[idx % TIER_ICONS.length];
              return (
                <motion.div
                  key={tier.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className="group relative mx-auto w-full max-w-[300px] sm:max-w-[340px] md:max-w-none pt-14 pb-14 px-6 sm:pt-16 sm:pb-20 sm:px-11 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Ornate Gold Arch Card Frame (kpi_2.webp) */}
                  <img
                    src={kpi2Frame}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-fill mix-blend-multiply"
                  />

                  <div className="relative z-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF9ED] border border-[#C18A32]/45 text-[#C18A32] shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="mt-2.5 inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C18A32]">
                      {tier.badge}
                    </span>
                    <h3 className="mt-1.5 font-cormorant text-2xl sm:text-3xl font-bold text-[#382313]">
                      {tier.tier}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#593719]/90 leading-relaxed text-justify">
                      {tier.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 pt-4 border-t border-[#C18A32]/25 space-y-2">
                    <ul className="space-y-1.5 text-left">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#593719] leading-snug">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C18A32]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="pt-2 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[#C18A32]">
                      Package Details Upon Enquiry
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Individual Bookings & Venue Advertising Framed with kpi_2.webp */}
        <div className="mt-14">
          <p className="text-center text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#593719] mb-8">
            Individual Bookings &amp; Venue Advertising
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {INDIVIDUAL_BOOKINGS.map((booking, idx) => {
              const Icon = BOOKING_ICONS[idx % BOOKING_ICONS.length];
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className="group relative mx-auto w-full max-w-[300px] sm:max-w-[340px] md:max-w-none pt-14 pb-14 px-6 sm:pt-16 sm:pb-20 sm:px-11 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Ornate Gold Arch Card Frame (kpi_2.webp) */}
                  <img
                    src={kpi2Frame}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-fill mix-blend-multiply"
                  />

                  <div className="relative z-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF9ED] border border-[#C18A32]/45 text-[#C18A32] shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="mt-2.5 inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C18A32]">
                      {booking.category}
                    </span>

                    <h3 className="mt-1.5 font-cormorant text-2xl sm:text-3xl font-bold text-[#382313]">
                      {booking.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#593719]/90 leading-relaxed text-justify">
                      {booking.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 pt-4 border-t border-[#C18A32]/25 space-y-2.5">
                    {booking.prices.map((price) => (
                      <div
                        key={price.label}
                        className="flex items-center justify-between gap-2 rounded-full bg-[#F8F0E3]/45 border border-[#C18A32]/40 px-4 py-2 shadow-sm"
                      >
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#593719]">
                          {price.label}
                        </p>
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
