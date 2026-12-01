import {useEffect, useRef, useState} from 'react';
import {Feather, X} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';

interface WelcomeHintCardProps {
  isOpen: boolean;
  onDismiss: () => void;
  onStartWriting: () => void;
}

export function WelcomeHintCard({
  isOpen,
  onDismiss,
  onStartWriting,
}: WelcomeHintCardProps) {
  const {t} = useLanguage();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (cardRef.current && target && !cardRef.current.contains(target)) {
        onDismiss();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onDismiss();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onDismiss]);

  if (!isOpen) {
    return null;
  }

  return (
    <aside
      ref={cardRef}
      role="region"
      aria-label={t('welcome.ariaLabel')}
      className="fixed bottom-[76px] left-1/2 -translate-x-1/2 z-30 w-[calc(100%-32px)] max-w-[448px] bg-[#EFECE2] border border-[#4A5D4E]/45 rounded-[12px] p-4 shadow-[0_8px_28px_rgba(44,42,41,0.12)] transition-opacity duration-150"
    >
      <div className="flex items-start gap-3">
        {!imgFailed ? (
          <img
            src="/prince-icon.png"
            alt={t('companion.prince.name')}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-10 h-10 rounded-[8px] border border-[#4A5D4E]/25 bg-[#FFFDF9] object-cover shrink-0 mt-0.5"
          />
        ) : (
          <div className="w-10 h-10 rounded-[8px] border border-[#4A5D4E]/25 bg-[#FFFDF9] text-[#4A5D4E] flex items-center justify-center shrink-0 mt-0.5">
            <Feather className="w-4 h-4" aria-hidden="true" />
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-serif text-[15px] font-semibold text-[#4A5D4E] leading-snug">
              {t('welcome.title')}
            </h2>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={t('app.closeAlert')}
              className="-mt-1.5 -mr-1.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-[8px] text-[#4A5D4E]/75 hover:text-[#4A5D4E] hover:bg-[#4A5D4E]/10 transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#4A5D4E]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-[13px] text-[#2C2A29] leading-relaxed">
            {t('welcome.body')}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onDismiss}
          className="min-h-[44px] px-4 rounded-[8px] border border-[#4A5D4E]/35 bg-[#FFFDF9] hover:bg-[#F9F7F2] text-xs font-medium text-[#4A5D4E] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#4A5D4E]"
        >
          {t('welcome.dismissBtn')}
        </button>
        <button
          type="button"
          onClick={onStartWriting}
          className="min-h-[44px] px-4 rounded-[8px] bg-[#4A5D4E] hover:bg-[#3C4D3F] text-xs font-medium text-[#FFFDF9] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#4A5D4E]"
        >
          {t('welcome.startWriteBtn')}
        </button>
      </div>
    </aside>
  );
}
