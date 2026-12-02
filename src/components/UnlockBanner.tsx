import {HeartHandshake, X} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';

interface UnlockBannerProps {
  partnerName: string | null;
  onDismiss: () => void;
  onGoToChat: () => void;
}

export function UnlockBanner({
  partnerName,
  onDismiss,
  onGoToChat,
}: UnlockBannerProps) {
  const {t} = useLanguage();
  if (!partnerName) return null;

  const displayName =
    partnerName === '匿名筆友' ? t('app.anonymousPenpal') : partnerName;

  return (
    <div
      role="status"
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-[448px] bg-[#FFFDF9] border border-[#9E4737]/40 rounded-[12px] p-3.5 shadow-[0_8px_28px_rgba(44,42,41,0.14)] flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-9 h-9 rounded-full bg-[#9E4737]/10 text-[#9E4737] flex items-center justify-center shrink-0">
          <HeartHandshake className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#2C2A29] truncate">
            {t('unlockBanner.title', {name: displayName})}
          </p>
          <p className="text-[11px] text-[#7A756E] truncate">
            {t('unlockBanner.subtitle')}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onGoToChat}
          className="min-h-[34px] px-3 rounded-[8px] bg-[#9E4737] hover:bg-[#8A3B2D] text-[#FFFDF9] text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
        >
          {t('unlockBanner.goChat')}
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t('app.closeAlert')}
          className="min-w-[30px] min-h-[30px] rounded-[6px] flex items-center justify-center text-[#7A756E] hover:text-[#2C2A29] hover:bg-[#F2ECE0] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
