import {FormEvent, useState} from 'react';
import {AlertTriangle, ShieldBan, X} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import type {TranslationKey} from '../i18n/translations';
import {SafetyTarget} from '../types/diary';

interface SafetyModalsProps {
  reportTarget: SafetyTarget | null;
  blockTarget: SafetyTarget | null;
  onCloseReport: () => void;
  onSubmitReport: (reason: string, details: string) => void;
  onCloseBlock: () => void;
  onConfirmBlock: () => void;
}

const REPORT_REASON_KEYS: readonly TranslationKey[] = [
  'safety.reason1',
  'safety.reason2',
  'safety.reason3',
  'safety.reason4',
] as const;

export function SafetyModals({
  reportTarget,
  blockTarget,
  onCloseReport,
  onSubmitReport,
  onCloseBlock,
  onConfirmBlock,
}: SafetyModalsProps) {
  const {t} = useLanguage();
  const [reasonKey, setReasonKey] = useState<TranslationKey>(
    REPORT_REASON_KEYS[0],
  );
  const [details, setDetails] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitReport(t(reasonKey), details.trim());
    setReasonKey(REPORT_REASON_KEYS[0]);
    setDetails('');
  };

  return (
    <>
      {reportTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
          className="fixed inset-0 z-50 bg-[#D9B36A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[400px] bg-[#1C2547] border border-[#33406E] rounded-[14px] p-5 shadow-[0_14px_40px_rgba(2,6,20,0.18)] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#E08A6D] shrink-0" />
                <h2
                  id="report-modal-title"
                  className="font-serif text-[16px] font-semibold text-[#F4EFE0]"
                >
                  {t('safety.reportTitle', {name: reportTarget.targetName})}
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseReport}
                aria-label={t('safety.closeReportAria')}
                className="min-w-[30px] min-h-[30px] rounded-[6px] flex items-center justify-center text-[#A9B2D0] hover:text-[#F4EFE0] hover:bg-[#202A4E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <span className="block text-xs text-[#A9B2D0]">
                  {t('safety.reportReasonLabel')}
                </span>
                {REPORT_REASON_KEYS.map((optionKey) => (
                  <label
                    key={optionKey}
                    className="flex items-center gap-2 text-xs text-[#F4EFE0] py-1 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="report-reason"
                      value={optionKey}
                      checked={reasonKey === optionKey}
                      onChange={() => setReasonKey(optionKey)}
                      className="accent-[#E08A6D]"
                    />
                    <span>{t(optionKey)}</span>
                  </label>
                ))}
              </div>

              <div>
                <label
                  htmlFor="report-details"
                  className="block text-xs text-[#A9B2D0] mb-1"
                >
                  {t('safety.reportDetailsLabel')}
                </label>
                <textarea
                  id="report-details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={3}
                  placeholder={t('safety.reportDetailsPlaceholder')}
                  className="w-full rounded-[8px] border border-[#33406E] bg-[#101935]/60 px-3 py-2 text-xs text-[#F4EFE0] placeholder:text-[#8B95B8] resize-none focus:outline-none focus:border-[#E08A6D]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onCloseReport}
                  className="min-h-[38px] px-4 rounded-[8px] border border-[#33406E] bg-[#1C2547] hover:bg-[#202A4E] text-xs font-medium text-[#A9B2D0] cursor-pointer"
                >
                  {t('card.cancel')}
                </button>
                <button
                  type="submit"
                  className="min-h-[38px] px-4 rounded-[8px] bg-[#E08A6D] hover:bg-[#C96F52] text-[#1A1408] text-xs font-medium cursor-pointer"
                >
                  {t('safety.submitReport')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {blockTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="block-modal-title"
          className="fixed inset-0 z-50 bg-[#D9B36A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[380px] bg-[#1C2547] border border-[#33406E] rounded-[14px] p-5 shadow-[0_14px_40px_rgba(2,6,20,0.18)] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldBan className="w-4 h-4 text-[#E08A6D] shrink-0" />
                <h2
                  id="block-modal-title"
                  className="font-serif text-[16px] font-semibold text-[#F4EFE0]"
                >
                  {t('safety.blockTitle', {name: blockTarget.targetName})}
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseBlock}
                aria-label={t('safety.closeBlockAria')}
                className="min-w-[30px] min-h-[30px] rounded-[6px] flex items-center justify-center text-[#A9B2D0] hover:text-[#F4EFE0] hover:bg-[#202A4E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#A9B2D0] leading-relaxed">
              {t('safety.blockDesc')}
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onCloseBlock}
                className="min-h-[38px] px-4 rounded-[8px] border border-[#33406E] bg-[#1C2547] hover:bg-[#202A4E] text-xs font-medium text-[#A9B2D0] cursor-pointer"
              >
                {t('card.cancel')}
              </button>
              <button
                type="button"
                onClick={onConfirmBlock}
                className="min-h-[38px] px-4 rounded-[8px] bg-[#E08A6D] hover:bg-[#C96F52] text-[#1A1408] text-xs font-medium cursor-pointer"
              >
                {t('safety.confirmBlock')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
