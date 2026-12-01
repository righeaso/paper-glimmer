import {useState} from 'react';
import {ChevronDown, ChevronUp, Share} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';

interface IOSPwaGuideProps {
  variant?: 'footer' | 'card';
}

export function IOSPwaGuide({variant = 'footer'}: IOSPwaGuideProps) {
  const {t} = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={
        variant === 'card'
          ? 'bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-4 shadow-[0_2px_10px_rgba(44,42,41,0.03)]'
          : 'max-w-[380px] mx-auto bg-[#FFFDF9]/80 border border-[#E6E1D6] rounded-[10px] px-3.5 py-2.5 text-left'
      }
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-2 text-[11px] text-[#5C6B54] font-medium cursor-pointer"
      >
        <span className="truncate">{t('iosGuide.title')}</span>
        <span className="inline-flex items-center gap-0.5 shrink-0 text-[#7A756E]">
          <span>{isOpen ? t('iosGuide.collapse') : t('iosGuide.expand')}</span>
          {isOpen ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <ol className="mt-2.5 pt-2.5 border-t border-[#E6E1D6]/70 space-y-1.5 text-[11px] text-[#7A756E] leading-relaxed list-decimal list-inside">
          <li>
            {t('iosGuide.step1Pre')}
            <strong className="font-medium text-[#2C2A29]">
              {t('iosGuide.step1Safari')}
            </strong>
            {t('iosGuide.step1Mid')}
            <span className="text-[#4A5D4E] font-medium">
              paper-glimmer.vercel.app
            </span>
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
      )}
    </div>
  );
}
