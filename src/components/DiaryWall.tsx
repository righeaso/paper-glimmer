import {useEffect, useMemo} from 'react';
import {Feather, Send, Sparkles, Star} from 'lucide-react';
import {MOOD_FILTERS, REACTION_OPTIONS} from '../data/diaryConstants';
import {useLanguage} from '../i18n/LanguageContext';
import {resolveSampleDiaryFields} from '../i18n/sampleDiaryTranslations';
import type {Language, TranslationKey} from '../i18n/translations';
import {
  CompanionEvent,
  DiaryEntry,
  FoxTamingStage,
  IncomingGlimmer,
  MoodFilter,
  MoodTag,
  ReactionKey,
  SafetyTarget,
  UnlockedConnection,
} from '../types/diary';
import {
  type CompanionKey,
  type CompanionProgressStats,
} from '../utils/companionProgress';
import {DiaryCard} from './DiaryCard';
import {GlimmerCompanionCard} from './GlimmerCompanionCard';
import {GlimmerNoteCard} from './GlimmerNoteCard';

const GUEST_DIARY_LIMIT = 3;

interface DiaryWallProps {
  diaries: DiaryEntry[];
  currentUserId: string | null;
  currentUserName?: string | null;
  companionStats: CompanionProgressStats;
  selectedCompanion?: CompanionKey;
  foxTamingStage?: FoxTamingStage;
  foxPartnerName?: string | null;
  activeEvent?: CompanionEvent | null;
  onSelectCompanion?: (companion: CompanionKey) => void;
  isLoading?: boolean;
  todayDateStr: string;
  activeFilter: MoodFilter;
  onSelectFilter: (filter: MoodFilter) => void;
  pendingGlimmers: IncomingGlimmer[];
  unlockedConnections: UnlockedConnection[];
  highlightedDiaryId: string | null;
  pendingReactionDiaryIds?: string[];
  onClearHighlight: () => void;
  onToggleReaction: (
    diaryId: string,
    reaction: ReactionKey,
  ) => Promise<void> | void;
  onOpenPartnerChat: (authorId: string) => void;
  onUpdateTodaysDiary: (payload: {
    id: string;
    title: string;
    content: string;
    mood: MoodTag;
  }) => Promise<boolean> | boolean | void;
  onGoToWriteOrSignIn: () => void;
  onOpenSignIn: () => void;
  onReportAuthor: (target: SafetyTarget) => void;
  onBlockAuthor: (target: SafetyTarget) => void;
}

function resolveDiaryForLanguage(diary: DiaryEntry, lang: Language): DiaryEntry {
  const sampleFields = resolveSampleDiaryFields(diary, lang);
  const localizedAuthor =
    diary.authorNameByLang?.[lang]?.trim() || sampleFields?.authorName;
  const localizedTitle =
    diary.titleByLang?.[lang]?.trim() || sampleFields?.title;
  const localizedContent =
    diary.contentByLang?.[lang]?.trim() || sampleFields?.content;

  if (!localizedAuthor && !localizedTitle && !localizedContent) {
    return diary;
  }

  return {
    ...diary,
    authorName: localizedAuthor || diary.authorName,
    title: localizedTitle || diary.title,
    content: localizedContent || diary.content,
  };
}

export function DiaryWall({
  diaries,
  currentUserId,
  currentUserName = null,
  companionStats,
  selectedCompanion,
  foxTamingStage = 0,
  foxPartnerName = null,
  activeEvent = null,
  onSelectCompanion,
  isLoading = false,
  todayDateStr,
  activeFilter,
  onSelectFilter,
  pendingGlimmers,
  unlockedConnections,
  highlightedDiaryId,
  pendingReactionDiaryIds = [],
  onClearHighlight,
  onToggleReaction,
  onOpenPartnerChat,
  onUpdateTodaysDiary,
  onGoToWriteOrSignIn,
  onOpenSignIn,
  onReportAuthor,
  onBlockAuthor,
}: DiaryWallProps) {
  const {lang, t} = useLanguage();
  const isGuest = !currentUserId;
  const pendingReactionSet = useMemo(
    () => new Set(pendingReactionDiaryIds),
    [pendingReactionDiaryIds],
  );

  const demoGuestDiaries = useMemo<DiaryEntry[]>(
    () => [
      {
        id: 'demo-diary-1',
        authorId: 'demo-author-1',
        authorName: t('demo.diary1.author'),
        createdAt: t('demo.diary1.time'),
        mood: MoodTag.GLIMMER,
        title: t('demo.diary1.title'),
        content: t('demo.diary1.content'),
      },
      {
        id: 'demo-diary-2',
        authorId: 'demo-author-2',
        authorName: t('demo.diary2.author'),
        createdAt: t('demo.diary2.time'),
        mood: MoodTag.CALM,
        title: t('demo.diary2.title'),
        content: t('demo.diary2.content'),
      },
      {
        id: 'demo-diary-3',
        authorId: 'demo-author-3',
        authorName: t('demo.diary3.author'),
        createdAt: t('demo.diary3.time'),
        mood: MoodTag.THOUGHTFUL,
        title: t('demo.diary3.title'),
        content: t('demo.diary3.content'),
      },
    ],
    [lang, t],
  );

  const usingDemoDiaries = isGuest && diaries.length === 0 && !isLoading;
  const localizedSourceDiaries = useMemo(
    () =>
      usingDemoDiaries
        ? demoGuestDiaries
        : diaries.map((diary) => resolveDiaryForLanguage(diary, lang)),
    [usingDemoDiaries, demoGuestDiaries, diaries, lang],
  );

  const filteredDiaries =
    activeFilter === '全部'
      ? localizedSourceDiaries
      : localizedSourceDiaries.filter((diary) => diary.mood === activeFilter);
  const displayedDiaries = isGuest
    ? filteredDiaries.slice(0, GUEST_DIARY_LIMIT)
    : filteredDiaries;
  const hiddenCount = isGuest
    ? Math.max(0, filteredDiaries.length - displayedDiaries.length)
    : 0;

  useEffect(() => {
    if (!highlightedDiaryId) return;
    const el = document.getElementById(`diary-card-${highlightedDiaryId}`);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'center'});
    }
    const timer = window.setTimeout(() => {
      onClearHighlight();
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [highlightedDiaryId, onClearHighlight]);

  const pendingAuthorIds = new Set(
    pendingGlimmers.map((item) => item.fromAuthorId),
  );
  const unlockedPartnerIds = new Set(
    unlockedConnections.map((conn) => conn.partnerId),
  );

  const chatDoorHref = currentUserName
    ? `https://righeaso.github.io/b612-chat/?room=b612&nick=${encodeURIComponent(
        currentUserName,
      )}`
    : 'https://righeaso.github.io/b612-chat/?room=b612';

  return (
    <section aria-label={t('wall.ariaLabel')}>
      {/* Hero: one-line positioning + primary action (guest sign-in lives in header only) */}
      <div className="pt-8 pb-2 lg:pt-12 lg:pb-4 text-center max-w-[760px] mx-auto">
        <p className="text-[12px] tracking-[0.3em] text-[#9E4737] font-medium">
          {t('app.title')} · {t('app.subtitle')}
        </p>
        <h2 className="mt-3 font-serif text-[26px] lg:text-[36px] font-semibold text-[#2C2A29] leading-[1.5]">
          {t('hero.headline')}
        </h2>
        <p className="mt-3 text-[14px] lg:text-[15px] text-[#5F5A54] leading-[1.9]">
          {t('hero.sub')}
        </p>
        <button
          type="button"
          onClick={onGoToWriteOrSignIn}
          className="mt-5 min-h-[48px] px-7 rounded-full bg-[#4A5D4E] hover:bg-[#3C4D3F] text-[#FFFDF9] text-[14px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Feather className="w-4 h-4" aria-hidden="true" />
          {t('hero.startWrite')}
        </button>
        <div className="mt-7">
          <p className="font-serif text-[15px] font-semibold text-[#2C2A29]">
            {t('hero.reactionTitle')}
          </p>
          <p className="mt-1 text-[13px] text-[#5F5A54] leading-relaxed">
            {t('hero.reactionSub')}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2" aria-hidden="true">
            {REACTION_OPTIONS.map((option) => (
              <span
                key={option.key}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E6E1D6] bg-[#FFFDF9] text-[13px] text-[#2C2A29]"
              >
                {t(`reaction.${option.key}` as TranslationKey)}
                <span>{option.emoji}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Companion nurturing, front and centre (character art untouched) */}
      <GlimmerCompanionCard
        stats={companionStats}
        selectedCompanion={selectedCompanion}
        foxTamingStage={foxTamingStage}
        foxPartnerName={foxPartnerName}
        activeEvent={activeEvent}
        onSelectCompanion={onSelectCompanion}
      />

      {/* Mood Filter Capsule Bar */}
      <div className="sticky top-[93px] sm:top-[56px] z-20 bg-[#F9F7F2]/95 backdrop-blur-sm py-3 -mx-4 lg:-mx-8 px-4 lg:px-8 mt-6 border-b border-[#E6E1D6]/60">
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label={t('mood.ariaLabel')}
        >
          {MOOD_FILTERS.map((mood) => {
            const isActive = activeFilter === mood;
            const moodLabel = t(`mood.${mood}` as TranslationKey);
            return (
              <button
                key={mood}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectFilter(mood)}
                className={`min-h-[38px] px-4 rounded-full text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#5C6B54] text-[#FFFDF9] font-medium'
                    : 'bg-[#FFFDF9] text-[#5F5A54] border border-[#E6E1D6] hover:text-[#2C2A29] hover:border-[#7A756E]/50'
                }`}
              >
                {moodLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Diary Wall Section Header */}
      <div className="mt-6">
        <h2 className="font-serif text-[22px] lg:text-[26px] font-semibold text-[#2C2A29]">
          {t('wall.sectionTitle')}
        </h2>
        <p className="mt-1 text-[13px] text-[#5F5A54]">
          {t('wall.sectionSubtitle')}
        </p>
      </div>


      {/* Diary Cards Feed */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2 lg:items-start">
        {isLoading && displayedDiaries.length === 0 ? (
          <div className="lg:col-span-2 bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-8 text-center">
            <p className="font-serif text-[14px] text-[#7A756E]">
              {t('wall.loading')}
            </p>
          </div>
        ) : displayedDiaries.length === 0 ? (
          <div className="lg:col-span-2 bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-8 text-center space-y-4">
            <p className="font-serif text-[15px] text-[#7A756E] leading-relaxed">
              {activeFilter === '全部'
                ? t('wall.emptyAll')
                : t('wall.emptyMood', {
                    mood: t(`mood.${activeFilter}` as TranslationKey),
                  })}
            </p>
            {activeFilter === '全部' && (
              <button
                type="button"
                onClick={onGoToWriteOrSignIn}
                className="min-h-[40px] px-4 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2] hover:bg-[#F2ECE0] text-xs font-medium text-[#2C2A29] transition-colors cursor-pointer"
              >
                {t('wall.goWrite')}
              </button>
            )}
          </div>
        ) : (
          <>
            {displayedDiaries.map((diary) => {
              const isOwnedByCurrentUser = Boolean(
                currentUserId &&
                  (diary.authorId === currentUserId ||
                    diary.userId === currentUserId),
              );
              const isPublishedToday =
                (diary.publishedDate || diary.entryDate) === todayDateStr;
              const canInlineEdit = Boolean(
                isOwnedByCurrentUser && isPublishedToday,
              );

              return (
                <DiaryCard
                  key={`${currentUserId ?? 'anon'}-${lang}-${diary.id}`}
                  diary={diary}
                  currentUserId={currentUserId ?? undefined}
                  hasPendingIncomingGlimmer={pendingAuthorIds.has(diary.authorId)}
                  isUnlockedPartner={unlockedPartnerIds.has(diary.authorId)}
                  isHighlighted={highlightedDiaryId === diary.id}
                  canInlineEdit={canInlineEdit}
                  isReactionPending={pendingReactionSet.has(diary.id)}
                  onToggleReaction={onToggleReaction}
                  onOpenPartnerChat={onOpenPartnerChat}
                  onSaveInlineEdit={onUpdateTodaysDiary}
                  onReportAuthor={onReportAuthor}
                  onBlockAuthor={onBlockAuthor}
                />
              );
            })}

            {/* Guest Limit Unlock Prompt Card (shown below the diary cards when logged out) */}
            {isGuest && (
              <div className="lg:col-span-2 bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-6 shadow-[0_2px_12px_rgba(44,42,41,0.03)] text-center space-y-4">
                <div className="w-10 h-10 rounded-full bg-[#F3EFE6] text-[#5C6B54] flex items-center justify-center mx-auto">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="space-y-1.5">
                  <p className="font-serif text-[14px] text-[#2C2A29]/90 leading-[1.8] max-w-[320px] mx-auto">
                    {t('wall.unlockPrompt')}
                  </p>
                  <p className="text-[12px] text-[#5F5A54] tabular-nums">
                    {hiddenCount > 0
                      ? t('wall.unlockCountHint', {
                          limit: GUEST_DIARY_LIMIT,
                          count: hiddenCount,
                        })
                      : t('wall.unlockSampleHint', {limit: GUEST_DIARY_LIMIT})}
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="lg:grid lg:grid-cols-2 lg:gap-4 lg:items-start">
      {/* No-Login Glimmer Note Generator Card */}
      <GlimmerNoteCard
        isGuest={isGuest}
        onOpenSignIn={onOpenSignIn}
        onGoToWrite={onGoToWriteOrSignIn}
      />

      {/* Doorway to the B612 chat room: paper-plane card with a star trail */}
      <div className="mt-10 lg:mt-6 mb-2 bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-6 shadow-[0_2px_12px_rgba(44,42,41,0.03)] text-center">
        <div
          className="flex items-center justify-center gap-2.5 text-[#B69A69]"
          aria-hidden="true"
        >
          <span className="w-[52px] border-t border-[#E6E1D6]" />
          <Star className="w-[13px] h-[13px]" fill="currentColor" strokeWidth={0} />
          <Star
            className="w-[9px] h-[9px] opacity-60"
            fill="currentColor"
            strokeWidth={0}
          />
          <Star className="w-[13px] h-[13px]" fill="currentColor" strokeWidth={0} />
          <span className="w-[52px] border-t border-[#E6E1D6]" />
        </div>
        <div className="mt-4 w-10 h-10 rounded-full bg-[#F3EFE6] text-[#5C6B54] flex items-center justify-center mx-auto">
          <Send className="w-4 h-4" />
        </div>
        <p className="mt-3 font-serif text-[15px] text-[#2C2A29]">
          {t('wall.toChatPrefix')}
        </p>
        <p className="mt-1 text-[13px] leading-relaxed text-[#5F5A54]">
          {t('wall.toChatSub')}
        </p>
        <a
          href={chatDoorHref}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block min-h-[44px] px-6 leading-[44px] rounded-[10px] bg-[#5C6B54] hover:bg-[#4D5B46] text-[#FFFDF9] text-[13px] font-medium transition-colors"
        >
          {t('wall.toChatLink')} →
        </a>
      </div>
      </div>
    </section>
  );
}
