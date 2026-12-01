import {useEffect, useState} from 'react';
import {Flower2, Lock, Sparkles} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import type {TranslationKey} from '../i18n/translations';

type CompanionId = 'prince' | 'rose' | 'fox';
type StageNumber = 1 | 2 | 3;

interface GlimmerCompanionCardProps {
  writingDays: number;
  isGuest: boolean;
  onOpenSignIn?: () => void;
}

const COMPANION_STORAGE_KEY = 'pg_companion';
const COMPANIONS: readonly CompanionId[] = ['prince', 'rose', 'fox'] as const;
const STAGES: readonly StageNumber[] = [1, 2, 3] as const;

function getInitialCompanion(): CompanionId {
  if (typeof window === 'undefined') return 'prince';
  try {
    const saved = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (saved === 'prince' || saved === 'rose' || saved === 'fox') {
      return saved;
    }
  } catch {
    // Ignore storage read error
  }
  return 'prince';
}

function resolveUnlockedStage(writingDays: number): StageNumber {
  if (writingDays >= 7) return 3;
  if (writingDays >= 3) return 2;
  return 1;
}

function FoxMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-[#9E4737]"
      aria-hidden="true"
    >
      <path d="M4 5l4 4h8l4-4v8l-8 7-8-7V5z" />
      <path d="M9.5 12.5h.01" />
      <path d="M14.5 12.5h.01" />
    </svg>
  );
}

export function GlimmerCompanionCard({
  writingDays,
  isGuest,
  onOpenSignIn,
}: GlimmerCompanionCardProps) {
  const {t} = useLanguage();
  const unlockedStage = resolveUnlockedStage(writingDays);
  const [selectedCompanion, setSelectedCompanion] =
    useState<CompanionId>(getInitialCompanion);
  const [viewedStage, setViewedStage] = useState<StageNumber>(unlockedStage);

  useEffect(() => {
    setViewedStage(unlockedStage);
  }, [unlockedStage]);

  const handleSelectCompanion = (id: CompanionId) => {
    setSelectedCompanion(id);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(COMPANION_STORAGE_KEY, id);
      } catch {
        // Ignore storage write error
      }
    }
  };

  const nameKey = `companion.${selectedCompanion}.name` as TranslationKey;
  const roleKey = `companion.${selectedCompanion}.role` as TranslationKey;
  const lineKey =
    `companion.${selectedCompanion}.stage${viewedStage}` as TranslationKey;
  const stageNameKey = `companion.stage${viewedStage}Name` as TranslationKey;

  const nextDaysRemaining =
    writingDays < 3 ? 3 - writingDays : writingDays < 7 ? 7 - writingDays : 0;

  return (
    <section
      aria-label={t('companion.sectionTitle')}
      className="mt-6 bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-5 shadow-[0_2px_12px_rgba(44,42,41,0.03)] space-y-4"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E6E1D6]/80">
        <div>
          <div className="flex items-center gap-1.5 text-[#4A5D4E]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <h3 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              {t('companion.sectionTitle')}
            </h3>
          </div>
          <p className="text-xs text-[#7A756E] mt-1 leading-relaxed">
            {t('companion.sectionSubtitle')}
          </p>
        </div>
        <span className="text-[11px] font-medium text-[#4A5D4E] bg-[#EFECE2] border border-[#4A5D4E]/25 rounded-[6px] px-2 py-1 whitespace-nowrap shrink-0 tabular-nums">
          {t('companion.daysLabel', {days: writingDays})}
        </span>
      </div>

      {/* Companion Selector: Little Prince / Rose / Fox */}
      <div
        className="grid grid-cols-3 gap-2"
        role="tablist"
        aria-label={t('companion.sectionTitle')}
      >
        {COMPANIONS.map((id) => {
          const isSelected = selectedCompanion === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCompanion(id)}
              className={`min-h-[42px] px-2.5 py-2 rounded-[10px] border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-[#EFECE2] border-[#4A5D4E] text-[#4A5D4E]'
                  : 'bg-[#F9F7F2] border-[#E6E1D6] text-[#7A756E] hover:text-[#2C2A29] hover:border-[#7A756E]/45'
              }`}
            >
              {id === 'prince' && (
                <img
                  src="/icon.png?v=2"
                  alt=""
                  className="w-4 h-4 rounded-[4px] object-cover shrink-0"
                />
              )}
              {id === 'rose' && (
                <Flower2
                  className="w-3.5 h-3.5 text-[#9E4737] shrink-0"
                  aria-hidden="true"
                />
              )}
              {id === 'fox' && (
                <span className="w-3.5 h-3.5 inline-flex items-center justify-center shrink-0">
                  <FoxMark />
                </span>
              )}
              <span className="truncate">
                {t(`companion.${id}.name` as TranslationKey)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Companion Portrait & Quote Box */}
      <div className="bg-[#EFECE2]/65 border border-[#4A5D4E]/25 rounded-[10px] p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-[10px] bg-[#FFFDF9] border border-[#E6E1D6] flex items-center justify-center shrink-0 overflow-hidden">
              {selectedCompanion === 'prince' ? (
                <img
                  src="/icon.png?v=2"
                  alt={t(nameKey)}
                  className="w-full h-full object-cover"
                />
              ) : selectedCompanion === 'rose' ? (
                <Flower2 className="w-5 h-5 text-[#9E4737]" />
              ) : (
                <FoxMark />
              )}
            </div>
            <div className="min-w-0">
              <p className="font-serif text-[15px] font-semibold text-[#2C2A29] truncate">
                {t(nameKey)}
              </p>
              <p className="text-[11px] text-[#7A756E] truncate">
                {t(roleKey)}
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="inline-block text-[11px] font-medium text-[#4A5D4E] bg-[#FFFDF9] border border-[#4A5D4E]/25 rounded-[6px] px-2 py-0.5 whitespace-nowrap">
              {t('companion.stageLabel', {stage: viewedStage})} ·{' '}
              {t(stageNameKey)}
            </span>
          </div>
        </div>

        <blockquote className="font-serif text-[14px] text-[#2C2A29]/90 leading-[1.85] bg-[#FFFDF9] border border-[#E6E1D6] rounded-[8px] px-3.5 py-3">
          {t(lineKey)}
        </blockquote>

        {/* 3-Stage Tabs */}
        <div className="grid grid-cols-3 gap-1.5">
          {STAGES.map((stage) => {
            const isViewing = viewedStage === stage;
            const isUnlocked = stage <= unlockedStage;
            const ruleKey = `companion.unlockRule${stage}` as TranslationKey;
            const stageTitleKey =
              `companion.stage${stage}Name` as TranslationKey;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => setViewedStage(stage)}
                aria-pressed={isViewing}
                className={`min-h-[44px] px-2 py-1.5 rounded-[8px] border text-left transition-colors cursor-pointer ${
                  isViewing
                    ? 'bg-[#4A5D4E] border-[#4A5D4E] text-[#FFFDF9]'
                    : 'bg-[#FFFDF9] border-[#E6E1D6] text-[#2C2A29] hover:border-[#4A5D4E]/45'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-medium">
                  <span className="truncate">{t(stageTitleKey)}</span>
                  {!isUnlocked && (
                    <Lock
                      className={`w-3 h-3 shrink-0 ${
                        isViewing ? 'text-[#FFFDF9]/80' : 'text-[#7A756E]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p
                  className={`text-[10px] mt-0.5 truncate ${
                    isViewing ? 'text-[#FFFDF9]/80' : 'text-[#7A756E]'
                  }`}
                >
                  {stage === unlockedStage
                    ? t('companion.currentStageBadge')
                    : t(ruleKey)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Progress / Guest Footer */}
      <div className="text-center">
        {isGuest ? (
          onOpenSignIn ? (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="text-xs text-[#4A5D4E] hover:text-[#2C2A29] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t('companion.guestHint')}
            </button>
          ) : (
            <p className="text-xs text-[#7A756E]">{t('companion.guestHint')}</p>
          )
        ) : (
          <p className="text-xs text-[#7A756E]">
            {nextDaysRemaining > 0
              ? t('companion.memberHintNext', {remaining: nextDaysRemaining})
              : t('companion.memberHintMax')}
          </p>
        )}
      </div>
    </section>
  );
}
