import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Mic, Store, Award } from 'lucide-react';
import { CONCLAVE_HIGHLIGHTS, HighlightStat } from '@/data/eventData';
import bgFrame3Desktop from '@/assets/bg/frame_3.webp';
import bgFrame3Mobile from '@/assets/bg/frame_3_mobile.webp';
import { SectionBackground } from '@/components/common/SectionBackground';
import { OrnamentalDivider } from '@/components/common/OrnamentalDivider';
import { WordReveal } from '@/components/animations/RevealText';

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
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl bg-[#FFF9ED] p-6 sm:p-7 shadow-gold transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between"
    >
      {/* Animated Gold Border Drawing Effect */}
      <svg
        viewBox="0 0 300 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <motion.rect
          x="1.5"
          y="1.5"
          width="297"
          height="317"
          rx="16"
          fill="none"
          stroke="#C18A32"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1 }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.05, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div>
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F0E3] border border-[#C18A32]/40 text-[#C18A32] group-hover:scale-105 transition-transform"
          >
            <Icon className="w-6 h-6" />
          </motion.div>
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C18A32]/75">
            0{index + 1}
          </span>
        </div>

        <div className="mt-6">
          <p className="font-cormorant text-4xl sm:text-5xl font-bold text-[#C18A32] tracking-tight leading-none">
            {item.targetNumber !== undefined ? `${count}${item.suffix ?? ''}` : item.displayLabel}
          </p>
          <h3 className="mt-2 font-cormorant text-2xl sm:text-[26px] font-bold text-[#382313]">
            {item.title}
          </h3>
          <p className="mt-2 text-sm text-[#593719]/90 leading-relaxed">{item.subtitle}</p>
        </div>
      </div>

      {item.footnote && (
        <p className="mt-4 pt-3 border-t border-[#C18A32]/20 text-[11px] italic text-[#593719]/75">
          {item.footnote}
        </p>
      )}
    </motion.div>
  );
};

export const Frame03Highlights: React.FC = () => {
  return (
    <section
      id="frame-03"
      className="relative py-20 sm:py-28 bg-[#DFC7A0] bg-islamic-lattice overflow-hidden"
    >
      <SectionBackground desktopSrc={bgFrame3Desktop} mobileSrc={bgFrame3Mobile} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[#593719]"
          >
            Scale &amp; Opportunities
          </motion.span>
          <WordReveal
            as="h2"
            text="Conclave Highlights"
            highlightWords={['Highlights']}
            className="mt-2 font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-[#382313]"
          />
          <OrnamentalDivider className="my-5" width="md" />
          <p className="text-sm sm:text-base text-[#593719] leading-relaxed">
            A landmark gathering uniting industry leaders, exhibitors, and ethical enterprises in Tiruchirappalli.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CONCLAVE_HIGHLIGHTS.map((item, idx) => (
            <StatCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
