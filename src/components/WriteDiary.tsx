import {FormEvent, useEffect, useRef, useState} from 'react';
import {Feather, Sparkles} from 'lucide-react';
import {MOOD_OPTIONS} from '../data/diaryConstants';
import {useLanguage} from '../i18n/LanguageContext';
import type {TranslationKey} from '../i18n/translations';
import {DiaryEntry, MoodTag} from '../types/diary';

const MIN_CONTENT_LEN = 5;
const SUBMIT_COOLDOWN_MS = 1500;
const PROMPT_KEYS: readonly TranslationKey[] = [
  'write.prompt1',
  'write.prompt2',
  'write.prompt3',
  'write.prompt4',
  'write.prompt5',
  'write.prompt6',
];

interface WriteDiaryProps {
  isAuthenticated: boolean;
  todayDateStr: string;
  todaysDiary: DiaryEntry | null;
  guestDiaryCount?: number;
  onPublishDiary: (payload: {
    title: string;
    content: string;
    mood: MoodTag;
  }) => Promise<boolean> | boolean | void;
  onUpdateTodaysDiary: (payload: {
    id: string;
    title: string;
    content: string;
    mood: MoodTag;
  }) => Promise<boolean> | boolean | void;
  onGoToSignIn: () => void;
  onViewLocalNotebook?: () => void;
}

export function WriteDiary({
  isAuthenticated,
  todayDateStr,
  todaysDiary,
  guestDiaryCount = 0,
  onPublishDiary,
  onUpdateTodaysDiary,
  onGoToSignIn,
  onViewLocalNotebook,
}: WriteDiaryProps) {
  const {t} = useLanguage();
  const [mood, setMood] = useState<MoodTag>(todaysDiary?.mood ?? MoodTag.CALM);
  const [title, setTitle] = useState(todaysDiary?.title ?? '');
  const [content, setContent] = useState(todaysDiary?.content ?? '');
  const [promptIdx, setPromptIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const lastSubmitRef = useRef<{signature: string; at: number} | null>(null);

  useEffect(() => {
    if (todaysDiary) {
      setMood(todaysDiary.mood);
      setTitle(todaysDiary.title);
      setContent(todaysDiary.content);
    } else {
      setMood(MoodTag.CALM);
      setTitle('');
      setContent('');
    }
    setErrorMsg('');
    setSavedNotice('');
  }, [
    isAuthenticated,
    todaysDiary?.id,
    todaysDiary?.title,
    todaysDiary?.content,
    todaysDiary?.mood,
  ]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    const meaningfulContent = cleanContent.replace(/[\r\n]+/g, '').trim();

    if (!cleanTitle) {
      setErrorMsg(t('write.errorTitle'));
      return;
    }
    if (!cleanContent) {
      setErrorMsg(t('write.errorContent'));
      return;
    }
    if (
      cleanContent.length < MIN_CONTENT_LEN ||
      meaningfulContent.length < MIN_CONTENT_LEN
    ) {
      setErrorMsg(t('validation.minContentLength', {min: MIN_CONTENT_LEN}));
      return;
    }

    const mode =
      isAuthenticated && todaysDiary
        ? 'update'
        : isAuthenticated
          ? 'member'
          : 'guest';
    const signature = `${mode}|${mood}|${cleanTitle}|${cleanContent}`;
    const now = Date.now();
    if (
      lastSubmitRef.current &&
      lastSubmitRef.current.signature === signature &&
      now - lastSubmitRef.current.at < SUBMIT_COOLDOWN_MS
    ) {
      setErrorMsg(t('validation.cooldownActive'));
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      if (isAuthenticated && todaysDiary) {
        const result = await onUpdateTodaysDiary({
          id: todaysDiary.id,
          title: cleanTitle,
          content: cleanContent,
          mood,
        });
        if (result !== false) {
          lastSubmitRef.current = {signature, at: Date.now()};
          setSavedNotice(t('write.updatedCloudNotice'));
        }
      } else if (!isAuthenticated) {
        const nextCount = guestDiaryCount + 1;
        const result = await onPublishDiary({
          title: cleanTitle,
          content: cleanContent,
          mood,
        });
        if (result !== false) {
          lastSubmitRef.current = {signature, at: Date.now()};
          setMood(MoodTag.CALM);
          setTitle('');
          setContent('');
          setSavedNotice(t('write.guestSavedNotice', {count: nextCount}));
        }
      } else {
        const result = await onPublishDiary({
          title: cleanTitle,
          content: cleanContent,
          mood,
        });
        if (result !== false) {
          lastSubmitRef.current = {signature, at: Date.now()};
        }
      }
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section aria-label={t('write.ariaLabel')} className="pt-4 space-y-4">
      {!isAuthenticated && (
        <div
          role="status"
          className="bg-[#182142]/90 border border-[#D9B36A]/30 rounded-[12px] p-4 space-y-2.5 shadow-[0_2px_10px_rgba(2,6,20,0.02)]"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#1C2547] border border-[#D9B36A]/20 text-[#D9B36A] flex items-center justify-center shrink-0 mt-0.5">
              <Feather className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-xs text-[#F4EFE0] leading-relaxed">
                {t('write.guestNotice')}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {guestDiaryCount > 0 && (
                  <span className="inline-block text-[11px] font-medium text-[#D9B36A] bg-[#1C2547] border border-[#D9B36A]/25 px-2 py-0.5 rounded-[6px] tabular-nums">
                    {t('write.guestCountBadge', {count: guestDiaryCount})}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onGoToSignIn}
                  className="min-h-[30px] px-2.5 rounded-[7px] bg-[#D9B36A] hover:bg-[#C7A055] text-[#1A1408] text-[11px] font-medium cursor-pointer transition-colors"
                >
                  {t('write.guestSignInBtn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-[#1C2547] border border-[#33406E] rounded-[12px] p-5 shadow-[0_2px_12px_rgba(2,6,20,0.03)] space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#33406E]/80">
          <div>
            <h2 className="font-serif text-[17px] font-semibold text-[#F4EFE0]">
              {isAuthenticated && todaysDiary
                ? t('write.titleEdit')
                : t('write.titleCreate')}
            </h2>
            <p className="text-[11px] text-[#A9B2D0] mt-0.5 tabular-nums">
              {isAuthenticated
                ? t('write.subtitleMember', {date: todayDateStr})
                : t('write.subtitleGuest', {date: todayDateStr})}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setPromptIdx((prev) => (prev + 1) % PROMPT_KEYS.length)
            }
            className="min-h-[32px] px-2.5 rounded-[7px] border border-[#33406E] bg-[#101935] hover:bg-[#182142] text-[11px] text-[#93A7DE] inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
          >
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>{t('write.changePrompt')}</span>
          </button>
        </div>

        <p className="text-xs font-serif text-[#A9B2D0] bg-[#101935] border border-[#33406E]/70 rounded-[8px] px-3 py-2 leading-relaxed">
          {t('write.promptPrefix')}
          {t(PROMPT_KEYS[promptIdx])}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="block text-xs text-[#A9B2D0] mb-1.5">
              {t('write.moodLabel')}
            </span>
            <div className="grid grid-cols-4 gap-2">
              {MOOD_OPTIONS.map((option) => {
                const isSelected = mood === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMood(option)}
                    aria-pressed={isSelected}
                    className={`min-h-[40px] rounded-[8px] border text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#93A7DE] border-[#93A7DE] text-[#1A1408] font-medium'
                        : 'bg-[#101935] border-[#33406E] text-[#A9B2D0] hover:text-[#F4EFE0]'
                    }`}
                  >
                    {t(`mood.${option}` as TranslationKey)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="write-diary-title"
              className="block text-xs text-[#A9B2D0] mb-1.5"
            >
              {t('write.titleLabel')}
            </label>
            <input
              id="write-diary-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errorMsg) setErrorMsg('');
                if (savedNotice) setSavedNotice('');
              }}
              maxLength={40}
              placeholder={t('write.titlePlaceholder')}
              className="w-full font-serif text-[17px] font-semibold text-[#F4EFE0] placeholder:text-[#8B95B8] bg-[#101935]/60 border border-[#33406E] rounded-[8px] px-3.5 py-2.5 focus:outline-none focus:border-[#93A7DE]"
            />
          </div>

          <div>
            <label
              htmlFor="write-diary-content"
              className="block text-xs text-[#A9B2D0] mb-1.5"
            >
              {t('write.contentLabel')}
            </label>
            <textarea
              id="write-diary-content"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errorMsg) setErrorMsg('');
                if (savedNotice) setSavedNotice('');
              }}
              rows={7}
              placeholder={t('write.contentPlaceholder')}
              className="w-full stationery-lines font-serif text-[15px] text-[#F4EFE0] placeholder:text-[#8B95B8] bg-[#1C2547] border border-[#33406E] rounded-[8px] px-3.5 py-2 resize-none focus:outline-none focus:border-[#93A7DE]"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs text-[#E08A6D]">
              {errorMsg}
            </p>
          )}

          {savedNotice && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] bg-[#182142]/80 border border-[#D9B36A]/25 px-3 py-2 text-xs text-[#D9B36A]"
            >
              <span>{savedNotice}</span>
              {!isAuthenticated && onViewLocalNotebook && (
                <button
                  type="button"
                  onClick={onViewLocalNotebook}
                  className="font-medium underline underline-offset-2 text-[#D9B36A] hover:text-[#F4EFE0] cursor-pointer whitespace-nowrap"
                >
                  {t('write.viewLocalNotebook')}
                </button>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full min-h-[44px] rounded-[10px] bg-[#93A7DE] hover:bg-[#C7A055] disabled:opacity-60 disabled:cursor-not-allowed text-[#1A1408] text-sm font-medium transition-colors cursor-pointer"
          >
            {isSubmitting
              ? t('write.submittingBtn')
              : isAuthenticated
                ? todaysDiary
                  ? t('write.submitUpdate')
                  : t('write.submitPublishMember')
                : t('write.submitPublishGuest')}
          </button>
        </form>
      </div>
    </section>
  );
}
