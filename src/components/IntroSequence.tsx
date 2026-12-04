import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface IntroSequenceProps {
  onComplete: () => void;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1750);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808] px-6 select-none"
          role="presentation"
        >
          {/* Subtle 35mm framing lines */}
          <div className="pointer-events-none absolute inset-6 border border-white/10 sm:inset-10">
            <span className="absolute -top-2 left-4 bg-[#080808] px-2 font-mono text-[10px] tracking-[0.25em] text-[#00E5FF]">
              REEL BOOT // 24FPS
            </span>
            <span className="absolute -bottom-2 right-4 bg-[#080808] px-2 font-mono text-[10px] tracking-[0.25em] text-white/40">
              CYBERNETICS ASSOCIATION
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.35 }}
              className="mb-4 inline-flex items-center gap-2 font-mono text-xs tracking-[0.26em] text-[#00E5FF]"
            >
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
              <span>[ SYSTEM ONLINE ]</span>
            </motion.div>

            <motion.h2
              initial={{ letterSpacing: '0.32em', opacity: 0 }}
              animate={{ letterSpacing: '0.16em', opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-6xl text-[#F5F5F5] sm:text-8xl"
              style={{
                textShadow: '0 0 36px rgba(0, 229, 255, 0.25)',
              }}
            >
              PRATIBHA
            </motion.h2>

            {/* Projector progress bar */}
            <div className="mt-6 h-[2px] w-48 overflow-hidden bg-white/10 sm:w-64">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#FF2D95]"
              />
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-8 font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase transition-colors hover:text-[#00E5FF] cursor-pointer"
            >
              [ SKIP INTRO ]
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
