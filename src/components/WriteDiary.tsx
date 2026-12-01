import {FormEvent, useEffect, useState} from 'react';
import {Feather, Sparkles} from 'lucide-react';
import {MOOD_OPTIONS, WRITING_PROMPTS} from '../data/diaryConstants';
import {useLanguage} from '../i18n/LanguageContext';
import type {TranslationKey} from '../i18n/translations';
import {DiaryEntry, MoodTag} from '../types/diary';

interface WriteDiaryProps {
  isAuthenticated: boolean;
  todayDateStr: string;
  todaysDiary: DiaryEntry | null;
  onPublishDiary: (payload: {
    title: string;
    content: string;
    mood: MoodTag;
  }) => void;
  onUpdateTodaysDiary: (payload: {
    id: string;
    title: string;
    content: string;
    mood: MoodTag;
  }) => void;
  onGoToSignIn: () => void;
}

export function WriteDiary({
  isAuthenticated,
  todayDateStr,
  todaysDiary,
  onPublishDiary,
  onUpdateTodaysDiary,
  onGoToSignIn,
}: WriteDiaryProps) {
  const {t} = useLanguage();
  const [mood, setMood] = useState<MoodTag>(todaysDiary?.mood ?? MoodTag.CALM);
  const [title, setTitle] = useState(todaysDiary?.title ?? '');
  const [content, setContent] = useState(todaysDiary?.content ?? '');
  const [promptIdx, setPromptIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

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
  }, [todaysDiary?.id, todaysDiary?.title, todaysDiary?.content, todaysDiary?.mood]);

  if (!isAuthenticated) {
    return (
      <section aria-label="寫日記" className="pt-6">
        <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-6 text-center space-y-4 shadow-[0_2px_12px_rgba(44,42,41,0.03)]">
          <div className="w-11 h-11 rounded-full bg-[#F3EFE6] text-[#5C6B54] flex items-center justify-center mx-auto">
            <Feather className="w-5 h-5" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-serif text-[17px] font-semibold text-[#2C2A29]">
              登入後寫下今日紙頁
            </h2>
            <p className="text-xs text-[#7A756E] leading-relaxed max-w-[290px] mx-auto">
              每天限寫一篇溫柔隨筆，登入帳號後即可保存並與筆友分享。
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToSignIn}
            className="min-h-[42px] px-5 rounded-[8px] bg-[#5C6B54] hover:bg-[#4D5B46] text-[#FFFDF9] text-xs font-medium cursor-pointer transition-colors"
          >
            立即登入 / 註冊
          </button>
        </div>
      </section>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle) {
      setErrorMsg('請為今天的日記寫下一個標題。');
      return;
    }
    if (!cleanContent) {
      setErrorMsg('請寫下今天想留給自己或世界的一段話。');
      return;
    }

    setErrorMsg('');
    if (todaysDiary) {
      onUpdateTodaysDiary({
        id: todaysDiary.id,
        title: cleanTitle,
        content: cleanContent,
        mood,
      });
      setSavedNotice('已更新今日日記並同步至雲端。');
    } else {
      onPublishDiary({
        title: cleanTitle,
        content: cleanContent,
        mood,
      });
    }
  };

  return (
    <section aria-label="寫下今日日記" className="pt-4 space-y-4">
      <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-5 shadow-[0_2px_12px_rgba(44,42,41,0.03)] space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6E1D6]/80">
          <div>
            <h2 className="font-serif text-[17px] font-semibold text-[#2C2A29]">
              {todaysDiary ? '修訂今日日記' : '寫下今日日記'}
            </h2>
            <p className="text-[11px] text-[#7A756E] mt-0.5 tabular-nums">
              {todayDateStr} · 每日限發布一篇，當日可隨時修訂
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setPromptIdx((prev) => (prev + 1) % WRITING_PROMPTS.length)
            }
            className="min-h-[32px] px-2.5 rounded-[7px] border border-[#E6E1D6] bg-[#F9F7F2] hover:bg-[#EFECE2] text-[11px] text-[#5C6B54] inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
          >
            <Sparkles className="w-3 h-3" />
            <span>換個靈感</span>
          </button>
        </div>

        <p className="text-xs font-serif text-[#7A756E] bg-[#F9F7F2] border border-[#E6E1D6]/70 rounded-[8px] px-3 py-2 leading-relaxed">
          靈感提示：{WRITING_PROMPTS[promptIdx]}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="block text-xs text-[#7A756E] mb-1.5">
              今天的心情標籤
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
              日記標題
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
              placeholder="給今天的一句短題…"
              className="w-full font-serif text-[17px] font-semibold text-[#2C2A29] placeholder:text-[#B5AEA4] bg-[#F9F7F2]/60 border border-[#E6E1D6] rounded-[8px] px-3.5 py-2.5 focus:outline-none focus:border-[#5C6B54]"
            />
          </div>

          <div>
            <label
              htmlFor="write-diary-content"
              className="block text-xs text-[#7A756E] mb-1.5"
            >
              日記內文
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
              placeholder="把今天想說卻沒說出口的話，安靜地寫在紙上…"
              className="w-full stationery-lines font-serif text-[15px] text-[#2C2A29] placeholder:text-[#B5AEA4] bg-[#FFFDF9] border border-[#E6E1D6] rounded-[8px] px-3.5 py-2 resize-none focus:outline-none focus:border-[#5C6B54]"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs text-[#9E4737]">
              {errorMsg}
            </p>
          )}

          {savedNotice && (
            <p role="status" className="text-xs text-[#5C6B54]">
              {savedNotice}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[44px] rounded-[10px] bg-[#5C6B54] hover:bg-[#4D5B46] text-[#FFFDF9] text-sm font-medium transition-colors cursor-pointer"
          >
            {todaysDiary ? '儲存今日修訂' : '發布今日日記'}
          </button>
        </form>
      </div>
    </section>
  );
}
