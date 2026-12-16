import React from 'react';
import { motion } from 'framer-motion';

interface OrnamentalDividerProps {
  className?: string;
  width?: 'sm' | 'md' | 'lg';
  tone?: 'gold' | 'light';
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  className = '',
  width = 'md',
  tone = 'gold',
}) => {
  const maxWidthClass =
    width === 'sm' ? 'max-w-[180px]' : width === 'lg' ? 'max-w-[380px]' : 'max-w-[280px]';
  const strokeColor = tone === 'light' ? '#F8F0E3' : '#C18A32';

  return (
    <div className={`flex items-center justify-center gap-3 mx-auto w-full ${maxWidthClass} ${className}`}>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-right"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${strokeColor} 100%)`,
        }}
      />
      <motion.svg
        initial={{ scale: 0.6, rotate: -45, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          transform="rotate(45 12 12)"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <circle cx="12" cy="12" r="2.2" fill="#D4AF37" />
      </motion.svg>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-left"
        style={{
          background: `linear-gradient(90deg, ${strokeColor} 0%, transparent 100%)`,
        }}
      />
    </div>
  );
};
