import {Download} from 'lucide-react';
import {ANDROID_APK_DOWNLOAD_URL} from '../data/diaryConstants';
import {useLanguage} from '../i18n/LanguageContext';

interface AndroidApkDownloadButtonProps {
  variant?: 'footer' | 'card';
}

export function AndroidApkDownloadButton({
  variant = 'footer',
}: AndroidApkDownloadButtonProps) {
  const {t} = useLanguage();

  if (variant === 'card') {
    return (
      <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-4 space-y-2 shadow-[0_2px_10px_rgba(44,42,41,0.03)]">
        <a
          href={ANDROID_APK_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="w-full min-h-[42px] px-4 rounded-[8px] border border-[#4A5D4E]/35 bg-[#EFECE2] hover:bg-[#E5E0D3] text-[#4A5D4E] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t('apk.buttonLabel')}</span>
        </a>
        <p className="text-[11px] text-[#7A756E] leading-relaxed text-center">
          {t('apk.helperText')}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1.5 text-center">
      <a
        href={ANDROID_APK_DOWNLOAD_URL}
        target="_blank"
        rel="noopener noreferrer"
        download
        className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 rounded-[8px] border border-[#4A5D4E]/30 bg-[#EFECE2] hover:bg-[#E5E0D3] text-[12px] font-medium text-[#4A5D4E] transition-colors"
      >
        <span>{t('apk.buttonLabel')}</span>
      </a>
      <p className="text-[11px] text-[#7A756E] leading-relaxed">
        {t('apk.helperText')}
      </p>
    </div>
  );
}
