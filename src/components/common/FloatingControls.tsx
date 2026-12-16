import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Pause, Play, Volume2, VolumeX } from 'lucide-react';

export const FloatingControls: React.FC = () => {
  const [showTop, setShowTop] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const stopAmbientTone = () => {
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // already stopped
      }
    });
    oscillatorsRef.current = [];
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => undefined);
    }
    audioCtxRef.current = null;
    masterGainRef.current = null;
  };

  useEffect(() => {
    return () => stopAmbientTone();
  }, []);

  const togglePlay = async () => {
    if (audioPlaying) {
      stopAmbientTone();
      setAudioPlaying(false);
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(muted ? 0.0001 : 0.045, ctx.currentTime + 1.2);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);

    // Warm instrumental chord (D3, A3, E4) gentle pad
    const freqs = [146.83, 220.0, 329.63];
    const oscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      const gain = ctx.createGain();
      gain.gain.value = idx === 0 ? 0.48 : idx === 1 ? 0.32 : 0.2;
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      return osc;
    });

    audioCtxRef.current = ctx;
    masterGainRef.current = master;
    oscillatorsRef.current = oscs;
    setAudioPlaying(true);
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        nextMuted ? 0.0001 : 0.045,
        audioCtxRef.current.currentTime,
        0.15
      );
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-40 flex items-center gap-2.5">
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#382313] hover:bg-[#593719] text-[#FFF9ED] border border-[#D4AF37]/60 shadow-gold transition-colors cursor-pointer"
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
