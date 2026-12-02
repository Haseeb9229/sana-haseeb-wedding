import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';
import { assetUrl } from '@/utils/assetUrl';

interface MusicPlayerProps {
  /** Becomes true after the guest opens the invitation (first interaction). */
  canStart: boolean;
}

export function MusicPlayer({ canStart }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const attemptedAutoplay = useRef(false);

  useEffect(() => {
    if (!weddingConfig.music.enabled) return;

    const audio = new Audio();
    audio.src = assetUrl(weddingConfig.music.src);
    audio.loop = weddingConfig.music.loop;
    audio.volume = weddingConfig.music.volume;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onError = () => setAvailable(false);
    const onPlaying = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('error', onError);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.pause();
      audio.removeEventListener('error', onError);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!canStart || !available || attemptedAutoplay.current) return;
    attemptedAutoplay.current = true;

    const audio = audioRef.current;
    if (!audio) return;

    // Opening the invitation counts as a user gesture — start music.
    void audio.play().catch(() => {
      setIsPlaying(false);
    });
  }, [canStart, available]);

  if (!weddingConfig.music.enabled || !available) {
    return null;
  }

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="glass fixed bottom-5 right-5 z-40 flex items-center gap-2 px-3.5 py-2.5 text-emerald transition hover:border-emerald/30"
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      title={isPlaying ? 'Pause music' : 'Play music'}
    >
      <Volume2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
      {isPlaying ? (
        <Pause className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Play className="h-4 w-4" aria-hidden="true" />
      )}
      <span className="label-caps text-[0.58rem]">
        {isPlaying ? 'Pause' : 'Music'}
      </span>
    </button>
  );
}
