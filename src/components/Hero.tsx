import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight, Film } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24 });

  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const inverseX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const inverseY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToEvents = () => {
    soundEngine.playClick();
    const target = document.getElementById('events');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#080808] px-4 pt-24 pb-20 sm:px-8"
    >
      {/* Cinematic Spotlight & Ambient Glow Layers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {!shouldReduceMotion && (
          <div className="spotlight-sweep absolute -top-24 left-1/2 h-[125vh] w-[140vw] -translate-x-1/2 opacity-90" />
        )}

        <motion.div
          style={shouldReduceMotion ? undefined : { x: inverseX, y: inverseY }}
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00E5FF]/[0.06] blur-[120px] sm:h-[620px] sm:w-[620px]"
        />
        <motion.div
          style={shouldReduceMotion ? undefined : { x: parallaxX, y: parallaxY }}
          className="absolute left-1/2 top-[56%] h-[300px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/[0.07] blur-[130px]"
        />

        {/* Subtle 35mm Film Sprocket Side Strips (Desktop) */}
        <div className="film-sprockets absolute left-3 top-24 bottom-24 hidden w-3 opacity-35 lg:block" />
        <div className="film-sprockets absolute right-3 top-24 bottom-24 hidden w-3 opacity-35 lg:block" />

        {/* Subtle Widescreen Movie Frame Corner Brackets */}
        <div className="absolute inset-x-4 top-20 bottom-14 border border-white/[0.06] sm:inset-x-10 lg:inset-x-14">
          <div className="absolute -top-[1px] -left-[1px] h-5 w-5 border-t-2 border-l-2 border-[#00E5FF]/60" />
          <div className="absolute -top-[1px] -right-[1px] h-5 w-5 border-t-2 border-r-2 border-[#00E5FF]/60" />
          <div className="absolute -bottom-[1px] -left-[1px] h-5 w-5 border-b-2 border-l-2 border-[#FF2D95]/50" />
          <div className="absolute -bottom-[1px] -right-[1px] h-5 w-5 border-b-2 border-r-2 border-[#FF2D95]/50" />

          {/* Top Cinema Metadata Strip */}
          <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase sm:px-6">
            <span className="inline-flex items-center gap-1.5">
              <Film className="h-3 w-3 text-[#00E5FF]/70" />
              35MM // ANAMORPHIC
            </span>
            <span className="hidden sm:inline">24 FPS // FEATURE PRESENTATION</span>
            <span className="inline-flex items-center gap-1.5 text-[#FF2D95]/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF2D95] animate-pulse" />
              REC
            </span>
          </div>
        </div>
      </div>

      {/* Main Centered Hero Content */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: parallaxX, y: parallaxY }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center"
      >
        {/* Status Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mb-5 inline-flex items-center gap-2.5 rounded-sm border border-[#00E5FF]/35 bg-[#111111]/85 px-4 py-1.5 font-mono text-xs tracking-[0.24em] text-[#00E5FF] shadow-[0_0_24px_rgba(0,229,255,0.12)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5FF] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00E5FF]" />
          </span>
          <span>[ SYSTEM ONLINE ]</span>
        </motion.div>

        {/* College Identity & Presents Label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mb-3 flex flex-col items-center gap-1.5"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#F5F5F5]/90 uppercase sm:text-sm sm:tracking-[0.28em]">
            ST. JOSEPH&apos;S UNIVERSITY &ndash; B-BLOCK
          </p>
          <span className="font-mono text-[10px] tracking-[0.38em] text-[#F5F5F5]/45 uppercase sm:text-[11px]">
            PRESENTS
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 22, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[4.5rem] leading-[0.88] tracking-[0.1em] text-[#F5F5F5] sm:text-[7.5rem] md:text-[9.5rem] lg:text-[11rem]"
          style={{
            textShadow:
              '0 0 40px rgba(0, 229, 255, 0.22), 0 0 90px rgba(139, 92, 246, 0.18)',
          }}
        >
          PRATIBHA{' '}
          <span className="text-[#00E5FF]" style={{ textShadow: '0 0 28px rgba(0, 229, 255, 0.4)' }}>
            2026
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36 }}
          className="mt-4 font-mono text-sm font-semibold tracking-[0.34em] text-[#00E5FF] uppercase sm:text-base md:text-lg"
        >
          THE SHOW BEGINS HERE.
        </motion.p>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-[#F5F5F5]/80 sm:text-lg md:text-xl"
        >
          Three experiences. Three stories. One unforgettable stage.
        </motion.p>

        {/* Attribution */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.58 }}
          className="mt-3 font-mono text-xs tracking-[0.22em] text-[#F5F5F5]/50 uppercase"
        >
          Powered by Cybernetics Association
        </motion.p>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.68 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={scrollToEvents}
            onMouseEnter={() => soundEngine.playHover()}
            className="group relative inline-flex min-h-[54px] items-center gap-3 overflow-hidden rounded-sm border border-[#00E5FF] bg-[#00E5FF]/12 px-8 py-4 font-mono text-xs font-semibold tracking-[0.22em] text-[#F5F5F5] uppercase shadow-[0_0_28px_rgba(0,229,255,0.22)] transition-all duration-300 hover:bg-[#00E5FF] hover:text-[#080808] hover:shadow-[0_0_40px_rgba(0,229,255,0.5)] cursor-pointer sm:px-10 sm:text-sm"
          >
            <span className="relative z-10">EXPLORE THE EVENTS</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <motion.button
        type="button"
        onClick={scrollToEvents}
        onMouseEnter={() => soundEngine.playHover()}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        aria-label="Scroll to events section"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-white/45 uppercase transition-colors hover:text-[#00E5FF] cursor-pointer"
      >
        <span>SCROLL</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
};
