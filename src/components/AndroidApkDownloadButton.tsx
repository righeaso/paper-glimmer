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
      <div className="bg-[#1C2547] border border-[#33406E] rounded-[12px] p-4 space-y-2 shadow-[0_2px_10px_rgba(2,6,20,0.03)]">
        <a
          href={ANDROID_APK_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="w-full min-h-[42px] px-4 rounded-[8px] border border-[#D9B36A]/35 bg-[#182142] hover:bg-[#2A3560] text-[#D9B36A] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t('apk.buttonLabel')}</span>
        </a>
        <p className="text-[11px] text-[#A9B2D0] leading-relaxed text-center">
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
        className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 rounded-[8px] border border-[#D9B36A]/30 bg-[#182142] hover:bg-[#2A3560] text-[12px] font-medium text-[#D9B36A] transition-colors"
      >
        <span>{t('apk.buttonLabel')}</span>
      </a>
      <p className="text-[11px] text-[#A9B2D0] leading-relaxed">
        {t('apk.helperText')}
      </p>
    </div>
  );
}
