import React from 'react';
import { motion } from 'framer-motion';

interface IslamicLanternProps {
  className?: string;
  chainLength?: number;
  delay?: number;
}

export const IslamicLantern: React.FC<IslamicLanternProps> = ({
  className = '',
  chainLength = 42,
  delay = 0,
}) => {
  return (
    <motion.div
      animate={{ rotate: [-1.4, 1.4, -1.4] }}
      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ transformOrigin: 'top center' }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg width="46" height={chainLength + 72} viewBox={`0 0 46 ${chainLength + 72}`} fill="none">
        <line x1="23" y1="0" x2="23" y2={chainLength} stroke="#C18A32" strokeWidth="1.4" />
        <g transform={`translate(0, ${chainLength})`}>
          <circle cx="23" cy="5" r="4" stroke="#D4AF37" strokeWidth="1.3" />
          <path d="M13 15C16 10 20 8 23 8C26 8 30 10 33 15H13Z" fill="#C18A32" fillOpacity="0.88" />
          <path
            d="M11 16H35L31 44H15L11 16Z"
            fill="#FFF9ED"
            fillOpacity="0.65"
            stroke="#C18A32"
            strokeWidth="1.5"
          />
          <ellipse cx="23" cy="30" rx="5" ry="9" fill="#E8CA64" fillOpacity="0.8" />
          <path d="M15 44H31L23 58L15 44Z" fill="#C18A32" fillOpacity="0.9" />
          <circle cx="23" cy="61" r="2" fill="#D4AF37" />
        </g>
      </svg>
    </motion.div>
  );
};
