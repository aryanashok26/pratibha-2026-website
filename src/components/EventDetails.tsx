import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import { isValidExternalUrl, type PratibhaEvent } from '../data/events';
import { soundEngine } from '../utils/sound';

interface EventDetailsProps {
  event: PratibhaEvent | null;
  onClose: () => void;
}

export const EventDetails: React.FC<EventDetailsProps> = ({
  event,
  onClose,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [placeholderNotice, setPlaceholderNotice] = useState(false);

  useEffect(() => {
    setPlaceholderNotice(false);
  }, [event?.id]);

  useEffect(() => {
    if (!event) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.playNav();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [event, onClose]);

  const handleClose = () => {
    soundEngine.playNav();
    onClose();
  };

  const handleRegisterClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!event) return;
    soundEngine.playRegister();

    // Prevent navigating to a broken relative URL while placeholder string is in place.
    // Once replaced with a live https:// Google Forms URL in src/data/events.ts, it opens normally in a new tab.
    if (!isValidExternalUrl(event.googleFormUrl)) {
      e.preventDefault();
      setPlaceholderNotice(true);
    }
  };

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          key={event.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080808]/92 p-0 backdrop-blur-xl sm:p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-details-title"
        >
          {/* Backdrop click-to-close */}
          <div
            className="absolute inset-0"
            onClick={handleClose}
            aria-hidden="true"
          />

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 26, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.98 }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-6xl flex-col overflow-hidden border border-white/15 bg-[#0D0D0D] shadow-[0_0_80px_rgba(0,0,0,0.95)] sm:max-h-[92vh] sm:rounded-sm"
            style={{
              boxShadow: `0 0 60px ${event.accentHex}1A, 0 24px 70px rgba(0,0,0,0.95)`,
            }}
          >
            {/* Top Cinema Control Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#080808] px-4 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={handleClose}
                onMouseEnter={() => soundEngine.playHover()}
                className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#F5F5F5]/75 uppercase transition-colors hover:text-[#00E5FF] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>BACK TO EVENTS</span>
              </button>

              <div className="flex items-center gap-3">
                <span
                  className="hidden font-mono text-[11px] tracking-[0.2em] uppercase sm:inline"
                  style={{ color: event.accentHex }}
                >
                  {event.frameCode}
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  onMouseEnter={() => soundEngine.playHover()}
                  aria-label="Close event details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] text-[#F5F5F5]/80 transition-colors hover:border-white/40 hover:text-[#F5F5F5] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Poster Column */}
                <div className="relative border-b border-white/10 bg-[#080808] lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div className="relative aspect-[3/4] max-h-[420px] w-full overflow-hidden lg:h-full lg:max-h-none">
                    <img
                      src={event.posterUrl}
                      alt={`${event.name} official poster`}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#080808]/40 lg:bg-gradient-to-r lg:from-transparent lg:to-[#0D0D0D]/55"
                      aria-hidden="true"
                    />

                    {/* Poster Number & Category Overlay */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span
                        className="rounded-sm border px-3 py-1 font-mono text-xs font-semibold tracking-[0.2em] uppercase backdrop-blur-md"
                        style={{
                          borderColor: `${event.accentHex}66`,
                          backgroundColor: 'rgba(8,8,8,0.72)',
                          color: event.accentHex,
                        }}
                      >
                        EVENT {event.number}
                      </span>
                      <span className="rounded-sm border border-white/15 bg-[#080808]/75 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-[#F5F5F5]/80 uppercase backdrop-blur-md">
                        {event.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Event Information & Registration Column */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div>
                    <p
                      className="font-mono text-xs tracking-[0.24em] uppercase"
                      style={{ color: event.accentHex }}
                    >
                      {event.tagline}
                    </p>

                    <h2
                      id="event-details-title"
                      className="mt-2 font-display text-5xl leading-[0.92] tracking-[0.06em] text-[#F5F5F5] sm:text-6xl"
                    >
                      {event.name}
                    </h2>

                    {/* Detailed Description */}
                    <div className="mt-6 border-l-2 pl-4" style={{ borderColor: event.accentHex }}>
                      <p className="text-sm leading-relaxed text-[#F5F5F5]/82 sm:text-base">
                        {event.description}
                      </p>
                    </div>

                    {/* Metadata Grid: Date, Time, Venue, Eligibility */}
                    <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div className="rounded-sm border border-white/10 bg-[#141414] p-4">
                        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                          <Calendar className="h-3.5 w-3.5" style={{ color: event.accentHex }} />
                          <span>DATE</span>
                        </div>
                        <p className="mt-1.5 font-sans text-sm font-medium text-[#F5F5F5] sm:text-base">
                          {event.date}
                        </p>
                      </div>

                      <div className="rounded-sm border border-white/10 bg-[#141414] p-4">
                        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                          <Clock className="h-3.5 w-3.5" style={{ color: event.accentHex }} />
                          <span>TIME</span>
                        </div>
                        <p className="mt-1.5 font-sans text-sm font-medium text-[#F5F5F5] sm:text-base">
                          {event.time}
                        </p>
                      </div>

                      <div className="rounded-sm border border-white/10 bg-[#141414] p-4">
                        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                          <MapPin className="h-3.5 w-3.5" style={{ color: event.accentHex }} />
                          <span>VENUE</span>
                        </div>
                        <p className="mt-1.5 font-sans text-sm font-medium text-[#F5F5F5] sm:text-base">
                          {event.venue}
                        </p>
                      </div>

                      <div className="rounded-sm border border-white/10 bg-[#141414] p-4">
                        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                          <ShieldCheck className="h-3.5 w-3.5" style={{ color: event.accentHex }} />
                          <span>ELIGIBILITY</span>
                        </div>
                        <p className="mt-1.5 font-sans text-sm font-medium text-[#F5F5F5] sm:text-base">
                          {event.eligibility}
                        </p>
                      </div>
                    </div>

                    {/* Important Instructions */}
                    {event.instructions.length > 0 && (
                      <div className="mt-7 rounded-sm border border-white/10 bg-[#080808]/80 p-5">
                        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#F5F5F5]/75 uppercase">
                          <Terminal className="h-3.5 w-3.5" style={{ color: event.accentHex }} />
                          <span>IMPORTANT INSTRUCTIONS</span>
                        </div>
                        <ul className="mt-3 space-y-2">
                          {event.instructions.map((instruction, idx) => (
                            <li
                              key={`${event.id}-inst-${idx}`}
                              className="flex items-start gap-2.5 text-sm text-[#F5F5F5]/75"
                            >
                              <span
                                className="mt-1 font-mono text-xs"
                                style={{ color: event.accentHex }}
                              >
                                0{idx + 1}
                              </span>
                              <span>{instruction}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Registration CTA Block */}
                  <div className="mt-8 border-t border-white/10 pt-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                          OFFICIAL REGISTRATION PORTAL
                        </p>
                        <p className="mt-0.5 text-xs text-white/60">
                          Redirects to Event {event.number} Google Form in a new tab.
                        </p>
                      </div>

                      <a
                        href={event.googleFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleRegisterClick}
                        onMouseEnter={() => soundEngine.playHover()}
                        className="group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-sm px-7 py-3.5 font-mono text-sm font-bold tracking-[0.18em] text-[#080808] uppercase transition-all duration-300 hover:scale-[1.02]"
                        style={{
                          backgroundColor: event.accentHex,
                          boxShadow: `0 0 28px ${event.accentHex}44`,
                        }}
                      >
                        <span>[ REGISTER NOW</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span>]</span>
                      </a>
                    </div>

                    {placeholderNotice && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 flex items-start gap-3 rounded-sm border border-[#FF2D95]/45 bg-[#FF2D95]/10 p-3.5 font-mono text-xs text-[#F5F5F5]/90"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2D95]" />
                        <div>
                          <p className="font-semibold text-[#FF2D95]">
                            PLACEHOLDER FORM LINK DETECTED: {event.googleFormUrl}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-white/75">
                            Replace <code className="text-[#00E5FF]">{event.googleFormUrl}</code>{' '}
                            with the live Google Form URL inside{' '}
                            <code className="text-[#00E5FF]">src/data/events.ts</code> to enable
                            direct registration redirect.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
