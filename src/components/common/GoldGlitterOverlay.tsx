import React from 'react';
import { motion } from 'framer-motion';

interface GoldGlitterOverlayProps {
  className?: string;
}

const GOLD_GLITTER = Array.from({ length: 30 }, (_, idx) => ({
  id: idx + 1,
  x: `${((idx * 31 + 7) % 94) + 3}%`,
  size: (idx % 3) + 2.5,
  dur: 5 + (idx % 5) * 1.15,
  delay: (idx % 8) * 0.65,
  drift: idx % 2 === 0 ? 14 : -14,
  color: idx % 3 === 0 ? '#FFF9ED' : idx % 2 === 0 ? '#F4D576' : '#D4AF37',
}));

/** Full-viewport falling gold glitter overlay. */
export const GoldGlitterOverlay: React.FC<GoldGlitterOverlayProps> = ({
  className = 'fixed inset-0 z-40',
}) => {
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {GOLD_GLITTER.map((g) => (
        <motion.span
          key={g.id}
          initial={{ y: '-8vh', x: 0, opacity: 0 }}
          animate={{
            y: ['-8vh', '108vh'],
            x: [0, g.drift, 0],
            opacity: [0, 0.9, 0.55, 0.9, 0],
            scale: [0.8, 1.25, 0.85, 1.15, 0.7],
          }}
          transition={{
            duration: g.dur,
            repeat: Infinity,
            delay: g.delay,
            ease: 'linear',
          }}
          style={{
            left: g.x,
            width: g.size,
            height: g.size,
            backgroundColor: g.color,
            boxShadow: '0 0 8px 2px rgba(212, 175, 55, 0.7)',
          }}
          className="absolute top-0 rounded-full"
        />
      ))}
    </div>
  );
};
