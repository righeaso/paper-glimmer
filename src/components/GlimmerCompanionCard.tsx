import {useState} from 'react';
import {Lock, Sparkles} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import type {CompanionEvent, FoxTamingStage} from '../types/diary';
import {
  COMPANION_KEYS,
  type CompanionKey,
  type CompanionProgressStats,
  getCompanionStage,
  getRemainingDiariesForNextStage,
  isCompanionUnlocked,
} from '../utils/companionProgress';
import {CompanionScene} from './CompanionScene';

interface GlimmerCompanionCardProps {
  stats: CompanionProgressStats;
  selectedCompanion?: CompanionKey;
  foxTamingStage?: FoxTamingStage;
  foxPartnerName?: string | null;
  activeEvent?: CompanionEvent | null;
  onSelectCompanion?: (companion: CompanionKey) => void;
  onOpenSignIn?: () => void;
}

const COMPANION_STORAGE_KEY = 'pg_companion';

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
  stats,
  selectedCompanion: controlledCompanion,
  foxTamingStage = 0,
  foxPartnerName = null,
  activeEvent = null,
  onSelectCompanion,
  onOpenSignIn,
}: GlimmerCompanionCardProps) {
  const {t} = useLanguage();
  const [internalCompanion, setInternalCompanion] =
    useState<CompanionKey>(loadSavedCompanion);

  const selectedCompanion = controlledCompanion ?? internalCompanion;
  const safeDiaryCount = stats.isLoggedIn ? Math.max(0, stats.diaryCount) : 0;
  const stage = getCompanionStage(safeDiaryCount);
  const remaining = getRemainingDiariesForNextStage(safeDiaryCount);
  const unlocked = isCompanionUnlocked(selectedCompanion, stats);

  const handleSelectCompanion = (key: CompanionKey) => {
    setInternalCompanion(key);
    onSelectCompanion?.(key);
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
  const nextStageTitle =
    stage === 1
      ? t('companion.stage2Name')
      : stage === 2
        ? t('companion.stage3Name')
        : '';

  const lockProgressValue =
    selectedCompanion === 'prince'
      ? stats.isLoggedIn
        ? stats.diaryCount
        : 0
      : selectedCompanion === 'fox'
        ? stats.isLoggedIn
          ? stats.connectionUserCount
          : 0
        : stats.isLoggedIn
          ? stats.reactionCount
          : 0;

  const lockRuleText = t(`companion.${selectedCompanion}.lockRule` as const, {
    current: lockProgressValue,
  });

  return (
    <section
      id="glimmer-companion-section"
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
          {t('companion.diariesLabel', {count: safeDiaryCount})}
        </span>
      </div>

      {/* Mobile Embedded Desk & Window Scene Preview */}
      <CompanionScene
        stats={stats}
        variant="mobile-embedded"
        foxTamingStage={foxTamingStage}
        activeEvent={activeEvent}
        onSelectCompanion={handleSelectCompanion}
      />

      {/* Companion Selector Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {COMPANION_KEYS.map((key) => {
          const isSelected = selectedCompanion === key;
          const isTabUnlocked = isCompanionUnlocked(key, stats);
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectCompanion(key)}
              aria-pressed={isSelected}
              className={`min-h-[38px] px-2 rounded-[8px] border text-xs inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-[#4A5D4E] border-[#4A5D4E] text-[#FFFDF9] font-medium'
                  : 'bg-[#FFFDF9] border-[#4A5D4E]/25 text-[#4A5D4E] hover:bg-[#F9F7F2]'
              }`}
            >
              {!isTabUnlocked && (
                <Lock className="w-3 h-3 shrink-0 opacity-75" aria-hidden="true" />
              )}
              <span className="truncate">{t(`companion.${key}.name` as const)}</span>
            </button>
          );
        })}
      </div>

      {/* Companion Quote / Locked Info Card */}
      {unlocked ? (
        <div className="bg-[#FFFDF9] border border-[#4A5D4E]/25 rounded-[12px] p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <span className="font-serif text-[15px] font-semibold text-[#2C2A29]">
                {companionName}
              </span>
              <span className="text-[11px] text-[#7A756E]">{companionRole}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-block text-[10px] font-medium text-[#4A5D4E] bg-[#EFECE2] border border-[#4A5D4E]/30 px-2 py-0.5 rounded-[6px]">
                {t('companion.stageLabel', {stage})} · {stageTitle}
              </span>
              <span className="inline-block text-[10px] font-medium text-[#5C6B54]">
                {t('companion.unlockedBadge')}
              </span>
            </div>
          </div>
          <p className="font-serif text-[13px] text-[#2C2A29]/90 leading-[1.75]">
            {stageQuote}
          </p>
          {selectedCompanion === 'fox' && (
            <div className="pt-2.5 mt-2.5 border-t border-[#E6E1D6]/75 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#4A5D4E]">
                <span className="font-medium">{t('foxTame.cardSubLabel')}</span>
                <span aria-hidden="true">·</span>
                <span className="font-serif font-semibold">
                  {t(`foxTame.stage${foxTamingStage}Name` as const)}
                </span>
                {foxPartnerName && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#7A756E]">
                      {foxPartnerName === '匿名筆友'
                        ? t('app.anonymousPenpal')
                        : foxPartnerName}
                    </span>
                  </>
                )}
              </div>
              <p className="font-serif text-[12.5px] text-[#4A5D4E] leading-relaxed">
                {t(`foxTame.stage${foxTamingStage}Quote` as const)}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-[#FFFDF9]/90 border border-[#E6E1D6] rounded-[12px] p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <span className="font-serif text-[15px] font-semibold text-[#2C2A29]">
                {companionName}
              </span>
              <span className="text-[11px] text-[#7A756E]">{companionRole}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#7A756E] bg-[#EFECE2]/80 border border-[#4A5D4E]/20 px-2 py-0.5 rounded-[6px]">
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              {t('companion.lockedBadge')}
            </span>
          </div>
          <p className="text-xs text-[#4A5D4E] leading-relaxed">
            {!stats.isLoggedIn ? t('companion.guestLockPrefix') : ''}
            {lockRuleText}
          </p>
          {!stats.isLoggedIn && onOpenSignIn && (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="min-h-[34px] px-3 rounded-[7px] bg-[#4A5D4E] hover:bg-[#3E5042] text-[#FFFDF9] text-[11px] font-medium transition-colors cursor-pointer"
            >
              {t('wall.unlockAction')}
            </button>
          )}
        </div>
      )}

      {/* 3-Stage Progression Strip */}
      <div className="grid grid-cols-3 gap-2">
        {([1, 2, 3] as const).map((s) => {
          const isCurrent = unlocked && stage === s;
          const isReached = unlocked && stage >= s;
          return (
            <div
              key={s}
              className={`rounded-[8px] border px-2.5 py-2 text-center space-y-0.5 ${
                isCurrent
                  ? 'bg-[#FFFDF9] border-[#4A5D4E] text-[#2C2A29]'
                  : isReached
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

      {/* Progress / Guest Hint */}
      <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-[#4A5D4E]">
        <span className="leading-relaxed">
          {!stats.isLoggedIn
            ? t('companion.guestHint')
            : !unlocked
              ? lockRuleText
              : stage < 3
                ? t('companion.memberHintNext', {
                    remaining,
                    nextStage: nextStageTitle,
                  })
                : t('companion.memberHintMax')}
        </span>
        {!stats.isLoggedIn && onOpenSignIn && (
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
