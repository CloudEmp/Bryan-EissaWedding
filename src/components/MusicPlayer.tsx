import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import bgMusic from '../assets/wedding-song.mp3';

interface MusicPlayerProps {
  shouldPlay: boolean;
  fadeOut: boolean;
}

export default function MusicPlayer({ shouldPlay, fadeOut }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let interval: number;

    const fadeAudio = (targetVolume: number, pauseAtEnd: boolean) => {
      clearInterval(interval);
      if (!audio.paused && pauseAtEnd && audio.volume === 0) {
         audio.pause();
         return;
      } else if (audio.paused && !pauseAtEnd) {
         audio.play().catch(() => setIsMuted(true));
      }

      interval = window.setInterval(() => {
        let vol = audio.volume;
        if (vol < targetVolume) {
          vol = Math.min(vol + 0.05, targetVolume);
          audio.volume = vol;
        } else if (vol > targetVolume) {
          vol = Math.max(vol - 0.05, targetVolume);
          audio.volume = vol;
        } else {
          if (pauseAtEnd) audio.pause();
          clearInterval(interval);
        }
      }, 200);
    };

    if (shouldPlay && !isMuted) {
      if (fadeOut) {
        fadeAudio(0, true);
      } else {
        fadeAudio(0.3, false); // 0.3 for background max volume
      }
    } else {
      fadeAudio(0, true);
    }

    return () => clearInterval(interval);
  }, [shouldPlay, fadeOut, isMuted]);

  return (
    <>
      <audio 
        ref={audioRef} 
        loop 
        preload="auto"
        onError={(e) => {
          console.error("Audio failed to load", e);
          setHasError(true);
        }}
      >
        {/* Locally uploaded acoustic piano */}
        <source src={bgMusic} type="audio/mpeg" />
      </audio>
      
      {shouldPlay && !hasError && (
        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => setIsMuted(!isMuted)}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full glass-panel text-black/50 hover:text-[var(--color-gold)] hover:border-[var(--color-gold)] transition-all duration-300"
          aria-label={isMuted ? "Unmute music" : "Mute music"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </motion.button>
      )}
    </>
  );
}
