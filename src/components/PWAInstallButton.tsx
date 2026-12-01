import {useState} from 'react';
import {Download, Share, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {useLanguage} from '../i18n/LanguageContext';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export function PWAInstallButton({variant = 'compact'}: PWAInstallButtonProps) {
  const {t} = useLanguage();
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIosModal, setShowIosModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIosModal(true);
    }
  };

  return (
    <>
      {variant === 'compact' ? (
        <button
          type="button"
          onClick={() => void handleClick()}
          className="min-h-[34px] px-2 rounded-[8px] border border-[#4A5D4E]/35 bg-[#EFECE2] hover:bg-[#E5E0D3] text-[11px] font-medium text-[#4A5D4E] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <Download className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span className="hidden min-[400px]:inline">
            {t('pwa.compactBtn')}
          </span>
        </button>
      ) : (
        <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-4 flex items-center justify-between gap-3 shadow-[0_2px_10px_rgba(44,42,41,0.03)]">
          <div className="min-w-0 space-y-0.5">
            <h3 className="font-serif text-[14px] font-semibold text-[#2C2A29]">
              {t('pwa.cardTitle')}
            </h3>
            <p className="text-[11px] text-[#7A756E] leading-relaxed">
              {t('pwa.cardSubtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleClick()}
            className="min-h-[38px] px-3.5 rounded-[8px] bg-[#5C6B54] hover:bg-[#4D5B46] text-[#FFFDF9] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {t('pwa.cardBtn')}
          </button>
        </div>
      )}

      {showIosModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('pwa.iosTitle')}
          className="fixed inset-0 z-50 bg-[#2C2A29]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[360px] bg-[#FFFDF9] border border-[#E6E1D6] rounded-[14px] p-5 shadow-[0_12px_36px_rgba(44,42,41,0.16)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
                {t('pwa.iosTitle')}
              </h3>
              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                aria-label={t('app.closeAlert')}
                className="min-w-[32px] min-h-[32px] rounded-lg flex items-center justify-center text-[#7A756E] hover:text-[#2C2A29] hover:bg-[#F2ECE0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-2 text-xs text-[#7A756E] leading-relaxed list-decimal list-inside">
              <li>
                {t('iosGuide.step1Pre')}
                <strong className="font-medium text-[#2C2A29]">
                  {t('iosGuide.step1Safari')}
                </strong>
                {t('iosGuide.step1Mid')}paper-glimmer.vercel.app
              </li>
              <li>
                {t('iosGuide.step2Pre')}
                <strong className="font-medium text-[#2C2A29] inline-flex items-center gap-0.5">
                  <Share className="w-3 h-3 inline" aria-hidden="true" />
                  {t('iosGuide.step2Share')}
                </strong>
                {t('iosGuide.step2Post')}
              </li>
              <li>
                {t('iosGuide.step3Pre')}
                <strong className="font-medium text-[#2C2A29]">
                  {t('iosGuide.step3AddHome')}
                </strong>
                {t('iosGuide.step3Mid')}
                <strong className="font-medium text-[#2C2A29]">
                  {t('iosGuide.step3Add')}
                </strong>
                {t('iosGuide.step3Post')}
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIosModal(false)}
              className="w-full min-h-[40px] rounded-[8px] bg-[#5C6B54] hover:bg-[#4D5B46] text-[#FFFDF9] text-xs font-medium cursor-pointer transition-colors"
            >
              {t('pwa.iosGotIt')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
