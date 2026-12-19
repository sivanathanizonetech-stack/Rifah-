import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface FloatingControlsProps {
  audioPlaying: boolean;
  muted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  audioPlaying,
  muted,
  onTogglePlay,
  onToggleMute,
}) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Register Navigation Button (All Pages, Mobile & Desktop) */}
      <motion.a
        href="https://rac27.rifahtrichy.org/registration"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 14, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Register for RIFAH Annual Conclave 2027"
        title="Register for RAC 2027"
        className="fixed bottom-4 right-4 sm:bottom-20 sm:right-7 z-40 group inline-flex flex-col items-center gap-1"
      >
        <motion.span
          animate={{ opacity: [1, 0.55, 1], scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="font-playfair text-[11px] sm:text-xs font-extrabold tracking-wide text-[#5C170E] [text-shadow:0_1px_4px_rgba(255,249,237,0.98),0_0_10px_rgba(255,249,237,0.95)] whitespace-nowrap"
        >
          Register Now
        </motion.span>
        {/* Mosque Dome Emblem Matching Reference Design */}
        <span className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF9ED] via-[#F8E7C2] to-[#E8D3B1] border-2 border-[#D4AF37]/85 shadow-[0_6px_22px_rgba(92,23,14,0.38),0_0_18px_rgba(212,175,55,0.45)] group-hover:brightness-105 transition-all">
          <svg
            viewBox="0 0 64 64"
            className="h-8 w-8 sm:h-9 sm:w-9"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="domeGrad" x1="32" y1="8" x2="32" y2="58" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#B8621B" />
                <stop offset="55%" stopColor="#8A420E" />
                <stop offset="100%" stopColor="#5C2808" />
              </linearGradient>
              <linearGradient id="windowGlow" x1="32" y1="28" x2="32" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF7B2" />
                <stop offset="100%" stopColor="#F5C344" />
              </linearGradient>
            </defs>
            {/* Crescent & Finial */}
            <path
              d="M32.5 5.2a3.2 3.2 0 1 0 2.4 5.3 2.5 2.5 0 1 1-2.4-5.3Z"
              fill="#8A420E"
            />
            <rect x="31.2" y="10.5" width="1.6" height="4" rx="0.8" fill="#8A420E" />
            {/* Main Dome */}
            <path
              d="M17 31c0-8.5 6.8-15.5 15-16.5 8.2 1 15 8 15 16.5H17Z"
              fill="url(#domeGrad)"
            />
            {/* Flanking Side Domes */}
            <path d="M9.5 34c0-3 2.2-5.2 4.5-5.5 2.3.3 4.5 2.5 4.5 5.5h-9Z" fill="url(#domeGrad)" />
            <path d="M45.5 34c0-3 2.2-5.2 4.5-5.5 2.3.3 4.5 2.5 4.5 5.5h-9Z" fill="url(#domeGrad)" />
            {/* Drum & Base Structure */}
            <rect x="13" y="34" width="38" height="22" rx="1.5" fill="url(#domeGrad)" />
            <rect x="11" y="33.5" width="42" height="2" rx="1" fill="#5C2808" />
            {/* Glowing Upper Arch Windows */}
            <path d="M19.5 32.5v-3a1.5 1.5 0 0 1 3 0v3h-3Z" fill="url(#windowGlow)" />
            <path d="M25 32.5v-3.5a1.5 1.5 0 0 1 3 0v3.5h-3Z" fill="url(#windowGlow)" />
            <path d="M30 32.5v-4a2 2 0 0 1 4 0v4h-4Z" fill="url(#windowGlow)" />
            <path d="M36 32.5v-3.5a1.5 1.5 0 0 1 3 0v3.5h-3Z" fill="url(#windowGlow)" />
            <path d="M41.5 32.5v-3a1.5 1.5 0 0 1 3 0v3h-3Z" fill="url(#windowGlow)" />
            {/* Glowing Center Arch Portal */}
            <path
              d="M27.5 52V43.5c0-2.8 4.5-5 4.5-5s4.5 2.2 4.5 5V52h-9Z"
              fill="url(#windowGlow)"
            />
          </svg>
        </span>
      </motion.a>

      <div className="fixed top-4 right-4 sm:top-auto sm:bottom-7 sm:right-7 z-40 flex items-center gap-2.5">
      {/* Background Music Controls */}
      <div className="flex items-center gap-1 rounded-full bg-[#FFF9ED]/90 backdrop-blur-md border border-[#C18A32]/45 px-2.5 py-1.5 shadow-gold">
        <button
          type="button"
          onClick={onTogglePlay}
          className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-[#382313] hover:text-[#C18A32] transition-colors cursor-pointer"
          aria-label={audioPlaying ? 'Pause background music' : 'Play background music'}
          title={audioPlaying ? 'Pause BGM' : 'Play BGM'}
        >
          {audioPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{audioPlaying ? 'Ambient On' : 'Ambient'}</span>
        </button>

        {audioPlaying && (
          <button
            type="button"
            onClick={onToggleMute}
            className="p-1 text-[#593719] hover:text-[#C18A32] transition-colors cursor-pointer"
            aria-label={muted ? 'Unmute background music' : 'Mute background music'}
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Scroll-to-Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            onClick={scrollToTop}
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#382313] hover:bg-[#593719] text-[#FFF9ED] border border-[#D4AF37]/60 shadow-gold transition-colors cursor-pointer"
            aria-label="Scroll to top"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-[#D4AF37]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
    </>
  );
};
