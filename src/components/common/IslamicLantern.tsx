import React from 'react';
import { motion } from 'framer-motion';
import lampImg from '@/assets/bg/lamp.webp';

interface IslamicLanternProps {
  className?: string;
  chainLength?: number;
  delay?: number;
  sizeClassName?: string;
}

export const IslamicLantern: React.FC<IslamicLanternProps> = ({
  className = '',
  chainLength = 42,
  delay = 0,
  sizeClassName = 'w-16 sm:w-24 md:w-28',
}) => {
  return (
    <motion.div
      animate={{ rotate: [-4.5, 4.5, -4.5] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ transformOrigin: 'top center', paddingTop: Math.max(0, chainLength - 34) * 0.35 }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <img
        src={lampImg}
        alt=""
        draggable={false}
        className={`${sizeClassName} h-auto object-contain drop-shadow-[0_8px_18px_rgba(212,175,55,0.4)]`}
      />
    </motion.div>
  );
};
