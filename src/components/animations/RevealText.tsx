import React from 'react';
import { motion } from 'framer-motion';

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
  const words = text.split(' ');
  const normalizedHighlights = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <Tag className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '').toLowerCase();
        const isHighlighted = normalizedHighlights.has(clean);
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={immediate ? { y: '0%', opacity: 1 } : undefined}
              whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
              viewport={immediate ? undefined : { once: true, amount: 0.1 }}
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
  return (
    <div className={className}>
      {lines.map((line, idx) => (
        <div key={idx} className="overflow-hidden">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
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
