import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import bgmAudio from '@/assets/bg/bgm.mp3';
import { RacLoader } from '@/components/opening/RacLoader';
import { OpeningHandshakeExperience } from '@/components/opening/OpeningHandshakeExperience';
import { FloatingControls } from '@/components/common/FloatingControls';
import { GoldGlitterOverlay } from '@/components/common/GoldGlitterOverlay';
import { Frame01Hero } from '@/sections/Frame01Hero';
import { Frame02About } from '@/sections/Frame02About';
import { Frame03Highlights } from '@/sections/Frame03Highlights';
import { Frame04Leadership } from '@/sections/Frame04Leadership';
import { Frame04RecentEvents } from '@/sections/Frame04RecentEvents';
import { Frame05Networking } from '@/sections/Frame05Networking';
import { Frame06Sponsorship } from '@/sections/Frame06Sponsorship';
import { Frame07ExploreBusiness } from '@/sections/Frame07ExploreBusiness';
import { Frame08BusinessMap } from '@/sections/Frame08BusinessMap';
import { Frame09VenueGuide } from '@/sections/Frame09VenueGuide';
import { Frame10Sponsors } from '@/sections/Frame10Sponsors';
import { Frame11ThankYou } from '@/sections/Frame11ThankYou';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

type InvitationPhase = 'loading' | 'opening' | 'invitation';

export function App() {
  const [phase, setPhase] = useState<InvitationPhase>('loading');
  const [selectedMapLocationId, setSelectedMapLocationId] = useState<string | null>(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useSmoothScroll(phase === 'invitation');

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

  const startBgm = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
    audio
      .play()
      .then(() => setAudioPlaying(true))
      .catch(() => setAudioPlaying(false));
  }, [muted]);

  const toggleBgmPlay = useCallback(() => {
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
  }, [audioPlaying, muted]);

  const toggleBgmMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setPhase('opening');
  }, []);

  const handleEnterConclave = useCallback(() => {
    setPhase('invitation');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#E8D3B1] text-[#382313]">
      <AnimatePresence mode="wait">
        {phase === 'loading' && <RacLoader key="rac-loader" onComplete={handleLoaderComplete} />}
        {phase === 'opening' && (
          <OpeningHandshakeExperience
            key="opening-handshake"
            onEnterConclave={handleEnterConclave}
            onStartAudio={startBgm}
          />
        )}
      </AnimatePresence>

      {phase === 'invitation' && (
        <>
          <main>
            <Frame01Hero />
            <Frame02About />
            <Frame03Highlights />
            <Frame04Leadership />
            <Frame04RecentEvents />
            <Frame05Networking />
            <Frame06Sponsorship />
            <Frame07ExploreBusiness onSelectLocationForMap={setSelectedMapLocationId} />
            <Frame08BusinessMap externalSelectedId={selectedMapLocationId} />
            <Frame09VenueGuide />
            <Frame10Sponsors />
          </main>
          <Frame11ThankYou />
          <GoldGlitterOverlay />
          <FloatingControls
            audioPlaying={audioPlaying}
            muted={muted}
            onTogglePlay={toggleBgmPlay}
            onToggleMute={toggleBgmMute}
          />
        </>
      )}
    </div>
  );
}

export default App;
