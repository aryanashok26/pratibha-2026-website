import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { PratibhaEvent } from './data/events';
import { SoundProvider } from './components/SoundController';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { IntroSequence } from './components/IntroSequence';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventSection } from './components/EventSection';
import { EventDetails } from './components/EventDetails';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<PratibhaEvent | null>(
    null
  );
  const [, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <div className="relative min-h-screen overflow-x-hidden bg-[#080808] text-[#F5F5F5]">
          <IntroSequence onComplete={handleIntroComplete} />
          <AmbientBackdrop />
          <Navbar onNavigate={() => setSelectedEvent(null)} />

          <main className="relative z-10">
            <Hero />
            <EventSection onSelectEvent={setSelectedEvent} />
            <AboutSection />
          </main>

          <Footer />

          <EventDetails
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        </div>
      </SoundProvider>
    </MotionConfig>
  );
};

export default App;
