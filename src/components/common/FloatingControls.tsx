import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import bgmAudio from '@/assets/bg/bgm.mp3';

export const FloatingControls: React.FC = () => {
  const [showTop, setShowTop] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const audio = new Audio(bgmAudio);
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audioPlaying) {
      audio.pause();
      setAudioPlaying(false);
      return;
    }

    audio.muted = muted;
    audio
      .play()
      .then(() => setAudioPlaying(true))
      .catch(() => setAudioPlaying(false));
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed top-4 right-4 sm:top-auto sm:bottom-7 sm:right-7 z-40 flex items-center gap-2.5">
      {/* Optional Ambient Instrumental Audio Controls (never autoplays) */}
      <div className="flex items-center gap-1 rounded-full bg-[#FFF9ED]/90 backdrop-blur-md border border-[#C18A32]/45 px-2.5 py-1.5 shadow-gold">
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-[#382313] hover:text-[#C18A32] transition-colors cursor-pointer"
          aria-label={audioPlaying ? 'Pause ambient instrumental audio' : 'Play ambient instrumental audio'}
          title={audioPlaying ? 'Pause ambient tone' : 'Play ambient tone'}
        >
          {audioPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{audioPlaying ? 'Ambient On' : 'Ambient'}</span>
        </button>

        {audioPlaying && (
          <button
            type="button"
            onClick={toggleMute}
            className="p-1 text-[#593719] hover:text-[#C18A32] transition-colors cursor-pointer"
            aria-label={muted ? 'Unmute ambient audio' : 'Mute ambient audio'}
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
