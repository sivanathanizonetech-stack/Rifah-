import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import openingDesktopBg from '@/assets/opening/opening-background-desktop.jpg';
import openingMobileBg from '@/assets/opening/opening-background-mobile.jpg';
import { ResponsivePicture } from '@/components/common/ResponsivePicture';
import { IslamicLantern } from '@/components/common/IslamicLantern';

interface OpeningHandshakeExperienceProps {
  onEnterConclave: () => void;
}

type HandshakeStage =
  | 'stand'
  | 'extend-1'
  | 'meet-1'
  | 'shake-1'
  | 'release-1'
  | 'extend-2'
  | 'meet-2'
  | 'shake-2'
  | 'release-2'
  | 'grand-transition';

const STAGE_LABEL: Record<HandshakeStage, string> = {
  stand: 'Brotherhood & Enterprise',
  'extend-1': 'Extending Fellowship',
  'meet-1': 'First Handshake',
  'shake-1': 'First Handshake · Mutual Trust',
  'release-1': 'Courteous Exchange',
  'extend-2': 'Renewing Partnership',
  'meet-2': 'Second Handshake',
  'shake-2': 'Second Handshake · Shared Vision',
  'release-2': 'Entering the Conclave',
  'grand-transition': 'Welcome to RIFAH Annual Conclave 2027',
};

const PARTICLES = [
  { id: 1, x: '16%', y: '28%', size: 4, delay: 0.2, dur: 5.5 },
  { id: 2, x: '29%', y: '62%', size: 3, delay: 1.1, dur: 6.2 },
  { id: 3, x: '44%', y: '22%', size: 5, delay: 0.6, dur: 4.9 },
  { id: 4, x: '58%', y: '34%', size: 4, delay: 1.8, dur: 6.0 },
  { id: 5, x: '72%', y: '56%', size: 3, delay: 0.4, dur: 5.2 },
  { id: 6, x: '84%', y: '26%', size: 4, delay: 1.4, dur: 6.5 },
  { id: 7, x: '37%', y: '74%', size: 3, delay: 0.9, dur: 5.8 },
  { id: 8, x: '64%', y: '70%', size: 4, delay: 2.0, dur: 5.1 },
];

export const OpeningHandshakeExperience: React.FC<OpeningHandshakeExperienceProps> = ({
  onEnterConclave,
}) => {
  const [stage, setStage] = useState<HandshakeStage>('stand');
  const [shakeCount, setShakeCount] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStage('meet-2');
      setShakeCount(2);
      const t = window.setTimeout(() => {
        setStage('grand-transition');
        window.setTimeout(onEnterConclave, 550);
      }, 1100);
      return () => window.clearTimeout(t);
    }

    const timeline: Array<{ at: number; stage: HandshakeStage; count?: 0 | 1 | 2 }> = [
      { at: 450, stage: 'extend-1', count: 0 },
      { at: 1150, stage: 'meet-1', count: 1 },
      { at: 1400, stage: 'shake-1', count: 1 },
      { at: 2350, stage: 'release-1', count: 1 },
      { at: 3000, stage: 'extend-2', count: 1 },
      { at: 3650, stage: 'meet-2', count: 2 },
      { at: 3900, stage: 'shake-2', count: 2 },
      { at: 4850, stage: 'release-2', count: 2 },
      { at: 5400, stage: 'grand-transition', count: 2 },
    ];

    const timers = timeline.map((step) =>
      window.setTimeout(() => {
        setStage(step.stage);
        if (step.count !== undefined) setShakeCount(step.count);
      }, step.at)
    );

    const doneTimer = window.setTimeout(onEnterConclave, 6750);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(doneTimer);
    };
  }, [onEnterConclave]);

  const isTransitioning = stage === 'grand-transition';

  // Articulated arm kinematics for realistic shoulder -> upper arm -> forearm rotation
  const leftExtending = stage === 'extend-1' || stage === 'extend-2';
  const rightExtending = stage === 'extend-1' || stage === 'extend-2';
  const handsClasped =
    stage === 'meet-1' || stage === 'shake-1' || stage === 'meet-2' || stage === 'shake-2';
  const isShaking = stage === 'shake-1' || stage === 'shake-2';

  const leftArmAngle = handsClasped ? -54 : leftExtending ? -48 : -6;
  const rightArmAngle = handsClasped ? 54 : rightExtending ? 48 : 6;

  return (
    <motion.section
      initial={{ opacity: 1 }}
      animate={isTransitioning ? { opacity: 0, scale: 1.16 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-hidden bg-[#E8D3B1] select-none"
      aria-label="Pre-Invitation Opening Experience"
    >
      {/* Background Scene (Separate Desktop & Mobile Assets) */}
      <motion.div
        animate={isTransitioning ? { scale: 1.14 } : { scale: 1.02 }}
        transition={{ duration: 1.35, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <ResponsivePicture
          desktopSrc={openingDesktopBg}
          mobileSrc={openingMobileBg}
          alt="Warm sandal Islamic architectural courtyard at golden sunrise"
          loading="eager"
          objectPosition="center center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(56,35,19,0.28) 0%, rgba(232,211,177,0.12) 45%, rgba(56,35,19,0.52) 100%)',
          }}
        />
      </motion.div>

      {/* Delicate Flanking Lanterns */}
      <div className="absolute top-0 left-5 sm:left-14 z-10 opacity-85">
        <IslamicLantern chainLength={34} delay={0.2} />
      </div>
      <div className="hidden sm:block absolute top-0 right-14 z-10 opacity-85">
        <IslamicLantern chainLength={46} delay={1.3} />
      </div>

      {/* Soft Cinematic Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0.2, y: 12 }}
            animate={{
              opacity: [0.15, 0.78, 0.15],
              y: [-16, 14, -16],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              backgroundColor: '#FFF9ED',
              boxShadow: '0 0 10px 2px rgba(212, 175, 55, 0.65)',
            }}
            className="absolute rounded-full"
          />
        ))}
      </div>

      {/* Illuminated Arch Rim during Grand Transition */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isTransitioning ? { opacity: 1 } : { opacity: handsClasped ? 0.38 : 0.15 }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          className="w-[84vw] max-w-[680px] h-[78vh] rounded-t-full border border-[#D4AF37]/50"
          style={{
            boxShadow: isTransitioning
              ? '0 0 110px 24px rgba(232, 202, 100, 0.65), inset 0 0 80px rgba(255, 249, 237, 0.45)'
              : '0 0 50px 6px rgba(212, 175, 55, 0.22)',
          }}
        />
      </motion.div>

      {/* Golden Light Sweep during Grand Transition */}
      {isTransitioning && (
        <motion.div
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '130%', opacity: [0, 0.92, 0.2] }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 z-40"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,249,237,0.88) 48%, rgba(212,175,55,0.6) 65%, transparent 100%)',
          }}
        />
      )}

      {/* Top Bar: Presenter Badge & Skip Intro */}
      <div className="relative z-30 flex items-center justify-between px-5 sm:px-10 pt-5 sm:pt-7">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF9ED]/85 backdrop-blur-md px-4 py-1.5 border border-[#C18A32]/40 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#C18A32]" />
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#382313]">
            RIFAH Annual Conclave 2027
          </span>
        </div>

        <button
          type="button"
          onClick={onEnterConclave}
          className="group inline-flex items-center gap-2 rounded-full bg-[#382313]/85 hover:bg-[#593719] text-[#FFF9ED] px-4 py-2 text-xs sm:text-sm font-medium tracking-wider uppercase border border-[#D4AF37]/50 backdrop-blur-md transition-colors cursor-pointer"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Central Visual: Two Dignified Businessmen Performing Realistic Two-Cycle Handshake */}
      <div className="relative z-20 flex flex-col items-center justify-end h-[calc(100%-96px)] pb-8 sm:pb-12 px-4">
        <div className="relative w-full max-w-[660px] flex items-end justify-center">
          <svg
            viewBox="0 0 640 420"
            className="w-full h-auto max-h-[58vh] drop-shadow-[0_18px_30px_rgba(56,35,19,0.28)]"
            fill="none"
            role="img"
            aria-label="Two businessmen in formal suits performing a professional handshake twice"
          >
            <defs>
              <linearGradient id="suitLeft" x1="150" y1="140" x2="220" y2="410" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B2616" />
                <stop offset="100%" stopColor="#26170C" />
              </linearGradient>
              <linearGradient id="suitRight" x1="490" y1="140" x2="420" y2="410" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#462F1E" />
                <stop offset="100%" stopColor="#2B1A0E" />
              </linearGradient>
              <radialGradient id="claspAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF9ED" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#C18A32" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ground Shadow */}
            <ellipse cx="320" cy="404" rx="225" ry="12" fill="#382313" fillOpacity="0.26" />

            {/* Golden Clasp Aura when hands meet */}
            <motion.circle
              cx="320"
              cy="252"
              r="46"
              fill="url(#claspAura)"
              animate={{
                opacity: handsClasped ? [0.45, 0.95, 0.55] : 0,
                scale: handsClasped ? [0.9, 1.15, 0.95] : 0.6,
              }}
              transition={{ duration: 0.55, repeat: isShaking ? Infinity : 0 }}
            />

            {/* LEFT BUSINESSMAN */}
            <g>
              {/* Head & Hair (realistic profile facing right) */}
              <path
                d="M170 72C170 50 186 38 202 40C216 42 225 53 225 70C225 84 221 97 210 105C203 110 192 111 184 106C175 100 170 86 170 72Z"
                fill="#C8936C"
              />
              <path
                d="M169 72C167 52 179 35 201 35C216 35 226 44 227 57C220 51 206 49 194 54C185 58 182 68 180 78C174 79 170 76 169 72Z"
                fill="#2C1B10"
              />
              {/* Neck */}
              <rect x="184" y="103" width="22" height="22" rx="6" fill="#BC8660" />
              {/* Left Arm (resting naturally behind/side) */}
              <path d="M150 144C138 188 134 236 142 284L168 282C164 238 166 196 174 156Z" fill="#2A1B10" />
              {/* Suit Torso */}
              <path
                d="M148 136C156 122 176 116 198 116C220 116 238 124 246 142L254 278L244 402H154L146 276L148 136Z"
                fill="url(#suitLeft)"
              />
              {/* White Dress Shirt & Gold Tie */}
              <path d="M188 118L216 120L212 192L196 192Z" fill="#FFF9ED" />
              <path d="M204 126L211 130L214 196L205 196Z" fill="#C18A32" />
              {/* Lapel & Pocket Square */}
              <path d="M184 120L208 194L192 196L172 140Z" fill="#4A321F" />
              <polygon points="214,174 229,170 226,181 213,182" fill="#D4AF37" />

              {/* Articulated Right Shoulder -> Arm -> Hand (rotates smoothly around shoulder 214, 152) */}
              <motion.g
                style={{ transformOrigin: '214px 152px' }}
                animate={{
                  rotate: leftArmAngle,
                  y: isShaking ? [0, -6, 3, -5, 0] : 0,
                }}
                transition={
                  isShaking
                    ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                }
              >
                {/* Upper Arm + Forearm Sleeve */}
                <path
                  d="M202 146C212 140 226 144 230 156L242 246C244 258 234 268 222 268C210 268 202 258 202 246L198 162Z"
                  fill="#3B2616"
                  stroke="#593719"
                  strokeWidth="1"
                />
                {/* Crisp Shirt Cuff */}
                <rect x="208" y="258" width="28" height="10" rx="3" fill="#FFF9ED" />
                {/* Extended Hand */}
                <path
                  d="M210 268H234L238 292C238 298 232 303 224 303C216 303 210 297 210 290V268Z"
                  fill="#C8936C"
                />
              </motion.g>
            </g>

            {/* RIGHT BUSINESSMAN */}
            <g>
              {/* Head & Hair (realistic profile facing left) */}
              <path
                d="M470 72C470 50 454 38 438 40C424 42 415 53 415 70C415 84 419 97 430 105C437 110 448 111 456 106C465 100 470 86 470 72Z"
                fill="#BE8761"
              />
              <path
                d="M471 72C473 52 461 35 439 35C424 35 414 44 413 57C420 51 434 49 446 54C455 58 458 68 460 78C466 79 470 76 471 72Z"
                fill="#24160D"
              />
              {/* Neck */}
              <rect x="434" y="103" width="22" height="22" rx="6" fill="#B27C57" />
              {/* Left Arm (resting on right side) */}
              <path d="M490 144C502 188 506 236 498 284L472 282C476 238 474 196 466 156Z" fill="#301E11" />
              {/* Suit Torso */}
              <path
                d="M492 136C484 122 464 116 442 116C420 116 402 124 394 142L386 278L396 402H486L494 276L492 136Z"
                fill="url(#suitRight)"
              />
              {/* White Dress Shirt & Antique Gold Tie */}
              <path d="M452 118L424 120L428 192L444 192Z" fill="#FFF9ED" />
              <path d="M436 126L429 130L426 196L435 196Z" fill="#D4AF37" />
              {/* Lapel & Pocket Square */}
              <path d="M456 120L432 194L448 196L468 140Z" fill="#593719" />
              <polygon points="426,174 411,170 414,181 427,182" fill="#FFF9ED" />

              {/* Articulated Right Shoulder -> Arm -> Hand (rotates smoothly around shoulder 426, 152) */}
              <motion.g
                style={{ transformOrigin: '426px 152px' }}
                animate={{
                  rotate: rightArmAngle,
                  y: isShaking ? [0, -6, 3, -5, 0] : 0,
                }}
                transition={
                  isShaking
                    ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                }
              >
                <path
                  d="M438 146C428 140 414 144 410 156L398 246C396 258 406 268 418 268C430 268 438 258 438 246L442 162Z"
                  fill="#462F1E"
                  stroke="#593719"
                  strokeWidth="1"
                />
                <rect x="404" y="258" width="28" height="10" rx="3" fill="#FFF9ED" />
                <path
                  d="M430 268H406L402 292C402 298 408 303 416 303C424 303 430 297 430 290V268Z"
                  fill="#BE8761"
                />
              </motion.g>
            </g>

            {/* Unified Clasped Hand Overlay when hands meet */}
            <motion.g
              animate={{
                opacity: handsClasped ? 1 : 0,
                y: isShaking ? [0, -5, 3, -4, 0] : 0,
              }}
              transition={
                isShaking
                  ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.25 }
              }
            >
              <rect
                x="298"
                y="236"
                width="44"
                height="28"
                rx="12"
                fill="#C8936C"
                stroke="#593719"
                strokeWidth="1.5"
              />
              <path d="M308 244H332M308 251H332M310 258H330" stroke="#9B6847" strokeWidth="1.4" strokeLinecap="round" />
            </motion.g>
          </svg>
        </div>

        {/* Cinematic Subtitle & Handshake Sequence Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mt-3 text-center max-w-xl"
        >
          <p className="font-cormorant text-2xl sm:text-3xl md:text-4xl font-semibold text-[#FFF9ED] drop-shadow-[0_2px_10px_rgba(56,35,19,0.55)]">
            A Handshake of Brotherhood &amp; Business
          </p>
          <div className="mt-3 inline-flex items-center gap-3 rounded-full bg-[#382313]/75 backdrop-blur-md px-4 py-1.5 border border-[#D4AF37]/40">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  shakeCount >= 1 ? 'bg-[#D4AF37]' : 'bg-[#FFF9ED]/35'
                }`}
              />
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  shakeCount >= 2 ? 'bg-[#D4AF37]' : 'bg-[#FFF9ED]/35'
                }`}
              />
            </div>
            <span className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#F8F0E3]">
              {STAGE_LABEL[stage]}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
