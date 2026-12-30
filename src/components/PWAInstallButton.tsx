import {useState} from 'react';
import {Download, MonitorDown, MoreVertical, Share, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {useLanguage} from '../i18n/LanguageContext';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export function PWAInstallButton({variant = 'compact'}: PWAInstallButtonProps) {
  const {t} = useLanguage();
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIosModal, setShowIosModal] = useState(false);
  const [showDesktopGuideModal, setShowDesktopGuideModal] = useState(false);

  if (variant === 'compact' && isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'unavailable') {
        if (isIOS) {
          setShowIosModal(true);
        } else {
          setShowDesktopGuideModal(true);
        }
      }
      return;
    }

    if (isIOS) {
      setShowIosModal(true);
      return;
    }

    setShowDesktopGuideModal(true);
  };

  const compactLabel = isIOS ? t('pwa.compactBtn') : t('pwa.desktopBtn');
  const cardTitle = isIOS ? t('pwa.cardTitle') : t('pwa.desktopCardTitle');
  const cardSubtitle = isIOS
    ? t('pwa.cardSubtitle')
    : t('pwa.desktopCardSubtitle');
  const cardButtonLabel = isIOS ? t('pwa.cardBtn') : t('pwa.desktopBtn');

  return (
    <>
      {variant === 'compact' ? (
        <button
          type="button"
          onClick={() => void handleClick()}
          title={compactLabel}
          aria-label={compactLabel}
          className="min-h-[34px] px-2 rounded-[8px] border border-[#D9B36A]/35 bg-[#182142] hover:bg-[#2A3560] text-[11px] font-medium text-[#D9B36A] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          {isIOS ? (
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <MonitorDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          )}
        </button>
      ) : (
        <div className="bg-[#182142] border border-[#D9B36A]/35 rounded-[12px] p-4 flex items-center justify-between gap-3 shadow-[0_2px_10px_rgba(2,6,20,0.03)]">
          <div className="min-w-0 space-y-0.5">
            <h3 className="font-serif text-[14px] font-semibold text-[#D9B36A]">
              {cardTitle}
            </h3>
            <p className="text-[11px] text-[#A9B2D0] leading-relaxed">
              {isInstalled ? t('pwa.desktopInstalledBadge') : cardSubtitle}
            </p>
          </div>
          {!isInstalled && (
            <button
              type="button"
              onClick={() => void handleClick()}
              className="min-h-[38px] px-3.5 rounded-[8px] bg-[#D9B36A] hover:bg-[#C7A055] text-[#1A1408] text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              {isIOS ? (
                <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <MonitorDown
                  className="w-3.5 h-3.5 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{cardButtonLabel}</span>
            </button>
          )}
        </div>
      )}

      {/* Desktop Visual Install Guide Modal (fallback when beforeinstallprompt is unavailable / already installed) */}
      {showDesktopGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('pwa.desktopModalTitle')}
          className="fixed inset-0 z-50 bg-[#D9B36A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[380px] bg-[#182142] border border-[#D9B36A]/35 rounded-[14px] p-5 shadow-[0_12px_36px_rgba(2,6,20,0.18)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <MonitorDown
                  className="w-4 h-4 text-[#D9B36A] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-[16px] font-semibold text-[#D9B36A] truncate">
                  {t('pwa.desktopModalTitle')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDesktopGuideModal(false)}
                aria-label={t('app.closeAlert')}
                className="min-w-[32px] min-h-[32px] rounded-lg flex items-center justify-center text-[#D9B36A] hover:bg-[#2A3560] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#F4EFE0]/85 leading-relaxed">
              {t('pwa.desktopModalIntro')}
            </p>

            {/* Visual Browser Address Bar Diagram */}
            <div className="bg-[#1C2547] border border-[#D9B36A]/25 rounded-[10px] p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 bg-[#182142]/85 border border-[#D9B36A]/25 rounded-[8px] px-2.5 py-1.5">
                <span className="text-[11px] text-[#A9B2D0] truncate">
                  https://paper-glimmer.vercel.app
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-[6px] bg-[#D9B36A] text-[#1A1408]"
                  >
                    <MonitorDown className="w-3.5 h-3.5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-[6px] border border-[#D9B36A]/30 bg-[#1C2547] text-[#D9B36A]"
                  >
                    <MoreVertical className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 text-[10px] text-[#D9B36A] font-medium px-0.5">
                <span>① {t('pwa.desktopBarHint')}</span>
                <span>② {t('pwa.desktopMenuHint')}</span>
              </div>
            </div>

            <ol className="space-y-2 text-xs text-[#F4EFE0]/85 leading-relaxed list-decimal list-inside bg-[#1C2547] border border-[#D9B36A]/20 rounded-[10px] p-3.5">
              <li>{t('pwa.desktopStep1')}</li>
              <li>{t('pwa.desktopStep2')}</li>
              <li>{t('pwa.desktopStep3')}</li>
            </ol>

            <button
              type="button"
              onClick={() => setShowDesktopGuideModal(false)}
              className="w-full min-h-[40px] rounded-[8px] bg-[#D9B36A] hover:bg-[#C7A055] text-[#1A1408] text-xs font-medium cursor-pointer transition-colors"
            >
              {t('pwa.desktopGotIt')}
            </button>
          </div>
        </div>
      )}

      {/* iOS Safari Add to Home Screen Modal */}
      {showIosModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('pwa.iosTitle')}
          className="fixed inset-0 z-50 bg-[#D9B36A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[360px] bg-[#182142] border border-[#D9B36A]/35 rounded-[14px] p-5 shadow-[0_12px_36px_rgba(2,6,20,0.16)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-[16px] font-semibold text-[#D9B36A]">
                {t('pwa.iosTitle')}
              </h3>
              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                aria-label={t('app.closeAlert')}
                className="min-w-[32px] min-h-[32px] rounded-lg flex items-center justify-center text-[#D9B36A] hover:bg-[#2A3560] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-2 text-xs text-[#F4EFE0]/85 leading-relaxed list-decimal list-inside bg-[#1C2547] border border-[#D9B36A]/20 rounded-[10px] p-3.5">
              <li>
                {t('iosGuide.step1Pre')}
                <strong className="font-medium text-[#F4EFE0]">
                  {t('iosGuide.step1Safari')}
                </strong>
                {t('iosGuide.step1Mid')}paper-glimmer.vercel.app
              </li>
              <li>
                {t('iosGuide.step2Pre')}
                <strong className="font-medium text-[#F4EFE0] inline-flex items-center gap-0.5">
                  <Share className="w-3 h-3 inline" aria-hidden="true" />
                  {t('iosGuide.step2Share')}
                </strong>
                {t('iosGuide.step2Post')}
              </li>
              <li>
                {t('iosGuide.step3Pre')}
                <strong className="font-medium text-[#F4EFE0]">
                  {t('iosGuide.step3AddHome')}
                </strong>
                {t('iosGuide.step3Mid')}
                <strong className="font-medium text-[#F4EFE0]">
                  {t('iosGuide.step3Add')}
                </strong>
                {t('iosGuide.step3Post')}
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIosModal(false)}
              className="w-full min-h-[40px] rounded-[8px] bg-[#D9B36A] hover:bg-[#C7A055] text-[#1A1408] text-xs font-medium cursor-pointer transition-colors"
            >
              {t('pwa.iosGotIt')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
