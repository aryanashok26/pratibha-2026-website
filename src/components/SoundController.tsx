import React, { createContext, useContext, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface SoundContextValue {
  soundEnabled: boolean;
  audioUnlocked: boolean;
  toggleSound: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: false,
  audioUnlocked: false,
  toggleSound: () => {},
});

export const useSound = () => useContext(SoundContext);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    soundEngine.isEnabled()
  );
  const [audioUnlocked, setAudioUnlocked] = useState<boolean>(() =>
    soundEngine.isUnlocked()
  );

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe((next) => {
      setSoundEnabled(next);
      setAudioUnlocked(soundEngine.isUnlocked());
    });

    // Unlock Web Audio only after an explicit user interaction (never on load)
    const handleFirstGesture = () => {
      soundEngine.unlockFromGesture();
      setAudioUnlocked(soundEngine.isUnlocked());
    };

    window.addEventListener('pointerdown', handleFirstGesture, {
      once: true,
      passive: true,
    });
    window.addEventListener('keydown', handleFirstGesture, {
      once: true,
      passive: true,
    });

    return () => {
      unsubscribe();
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const toggleSound = () => {
    soundEngine.unlockFromGesture();
    const next = soundEngine.toggle();
    setSoundEnabled(next);
    setAudioUnlocked(soundEngine.isUnlocked());
  };

  return (
    <SoundContext.Provider
      value={{ soundEnabled, audioUnlocked, toggleSound }}
    >
      {children}
    </SoundContext.Provider>
  );
};

interface SoundToggleButtonProps {
  className?: string;
}

export const SoundController: React.FC<SoundToggleButtonProps> = ({
  className = '',
}) => {
  const { soundEnabled, toggleSound } = useSound();

  return (
    <button
      type="button"
      onClick={toggleSound}
      onMouseEnter={() => soundEngine.playHover()}
      aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
      aria-pressed={soundEnabled}
      className={`group relative inline-flex items-center gap-2 rounded-sm border px-3 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer min-h-[40px] ${
        soundEnabled
          ? 'border-[#00E5FF]/50 bg-[#00E5FF]/10 text-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.18)] hover:border-[#00E5FF] hover:bg-[#00E5FF]/15'
          : 'border-white/15 bg-white/[0.03] text-[#F5F5F5]/60 hover:border-white/35 hover:text-[#F5F5F5]'
      } ${className}`}
    >
      {soundEnabled ? (
        <Volume2 className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 shrink-0" />
      )}
      <span>{soundEnabled ? 'SOUND ON' : 'SOUND OFF'}</span>
      <span className="flex items-end gap-[2px] h-2.5 ml-0.5" aria-hidden="true">
        <span
          className={`w-[2px] rounded-full transition-all duration-300 ${
            soundEnabled
              ? 'h-2.5 bg-[#00E5FF] animate-pulse'
              : 'h-1 bg-white/30'
          }`}
        />
        <span
          className={`w-[2px] rounded-full transition-all duration-300 ${
            soundEnabled
              ? 'h-1.5 bg-[#00E5FF] animate-pulse [animation-delay:150ms]'
              : 'h-1 bg-white/30'
          }`}
        />
        <span
          className={`w-[2px] rounded-full transition-all duration-300 ${
            soundEnabled
              ? 'h-2 bg-[#00E5FF] animate-pulse [animation-delay:300ms]'
              : 'h-1 bg-white/30'
          }`}
        />
      </span>
    </button>
  );
};
