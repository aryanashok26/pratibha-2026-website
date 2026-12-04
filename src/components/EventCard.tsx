import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { PratibhaEvent } from '../data/events';
import { soundEngine } from '../utils/sound';

interface EventCardProps {
  event: PratibhaEvent;
  index: number;
  onSelect: (event: PratibhaEvent) => void;
}

const ACCENT_STYLES: Record<
  PratibhaEvent['accent'],
  {
    borderHover: string;
    glowHover: string;
    badge: string;
    buttonHover: string;
    numberText: string;
  }
> = {
  cyan: {
    borderHover: 'group-hover:border-[#00E5FF]/85',
    glowHover: 'group-hover:shadow-[0_0_40px_rgba(0,229,255,0.22)]',
    badge: 'border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]',
    buttonHover:
      'group-hover:border-[#00E5FF] group-hover:bg-[#00E5FF]/15 group-hover:text-[#00E5FF]',
    numberText: 'text-[#00E5FF]',
  },
  magenta: {
    borderHover: 'group-hover:border-[#FF2D95]/85',
    glowHover: 'group-hover:shadow-[0_0_40px_rgba(255,45,149,0.22)]',
    badge: 'border-[#FF2D95]/40 bg-[#FF2D95]/10 text-[#FF2D95]',
    buttonHover:
      'group-hover:border-[#FF2D95] group-hover:bg-[#FF2D95]/15 group-hover:text-[#FF2D95]',
    numberText: 'text-[#FF2D95]',
  },
  purple: {
    borderHover: 'group-hover:border-[#8B5CF6]/85',
    glowHover: 'group-hover:shadow-[0_0_40px_rgba(139,92,246,0.24)]',
    badge: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6]',
    buttonHover:
      'group-hover:border-[#8B5CF6] group-hover:bg-[#8B5CF6]/15 group-hover:text-[#8B5CF6]',
    numberText: 'text-[#8B5CF6]',
  },
};

export const EventCard: React.FC<EventCardProps> = ({
  event,
  index,
  onSelect,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 220,
    damping: 22,
  });

  const accent = ACCENT_STYLES[event.accent];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerEnter = () => {
    setIsHovered(true);
    soundEngine.playCardHover();
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleClick = () => {
    soundEngine.playEventSelect();
    onSelect(event);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        aria-label={`Explore ${event.name}`}
        className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-sm border border-white/12 bg-[#111111] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${accent.borderHover} ${accent.glowHover}`}
      >
        {/* Top 35mm Film Frame Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#080808]/90 px-4 py-2.5 font-mono text-[11px] tracking-[0.2em]">
          <span className={`font-bold ${accent.numberText}`}>
            EVENT {event.number}
          </span>
          <span className="text-white/40">{event.frameCode}</span>
        </div>

        {/* Cinematic Visual Poster Container */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#080808]">
          <img
            src={event.posterUrl}
            alt={`${event.name} cinematic artwork`}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
              shouldReduceMotion ? '' : 'group-hover:scale-108'
            }`}
          />

          {/* Moody vignette & gradient blend into card body */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/25 to-transparent"
            aria-hidden="true"
          />

          {/* Subtle scanline sheen on hover */}
          <div
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background: `linear-gradient(135deg, ${event.accentHex}18 0%, transparent 55%)`,
            }}
            aria-hidden="true"
          />

          {/* Top-left Event Number Watermark & Category Badge */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
            <span className="font-display text-4xl leading-none tracking-wider text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {event.number}
            </span>
            <span
              className={`rounded-sm border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase backdrop-blur-md ${accent.badge}`}
            >
              {event.category}
            </span>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <p
              className={`font-mono text-[11px] tracking-[0.2em] uppercase ${accent.numberText}`}
            >
              {event.tagline}
            </p>

            <h3 className="glitch-hover mt-2 font-display text-3xl leading-none tracking-[0.06em] text-[#F5F5F5] sm:text-4xl">
              {event.name}
            </h3>

            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#F5F5F5]/72">
              {event.shortDescription}
            </p>
          </div>

          {/* Animated Explore Button */}
          <div className="mt-6 pt-4 border-t border-white/10">
            <div
              className={`flex min-h-[46px] w-full items-center justify-between rounded-sm border border-white/15 bg-[#080808]/80 px-4 py-2.5 font-mono text-xs tracking-[0.2em] text-[#F5F5F5] uppercase transition-all duration-300 ${accent.buttonHover}`}
            >
              <span>EXPLORE EVENT</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};
