import { useCallback, useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';

export const useAudio = (src?: string) => {
  const howlRef = useRef<Howl | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (!src) return;
    const howl = new Howl({
      src: [src],
      loop: true,
      volume: 0.4,
      html5: true,
      onplay: () => setIsPlaying(true),
      onpause: () => setIsPlaying(false),
      onstop: () => setIsPlaying(false),
    });
    howlRef.current = howl;
    return () => {
      howl.unload();
    };
  }, [src]);

  const handlePlay = useCallback(() => {
    const howl = howlRef.current;
    if (!howl || howl.playing()) return;
    howl.play();
  }, []);

  const handleToggle = useCallback(() => {
    const howl = howlRef.current;
    if (!howl) return;
    if (howl.playing()) {
      howl.pause();
    } else {
      howl.play();
    }
  }, []);

  const handleMuteToggle = useCallback(() => {
    const howl = howlRef.current;
    if (!howl) return;
    const next = !isMuted;
    howl.mute(next);
    setIsMuted(next);
  }, [isMuted]);

  const playOnce = useCallback((url: string) => {
    const sound = new Howl({ src: [url], volume: 0.6 });
    sound.play();
  }, []);

  return { isPlaying, isMuted, handlePlay, handleToggle, handleMuteToggle, playOnce };
};
