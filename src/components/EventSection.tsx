import React from 'react';
import { motion } from 'framer-motion';
import { EVENTS, type PratibhaEvent } from '../data/events';
import { EventCard } from './EventCard';

interface EventSectionProps {
  onSelectEvent: (event: PratibhaEvent) => void;
}

export const EventSection: React.FC<EventSectionProps> = ({
  onSelectEvent,
}) => {
  return (
    <section
      id="events"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.26em] text-[#00E5FF] uppercase">
          <span className="h-[1px] w-6 bg-[#00E5FF]/60" />
          <span>CYBERNETICS ASSOCIATION PRESENTS</span>
          <span className="h-[1px] w-6 bg-[#00E5FF]/60" />
        </div>

        <h2 className="font-display text-5xl leading-[0.92] tracking-[0.08em] text-[#F5F5F5] sm:text-6xl md:text-7xl">
          CHOOSE YOUR EXPERIENCE.
        </h2>

        <p className="mt-4 text-base text-[#F5F5F5]/72 sm:text-lg">
          Three events. Three different worlds. Find yours.
        </p>
      </motion.div>

      {/* Three Cinematic Event Cards */}
      <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
        {EVENTS.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            index={index}
            onSelect={onSelectEvent}
          />
        ))}
      </div>
    </section>
  );
};
