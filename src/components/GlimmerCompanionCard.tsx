import {useEffect, useState} from 'react';
import {Sparkles} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';

interface GlimmerCompanionCardProps {
  writingDays: number;
  isGuest?: boolean;
  onOpenSignIn?: () => void;
}

type CompanionKey = 'prince' | 'rose' | 'fox';

const COMPANIONS: readonly CompanionKey[] = ['prince', 'rose', 'fox'] as const;
const COMPANION_STORAGE_KEY = 'pg_companion';

function resolveStage(writingDays: number): 1 | 2 | 3 {
  if (writingDays >= 7) return 3;
  if (writingDays >= 3) return 2;
  return 1;
}

function loadSavedCompanion(): CompanionKey {
  if (typeof window === 'undefined') return 'prince';
  try {
    const saved = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (saved === 'prince' || saved === 'rose' || saved === 'fox') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'prince';
}

export function GlimmerCompanionCard({
  writingDays,
  isGuest = false,
  onOpenSignIn,
}: GlimmerCompanionCardProps) {
  const {t} = useLanguage();
  const [selectedCompanion, setSelectedCompanion] =
    useState<CompanionKey>(loadSavedCompanion);
  const [fallbackLevel, setFallbackLevel] = useState<0 | 1 | 2>(0);

  const stage = resolveStage(writingDays);
  const nextMilestone = stage === 1 ? 3 : stage === 2 ? 7 : null;
  const remaining = nextMilestone ? Math.max(1, nextMilestone - writingDays) : 0;

  useEffect(() => {
    setFallbackLevel(0);
  }, [selectedCompanion, stage]);

  const handleSelectCompanion = (key: CompanionKey) => {
    setSelectedCompanion(key);
    setFallbackLevel(0);
    try {
      window.localStorage.setItem(COMPANION_STORAGE_KEY, key);
    } catch {
      // Ignore storage write errors
    }
  };

  const companionName = t(`companion.${selectedCompanion}.name` as const);
  const companionRole = t(`companion.${selectedCompanion}.role` as const);
  const stageQuote = t(
    `companion.${selectedCompanion}.stage${stage}` as const,
  );
  const stageTitle = t(`companion.stage${stage}Name` as const);

  const primarySrc = `/companions/${selectedCompanion}-${stage}.png`;
  const imageSrc = fallbackLevel === 1 ? '/icon.png?v=2' : primarySrc;

  return (
    <section
      aria-label={t('companion.sectionTitle')}
      className="mt-6 bg-[#EFECE2] border border-[#4A5D4E]/35 rounded-[14px] p-5 shadow-[0_2px_12px_rgba(44,42,41,0.03)] space-y-4"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5">
            <Sparkles
              className="w-4 h-4 text-[#4A5D4E] shrink-0"
              aria-hidden="true"
            />
            <h2 className="font-serif text-[16px] font-semibold text-[#4A5D4E]">
              {t('companion.sectionTitle')}
            </h2>
          </div>
          <p className="text-[11px] text-[#7A756E] leading-relaxed">
            {t('companion.sectionSubtitle')}
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-[8px] bg-[#FFFDF9] border border-[#4A5D4E]/30 text-[11px] font-medium text-[#4A5D4E] whitespace-nowrap shrink-0 tabular-nums">
          {t('companion.daysLabel', {days: writingDays})}
        </span>
      </div>

      {/* Companion Selector */}
      <div className="grid grid-cols-3 gap-2">
        {COMPANIONS.map((key) => {
          const isSelected = selectedCompanion === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectCompanion(key)}
              aria-pressed={isSelected}
              className={`min-h-[38px] px-2 rounded-[8px] border text-xs transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-[#4A5D4E] border-[#4A5D4E] text-[#FFFDF9] font-medium'
                  : 'bg-[#FFFDF9] border-[#4A5D4E]/25 text-[#4A5D4E] hover:bg-[#F9F7F2]'
              }`}
            >
              {t(`companion.${key}.name` as const)}
            </button>
          );
        })}
      </div>

      {/* Companion Visual & Quote Card */}
      <div className="bg-[#FFFDF9] border border-[#4A5D4E]/25 rounded-[12px] p-4 flex items-center gap-4">
        <div className="w-24 h-28 rounded-[12px] border border-[#4A5D4E]/30 bg-[#EFECE2]/75 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
          {fallbackLevel < 2 ? (
            <img
              src={imageSrc}
              alt={`${companionName} · ${stageTitle}`}
              onError={() =>
                setFallbackLevel((prev) => (prev === 0 ? 1 : 2))
              }
              className={`w-full h-full ${
                fallbackLevel === 1
                  ? 'object-cover rounded-[8px]'
                  : 'object-contain'
              }`}
            />
          ) : (
            <Sparkles
              className="w-7 h-7 text-[#4A5D4E]/70"
              aria-hidden="true"
            />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-serif text-[15px] font-semibold text-[#2C2A29]">
              {companionName}
            </span>
            <span className="text-[11px] text-[#7A756E]">{companionRole}</span>
          </div>
          <div>
            <span className="inline-block text-[10px] font-medium text-[#4A5D4E] bg-[#EFECE2] border border-[#4A5D4E]/30 px-2 py-0.5 rounded-[6px]">
              {t('companion.stageLabel', {stage})} · {stageTitle}
            </span>
          </div>
          <p className="font-serif text-[13px] text-[#2C2A29]/90 leading-[1.75]">
            {stageQuote}
          </p>
        </div>
      </div>

      {/* 3-Stage Progression Strip */}
      <div className="grid grid-cols-3 gap-2">
        {([1, 2, 3] as const).map((s) => {
          const isCurrent = stage === s;
          const isUnlocked = stage >= s;
          return (
            <div
              key={s}
              className={`rounded-[8px] border px-2.5 py-2 text-center space-y-0.5 ${
                isCurrent
                  ? 'bg-[#FFFDF9] border-[#4A5D4E] text-[#2C2A29]'
                  : isUnlocked
                    ? 'bg-[#FFFDF9]/75 border-[#4A5D4E]/25 text-[#4A5D4E]'
                    : 'bg-[#F9F7F2]/60 border-[#E6E1D6]/80 text-[#7A756E]/75'
              }`}
            >
              <div className="text-[11px] font-medium truncate">
                {t(`companion.stage${s}Name` as const)}
              </div>
              <div className="text-[10px] text-[#7A756E] truncate">
                {isCurrent
                  ? t('companion.currentStageBadge')
                  : t(`companion.unlockRule${s}` as const)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress / Guest CTA Hint */}
      <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-[#4A5D4E]">
        <span className="leading-relaxed">
          {isGuest
            ? t('companion.guestHint')
            : stage < 3
              ? t('companion.memberHintNext', {remaining})
              : t('companion.memberHintMax')}
        </span>
        {isGuest && onOpenSignIn && (
          <button
            type="button"
            onClick={onOpenSignIn}
            className="text-[11px] font-medium underline underline-offset-2 text-[#4A5D4E] hover:text-[#2C2A29] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('app.signIn')}
          </button>
        )}
      </div>
    </section>
  );
}
