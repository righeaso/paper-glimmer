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
          className="bg-[#EFECE2]/90 border border-[#4A5D4E]/30 rounded-[12px] p-4 space-y-2.5 shadow-[0_2px_10px_rgba(44,42,41,0.02)]"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FFFDF9] border border-[#4A5D4E]/20 text-[#4A5D4E] flex items-center justify-center shrink-0 mt-0.5">
              <Feather className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-xs text-[#2C2A29] leading-relaxed">
                {t('write.guestNotice')}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {guestDiaryCount > 0 && (
                  <span className="inline-block text-[11px] font-medium text-[#4A5D4E] bg-[#FFFDF9] border border-[#4A5D4E]/25 px-2 py-0.5 rounded-[6px] tabular-nums">
                    {t('write.guestCountBadge', {count: guestDiaryCount})}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onGoToSignIn}
                  className="min-h-[30px] px-2.5 rounded-[7px] bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FFFDF9] text-[11px] font-medium cursor-pointer transition-colors"
                >
                  {t('write.guestSignInBtn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-5 shadow-[0_2px_12px_rgba(44,42,41,0.03)] space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6E1D6]/80">
          <div>
            <h2 className="font-serif text-[17px] font-semibold text-[#2C2A29]">
              {isAuthenticated && todaysDiary
                ? t('write.titleEdit')
                : t('write.titleCreate')}
            </h2>
            <p className="text-[11px] text-[#7A756E] mt-0.5 tabular-nums">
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
            className="min-h-[32px] px-2.5 rounded-[7px] border border-[#E6E1D6] bg-[#F9F7F2] hover:bg-[#EFECE2] text-[11px] text-[#5C6B54] inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
          >
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>{t('write.changePrompt')}</span>
          </button>
        </div>

        <p className="text-xs font-serif text-[#7A756E] bg-[#F9F7F2] border border-[#E6E1D6]/70 rounded-[8px] px-3 py-2 leading-relaxed">
          {t('write.promptPrefix')}
          {t(PROMPT_KEYS[promptIdx])}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="block text-xs text-[#7A756E] mb-1.5">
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
                        ? 'bg-[#5C6B54] border-[#5C6B54] text-[#FFFDF9] font-medium'
                        : 'bg-[#F9F7F2] border-[#E6E1D6] text-[#7A756E] hover:text-[#2C2A29]'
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
              className="block text-xs text-[#7A756E] mb-1.5"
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
              className="w-full font-serif text-[17px] font-semibold text-[#2C2A29] placeholder:text-[#B5AEA4] bg-[#F9F7F2]/60 border border-[#E6E1D6] rounded-[8px] px-3.5 py-2.5 focus:outline-none focus:border-[#5C6B54]"
            />
          </div>

          <div>
            <label
              htmlFor="write-diary-content"
              className="block text-xs text-[#7A756E] mb-1.5"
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
              className="w-full stationery-lines font-serif text-[15px] text-[#2C2A29] placeholder:text-[#B5AEA4] bg-[#FFFDF9] border border-[#E6E1D6] rounded-[8px] px-3.5 py-2 resize-none focus:outline-none focus:border-[#5C6B54]"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs text-[#9E4737]">
              {errorMsg}
            </p>
          )}

          {savedNotice && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] bg-[#EFECE2]/80 border border-[#4A5D4E]/25 px-3 py-2 text-xs text-[#4A5D4E]"
            >
              <span>{savedNotice}</span>
              {!isAuthenticated && onViewLocalNotebook && (
                <button
                  type="button"
                  onClick={onViewLocalNotebook}
                  className="font-medium underline underline-offset-2 text-[#4A5D4E] hover:text-[#2C2A29] cursor-pointer whitespace-nowrap"
                >
                  {t('write.viewLocalNotebook')}
                </button>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full min-h-[44px] rounded-[10px] bg-[#5C6B54] hover:bg-[#4D5B46] disabled:opacity-60 disabled:cursor-not-allowed text-[#FFFDF9] text-sm font-medium transition-colors cursor-pointer"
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
