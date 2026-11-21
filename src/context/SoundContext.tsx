import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { SOUNDS } from './soundConstants';

export type SoundKey = keyof typeof SOUNDS;

interface PlayOptions {
  volume?: number;
  force?: boolean;
}

interface SoundContextProps {
  isSoundEnabled: boolean;
  toggleSound: () => void;
  playSound: (key: SoundKey, options?: PlayOptions) => void;
  getAudio: (key: SoundKey) => HTMLAudioElement | undefined;
  createAudioInstance: (key: SoundKey) => HTMLAudioElement | undefined;
}

const SoundContext = createContext<SoundContextProps | undefined>(undefined);

export const SoundProvider = ({ children }: { children: ReactNode }) => {
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const audioCacheRef = useRef<Partial<Record<SoundKey, HTMLAudioElement>>>({});
  const clonedAudiosRef = useRef<Set<HTMLAudioElement>>(new Set());

  useEffect(() => {
    const cache = audioCacheRef.current;

    (Object.keys(SOUNDS) as SoundKey[]).forEach((key) => {
      if (!cache[key]) {
        const audio = new Audio(SOUNDS[key]);
        audio.preload = 'auto';
        audio.load();
        cache[key] = audio;
      }
    });
  }, []);

  useEffect(() => {
    if (!isSoundEnabled) {
      (Object.entries(audioCacheRef.current) as [SoundKey, HTMLAudioElement][]).forEach(
        ([key, audio]) => {
          if (key !== 'speakerOff') {
            audio.pause();
            audio.currentTime = 0;
          }
        }
      );

      clonedAudiosRef.current.forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });
    }
  }, [isSoundEnabled]);

  const createAudioInstance = useCallback((key: SoundKey) => {
    const baseAudio = audioCacheRef.current[key];
    if (!baseAudio) return undefined;

    const clone = baseAudio.cloneNode() as HTMLAudioElement;
    clonedAudiosRef.current.add(clone);
    return clone;
  }, []);

  const toggleSound = () => {
    setIsSoundEnabled((prev) => !prev);
  };

  const playSound = useCallback(
    (key: SoundKey, options?: PlayOptions) => {
      if (!isSoundEnabled && !options?.force) return;

      const audio = audioCacheRef.current[key];
      if (!audio) return;

      audio.currentTime = 0;
      audio.volume = options?.volume ?? 0.7;
      audio.play().catch((err) => console.log('Audio play blocked:', err));
    },
    [isSoundEnabled]
  );

  const getAudio = useCallback((key: SoundKey) => {
    return audioCacheRef.current[key];
  }, []);

  return (
    <SoundContext.Provider
      value={{ isSoundEnabled, toggleSound, playSound, getAudio, createAudioInstance }}
    >
      {children}
    </SoundContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSound = () => {
  const context = useContext(SoundContext);

  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }

  return context;
};
