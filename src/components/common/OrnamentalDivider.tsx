import React from 'react';
import { motion } from 'framer-motion';
import goldLineImg from '@/assets/bg/gold_line.webp';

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

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.7 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center justify-center mx-auto w-full ${maxWidthClass} ${className}`}
    >
      <img
        src={goldLineImg}
        alt=""
        aria-hidden="true"
        className={`w-full h-auto object-contain select-none pointer-events-none ${
          tone === 'light' ? 'brightness-125 contrast-90' : ''
        }`}
      />
    </motion.div>
  );
};
