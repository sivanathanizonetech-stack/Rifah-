import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface WordRevealProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
  immediate?: boolean;
}

export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  highlightWords = [],
  className = '',
  as: Tag = 'h2',
  delay = 0,
  immediate = false,
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const shouldShow = immediate || inView;

  const words = text.split(' ');
  const normalizedHighlights = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '').toLowerCase();
        const isHighlighted = normalizedHighlights.has(clean);
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
              transition={{
                duration: 0.55,
                delay: delay + idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block ${isHighlighted ? 'text-[#C18A32]' : ''}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
};

interface LineRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

export const LineReveal: React.FC<LineRevealProps> = ({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line, idx) => (
        <div key={idx} className="overflow-hidden">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            animate={inView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{
              duration: 0.6,
              delay: delay + idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={lineClassName}
          >
            {line}
          </motion.p>
        </div>
      ))}
    </div>
  );
};
