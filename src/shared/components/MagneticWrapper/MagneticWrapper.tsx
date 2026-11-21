import { useRef, useEffect, type ReactNode } from 'react';
import { useSound } from '../../../context/SoundContext';

export const MagneticWrapper = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { isSoundEnabled, getAudio, playSound } = useSound();

  const onMouseEnter = () => {
    if (
      window.innerWidth <= 1024 ||
      window.matchMedia('(hover: none)').matches ||
      'ontouchstart' in window
    ) {
      return;
    }

    if (!isSoundEnabled) return;

    const magnetAudio = getAudio('magnetism');
    if (magnetAudio) {
      magnetAudio.loop = true;
      magnetAudio.volume = 0.5;
      magnetAudio.currentTime = 0;
      magnetAudio.play().catch(console.error);
    }
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (window.innerWidth <= 1024 || window.matchMedia('(hover: none)').matches) return;
    if (!ref.current) return;

    const element = ref.current.getBoundingClientRect();
    const centerX = element.left + element.width / 2;
    const centerY = element.top + element.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    ref.current.style.transform = `translate(${distanceX * 0.2}px, ${distanceY * 0.2}px)`;
  };

  const onMouseLeave = () => {
    if (window.innerWidth <= 1024 || window.matchMedia('(hover: none)').matches) return;
    if (ref.current) ref.current.style.transform = '';

    const magnetAudio = getAudio('magnetism');
    if (magnetAudio) {
      magnetAudio.pause();
      magnetAudio.currentTime = 0;
    }

    playSound('magnetismEnding', { volume: 0.5 });
  };

  useEffect(() => {
    return () => {
      const magnetAudio = getAudio('magnetism');
      if (magnetAudio) {
        magnetAudio.pause();
        magnetAudio.currentTime = 0;
      }
    };
  }, [getAudio]);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseEnter={onMouseEnter}
      style={{
        display: 'inline-block',
        padding: '30px',
        margin: '-30px',
        transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      }}
    >
      {children}
    </div>
  );
};