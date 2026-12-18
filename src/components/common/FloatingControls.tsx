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
  );
};
