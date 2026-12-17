import {ArrowLeft} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
}

export function PrivacyPolicyPage({onBackHome}: PrivacyPolicyPageProps) {
  const {t} = useLanguage();

  return (
    <div className="min-h-screen desktop-backdrop">
      <div className="max-w-[480px] mx-auto min-h-screen bg-[#F9F7F2] sm:border-x sm:border-[#E6E1D6] sm:shadow-[0_12px_48px_rgba(44,42,41,0.16)] flex flex-col">
        <header className="sticky top-0 z-30 h-[56px] bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#E6E1D6] px-4 flex items-center gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[38px] px-2.5 -ml-2 rounded-[8px] inline-flex items-center gap-1.5 text-xs font-medium text-[#5C6B54] hover:text-[#2C2A29] hover:bg-[#EFECE2] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('privacy.backHome')}</span>
          </button>
          <h1 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
            {t('privacy.title')}
          </h1>
        </header>

        <main className="flex-1 px-5 py-6 space-y-5 text-[13px] text-[#2C2A29]/90 leading-[1.85]">
          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              {t('privacy.s1Title')}
            </h2>
            <p className="text-[#7A756E]">{t('privacy.s1Body')}</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              {t('privacy.s2Title')}
            </h2>
            <p className="text-[#7A756E]">{t('privacy.s2Body')}</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              {t('privacy.s3Title')}
            </h2>
            <p className="text-[#7A756E]">{t('privacy.s3Body')}</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              {t('privacy.s4Title')}
            </h2>
            <p className="text-[#7A756E]">{t('privacy.s4Body')}</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              {t('privacy.s5Title')}
            </h2>
            <p className="text-[#7A756E]">{t('privacy.s5Body')}</p>
          </section>
        </main>
      </div>
    </div>
  );
}
