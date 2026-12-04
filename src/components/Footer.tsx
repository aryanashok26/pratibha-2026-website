import React from 'react';
import { ArrowUp } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundEngine.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/12 bg-[#080808] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        {/* Left Identity Block */}
        <div>
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#00E5FF] uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00E5FF]" />
            </span>
            <span>[ SYSTEM ONLINE // END OF REEL ]</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.22em] text-[#F5F5F5]/80 uppercase">
            <span>ST. JOSEPH&apos;S UNIVERSITY</span>
            <span className="text-[#00E5FF]/60" aria-hidden="true">
              //
            </span>
            <span className="text-[#00E5FF]">B-BLOCK</span>
          </div>

          <h3 className="mt-2 font-display text-4xl tracking-[0.1em] text-[#F5F5F5] sm:text-5xl">
            PRATIBHA 2026
          </h3>

          <p className="mt-1 font-mono text-xs tracking-[0.2em] text-[#F5F5F5]/60 uppercase">
            Organised by Cybernetics Association
          </p>

          <p className="mt-5 font-mono text-xs tracking-[0.26em] text-[#FF2D95] uppercase">
            DESIGNED TO BE EXPERIENCED.
          </p>
        </div>

        {/* Right Back-To-Top Interaction */}
        <div className="flex flex-col items-start gap-4 md:items-end">
          <button
            type="button"
            onClick={scrollToTop}
            onMouseEnter={() => soundEngine.playHover()}
            className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-sm border border-white/15 bg-[#111111] px-5 py-2.5 font-mono text-xs tracking-[0.2em] text-[#F5F5F5] uppercase transition-all duration-300 hover:border-[#00E5FF] hover:text-[#00E5FF] hover:shadow-[0_0_24px_rgba(0,229,255,0.2)] cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </button>

          <p className="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase">
            PRATIBHA × CYBERNETICS // ALL THREE STAGES ACTIVE
          </p>
        </div>
      </div>
    </footer>
  );
};
