import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Mic, Store, Award } from 'lucide-react';
import { CONCLAVE_HIGHLIGHTS, HighlightStat } from '@/data/eventData';
import bgFrame3Desktop from '@/assets/bg/frame_3.webp';
import bgFrame3Mobile from '@/assets/bg/frame_3_mobile.webp';
import kpiBatch from '@/assets/bg/kpi_batch.webp';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';

const STAT_ICONS = {
  users: Users,
  mic: Mic,
  store: Store,
  award: Award,
};

const StatCard: React.FC<{ item: HighlightStat; index: number }> = ({ item, index }) => {
  const Icon = STAT_ICONS[item.iconName];
  const cardRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || item.targetNumber === undefined) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(item.targetNumber);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const target = item.targetNumber!;
          const duration = 1350;
          const start = performance.now();

          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, item.targetNumber]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mx-auto w-full max-w-[300px] lg:max-w-none pt-10 pb-5 px-3.5 sm:pt-14 sm:pb-7 sm:px-6 text-center transition-transform duration-300 hover:-translate-y-1 flex flex-col items-center justify-between"
    >
      {/* Scalloped Islamic Arch Badge Image (kpi_batch.webp) */}
      <img
        src={kpiBatch}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-fill mix-blend-multiply"
      />

      {/* Top Centered Icon Medallion */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, delay: 0.12 + index * 0.08 }}
        className="relative z-10 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#F8F0E3] border border-[#C18A32]/55 text-[#5C170E] sm:text-[#C18A32] shadow-sm group-hover:scale-105 transition-transform"
      >
        <Icon className="w-5 h-5 sm:w-7 sm:h-7" />
      </motion.div>

      {/* Centered Count & Title */}
      <div className="relative z-10 mt-3 sm:mt-4">
        <p className="font-playfair sm:font-cormorant text-3xl sm:text-5xl font-extrabold sm:font-bold text-[#5C170E] sm:text-[#C18A32] tracking-tight leading-none">
          {item.targetNumber !== undefined ? `${count}${item.suffix ?? ''}` : item.displayLabel}
        </p>
        <h3 className="mt-1.5 sm:mt-2 font-playfair sm:font-cormorant text-base sm:text-[26px] font-bold text-[#382313] leading-snug">
          {item.title}
        </h3>
      </div>

      {/* Bottom Ornamental Divider */}
      <div className="relative z-10 mt-3 sm:mt-5 w-full">
        <OrnamentalDivider width="sm" />
      </div>
    </motion.div>
  );
};

export const Frame03Highlights: React.FC = () => {
  return (
    <section
      id="frame-03"
      className="relative py-20 sm:py-28 bg-[#DFC7A0] bg-islamic-lattice overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame3Desktop} mobileSrc={bgFrame3Mobile} fitClassName="object-fill" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            className="inline-block font-playfair sm:font-cormorant text-xs sm:text-base md:text-lg font-extrabold sm:font-bold uppercase tracking-[0.24em] text-[#382313] sm:text-[#5C170E]"
          >
            Scale &amp; Opportunities
          </motion.span>
          <OrnamentalDivider className="my-2.5" width="sm" />
          <h2 className="mt-1 font-playfair sm:font-cormorant text-4xl sm:text-5xl lg:text-6xl font-extrabold sm:font-bold leading-[1.06]">
            <span className="block text-[#5C170E]">Conclave</span>
            <span className="block text-[#B8781C] sm:text-[#C18A32]">Highlights</span>
          </h2>
          <OrnamentalDivider className="my-4" width="md" />
          <p className="mx-auto max-w-md text-center text-sm sm:text-base font-bold sm:font-medium text-[#382313] leading-relaxed">
            A landmark gathering uniting industry leaders, exhibitors, and ethical enterprises in Tiruchirappalli.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {CONCLAVE_HIGHLIGHTS.map((item, idx) => (
            <StatCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-3 text-center text-xs sm:text-sm font-bold sm:font-medium uppercase tracking-[0.22em] text-[#382313] sm:text-[#593719]">
          <span className="hidden sm:inline-block h-px w-12 bg-[#C18A32]/55" />
          <span>Building Partnerships</span>
          <span className="text-[#C18A32]" aria-hidden="true">✦</span>
          <span>Empowering Entrepreneurs</span>
          <span className="hidden sm:inline-block h-px w-12 bg-[#C18A32]/55" />
        </div>
      </div>
    </section>
  );
};
