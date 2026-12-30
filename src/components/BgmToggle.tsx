import {useEffect, useRef, useState} from 'react';
import {Volume2, VolumeX} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';

const BGM_SRC = '/audio/bgm-quiet.mp3';
const BGM_VOLUME = 0.3;

export function BgmToggle() {
  const {t} = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = '';
        audioRef.current = null;
      }
    };
  }, []);

  const getOrCreateAudio = (): HTMLAudioElement => {
    if (audioRef.current && !audioRef.current.error) {
      return audioRef.current;
    }
    const audio = new Audio(BGM_SRC);
    audio.loop = true;
    audio.volume = BGM_VOLUME;
    audio.preload = 'none';
    audio.addEventListener('error', () => {
      setIsPlaying(false);
      setIsUnavailable(true);
    });
    audioRef.current = audio;
    return audio;
  };

  const handleToggle = async () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    setIsUnavailable(false);
    const audio = getOrCreateAudio();
    audio.loop = true;
    audio.volume = BGM_VOLUME;

    try {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setIsUnavailable(true);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleToggle()}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? t('bgm.ariaOn') : t('bgm.ariaOff')}
      title={
        isUnavailable
          ? t('bgm.unavailable')
          : isPlaying
            ? t('bgm.ariaOn')
            : t('bgm.ariaOff')
      }
      className={`min-h-[34px] px-2 rounded-[8px] border text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
        isPlaying
          ? 'bg-[#D9B36A] border-[#D9B36A] text-[#1A1408] hover:bg-[#C7A055]'
          : 'bg-[#182142] border-[#D9B36A]/35 text-[#D9B36A] hover:bg-[#2A3560]'
      }`}
    >
      {isPlaying ? (
        <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{isPlaying ? t('bgm.on') : t('bgm.off')}</span>
    </button>
  );
}
