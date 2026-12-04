import React from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Cpu, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    code: '01 // CREATIVITY',
    label: 'CINEMATIC STORYTELLING',
    icon: Clapperboard,
    accent: '#00E5FF',
  },
  {
    code: '02 // TECHNOLOGY',
    label: 'RETRO-FUTURISTIC SYSTEMS',
    icon: Cpu,
    accent: '#FF2D95',
  },
  {
    code: '03 // EXPERIENCE',
    label: 'THREE CURATED STAGES',
    icon: Sparkles,
    accent: '#8B5CF6',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/10 bg-[#0A0A0A]/80 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-sm border border-white/12 bg-[#111111]/90 p-7 sm:p-12 md:p-14"
        >
          {/* Decorative horizontal 35mm sprocket edge */}
          <div
            className="film-sprockets-horizontal pointer-events-none absolute inset-x-0 top-0 h-2.5 opacity-45"
            aria-hidden="true"
          />

          {/* Subtle ambient accent glow */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#8B5CF6]/12 blur-[90px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#00E5FF]/10 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#8B5CF6] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                <span>CYBERNETICS ASSOCIATION // TRANSMISSION</span>
              </div>

              <h2 className="mt-4 font-display text-5xl leading-[0.92] tracking-[0.08em] text-[#F5F5F5] sm:text-6xl">
                BEHIND THE EXPERIENCE
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#F5F5F5]/80 sm:text-lg md:text-xl">
                Presented by the Cybernetics Association, bringing together
                creativity, technology and cinematic experiences through three
                specially curated events at PRATIBHA.
              </p>
            </div>

            <div className="space-y-3.5 lg:col-span-5">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.code}
                    className="flex items-center gap-4 rounded-sm border border-white/10 bg-[#080808]/85 p-4 transition-colors duration-300 hover:border-white/25"
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border bg-white/[0.03]"
                      style={{ borderColor: `${pillar.accent}44` }}
                    >
                      <Icon
                        className="h-4 w-4"
                        style={{ color: pillar.accent }}
                      />
                    </div>
                    <div>
                      <p
                        className="font-mono text-[10px] tracking-[0.22em] uppercase"
                        style={{ color: pillar.accent }}
                      >
                        {pillar.code}
                      </p>
                      <p className="mt-0.5 font-mono text-xs tracking-[0.14em] text-[#F5F5F5]/90 uppercase">
                        {pillar.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
