import {FormEvent, useRef, useState} from 'react';
import {MessageCircle, MoreHorizontal} from 'lucide-react';
import {MOOD_OPTIONS, REACTION_OPTIONS} from '../data/diaryConstants';
import {useLanguage} from '../i18n/LanguageContext';
import type {Language, TranslationKey} from '../i18n/translations';
import {DiaryEntry, MoodTag, ReactionKey, SafetyTarget} from '../types/diary';

const MIN_CONTENT_LEN = 5;
const SUBMIT_COOLDOWN_MS = 1500;

interface DiaryCardProps {
  diary: DiaryEntry;
  currentUserId?: string;
  hasPendingIncomingGlimmer?: boolean;
  isUnlockedPartner?: boolean;
  isHighlighted?: boolean;
  canInlineEdit?: boolean;
  isReactionPending?: boolean;
  onToggleReaction?: (
    diaryId: string,
    reaction: ReactionKey,
  ) => Promise<void> | void;
  onOpenPartnerChat?: (authorId: string) => void;
  onSaveInlineEdit?: (payload: {
    id: string;
    title: string;
    content: string;
    mood: MoodTag;
  }) => Promise<boolean> | boolean | void;
  onReportAuthor?: (target: SafetyTarget) => void;
  onBlockAuthor?: (target: SafetyTarget) => void;
}

function formatLocalizedDisplayTime(rawTime: string, lang: Language): string {
  if (rawTime === '剛剛') {
    if (lang === 'en') return 'Just now';
    if (lang === 'ja') return 'たった今';
    return rawTime;
  }
  if (rawTime.startsWith('今天 ')) {
    if (lang === 'en') return `Today ${rawTime.slice(3)}`;
    if (lang === 'ja') return `今日 ${rawTime.slice(3)}`;
    return rawTime;
  }
  return rawTime;
}

export function DiaryCard({
  diary,
  currentUserId,
  hasPendingIncomingGlimmer = false,
  isUnlockedPartner = false,
  isHighlighted = false,
  canInlineEdit = false,
  isReactionPending = false,
  onToggleReaction,
  onOpenPartnerChat,
  onSaveInlineEdit,
  onReportAuthor,
  onBlockAuthor,
}: DiaryCardProps) {
  const {lang, t} = useLanguage();
  const isOwnedByCurrentUser = currentUserId
    ? diary.authorId === currentUserId || diary.userId === currentUserId
    : false;
  const [isEditing, setIsEditing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [editMood, setEditMood] = useState<MoodTag>(diary.mood);
  const [editTitle, setEditTitle] = useState(diary.title);
  const [editContent, setEditContent] = useState(diary.content);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const lastEditSubmitRef = useRef<{signature: string; at: number} | null>(
    null,
  );

  const displayAuthorName =
    diary.authorName === '匿名筆友'
      ? t('app.anonymousPenpal')
      : diary.authorName;
  const displayTitle =
    diary.title === '無題日記' ? t('card.untitledDiary') : diary.title;

  const handleOpenEdit = () => {
    setEditMood(diary.mood);
    setEditTitle(diary.title);
    setEditContent(diary.content);
    setErrorMsg('');
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    if (isSubmittingRef.current) return;
    setIsEditing(false);
    setErrorMsg('');
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || !onSaveInlineEdit) return;

    const trimmedTitle = editTitle.trim();
    const trimmedContent = editContent.trim();
    const meaningfulContent = trimmedContent.replace(/[\r\n]+/g, '').trim();

    if (!trimmedTitle) {
      setErrorMsg(t('card.inlineEditTitleRequired'));
      return;
    }
    if (!trimmedContent) {
      setErrorMsg(t('card.inlineEditContentRequired'));
      return;
    }
    if (
      trimmedContent.length < MIN_CONTENT_LEN ||
      meaningfulContent.length < MIN_CONTENT_LEN
    ) {
      setErrorMsg(t('validation.minContentLength', {min: MIN_CONTENT_LEN}));
      return;
    }

    const signature = `${diary.id}|${editMood}|${trimmedTitle}|${trimmedContent}`;
    const now = Date.now();
    if (
      lastEditSubmitRef.current &&
      lastEditSubmitRef.current.signature === signature &&
      now - lastEditSubmitRef.current.at < SUBMIT_COOLDOWN_MS
    ) {
      setErrorMsg(t('validation.cooldownActive'));
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const result = await onSaveInlineEdit({
        id: diary.id,
        title: trimmedTitle,
        content: trimmedContent,
        mood: editMood,
      });
      if (result !== false) {
        lastEditSubmitRef.current = {signature, at: Date.now()};
        setIsEditing(false);
      }
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (isEditing && canInlineEdit && onSaveInlineEdit) {
    return (
      <article
        id={`diary-card-${diary.id}`}
        className="bg-[#FFFDF9] border border-[#9E4737]/50 rounded-[12px] p-5 shadow-[0_4px_16px_rgba(44,42,41,0.05)]"
      >
        <form onSubmit={handleSaveEdit} className="space-y-3.5">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E6E1D6]/80">
            <span className="text-xs font-medium text-[#5C6B54]">
              {t('card.inlineEditTitle')}
            </span>
          </div>

          {/* Mood Tag Selector */}
          <div>
            <span className="block text-[11px] text-[#7A756E] mb-1.5">
              {t('card.inlineEditMood')}
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {MOOD_OPTIONS.map((mood) => {
                const isSelected = editMood === mood;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setEditMood(mood)}
                    aria-pressed={isSelected}
                    className={`min-h-[38px] rounded-[8px] border text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#5C6B54] border-[#5C6B54] text-[#FFFDF9] font-medium'
                        : 'bg-[#F9F7F2] border-[#E6E1D6] text-[#7A756E] hover:text-[#2C2A29]'
                    }`}
                  >
                    {t(`mood.${mood}` as TranslationKey)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title Input */}
          <div>
            <label htmlFor={`inline-title-${diary.id}`} className="sr-only">
              {t('card.inlineEditTitlePlaceholder')}
            </label>
            <input
              id={`inline-title-${diary.id}`}
              type="text"
              value={editTitle}
              onChange={(e) => {
                setEditTitle(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              maxLength={40}
              placeholder={t('card.inlineEditTitlePlaceholder')}
              className="w-full font-serif text-[17px] font-semibold text-[#2C2A29] placeholder:text-[#B5AEA4] bg-[#F9F7F2]/60 border border-[#E6E1D6] rounded-[8px] px-3 py-2 focus:outline-none focus:border-[#9E4737]"
            />
          </div>

          {/* Content Textarea */}
          <div>
            <label htmlFor={`inline-content-${diary.id}`} className="sr-only">
              {t('card.inlineEditContentPlaceholder')}
            </label>
            <textarea
              id={`inline-content-${diary.id}`}
              value={editContent}
              onChange={(e) => {
                setEditContent(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              rows={5}
              placeholder={t('card.inlineEditContentPlaceholder')}
              className="w-full font-serif text-[15px] text-[#2C2A29] leading-[1.8] placeholder:text-[#B5AEA4] bg-[#F9F7F2]/60 border border-[#E6E1D6] rounded-[8px] px-3 py-2.5 resize-none focus:outline-none focus:border-[#9E4737]"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs text-[#9E4737]">
              {errorMsg}
            </p>
          )}

          {/* Save & Cancel Actions */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={handleCancelEdit}
              disabled={isSubmitting}
              className="min-h-[40px] px-4 rounded-[8px] border border-[#E6E1D6] bg-[#FFFDF9] hover:bg-[#F3EFE6] disabled:opacity-60 disabled:cursor-not-allowed text-xs font-medium text-[#7A756E] hover:text-[#2C2A29] transition-colors cursor-pointer"
            >
              {t('card.cancel')}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[40px] px-4 rounded-[8px] bg-[#9E4737] hover:bg-[#8A3B2D] disabled:opacity-60 disabled:cursor-not-allowed text-xs font-medium text-[#FFFDF9] transition-colors cursor-pointer"
            >
              {isSubmitting ? t('write.submittingBtn') : t('card.saveEdit')}
            </button>
          </div>
        </form>
      </article>
    );
  }

  return (
    <article
      id={`diary-card-${diary.id}`}
      className={`bg-[#FFFDF9] border rounded-[12px] p-5 shadow-[0_2px_12px_rgba(44,42,41,0.03)] transition-all duration-300 ${
        isHighlighted
          ? 'border-[#9E4737] ring-2 ring-[#9E4737]/20'
          : 'border-[#E6E1D6]'
      }`}
    >
      {/* Top metadata & inline edit / report & block buttons */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#5F5A54]">
            <span className="font-medium text-[#2C2A29]">
              {displayAuthorName}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {formatLocalizedDisplayTime(
                diary.isEdited && diary.updatedAt
                  ? diary.updatedAt
                  : diary.createdAt,
                lang,
              )}
              {diary.isEdited ? t('card.editedSuffix') : ''}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#5C6B54] font-medium">
              {t(`mood.${diary.mood}` as TranslationKey)}
            </span>
          </div>

          {!isOwnedByCurrentUser && hasPendingIncomingGlimmer && (
            <div>
              <span className="inline-block text-[12px] font-medium text-[#4A5D4E] bg-[#5C6B54]/10 border border-[#5C6B54]/25 px-2 py-0.5 rounded-[6px] whitespace-nowrap">
                {t('card.incomingGlimmer')}
              </span>
            </div>
          )}

          {!isOwnedByCurrentUser &&
            !hasPendingIncomingGlimmer &&
            isUnlockedPartner &&
            onOpenPartnerChat && (
              <div>
                <button
                  type="button"
                  onClick={() => onOpenPartnerChat(diary.authorId)}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#9E4737] hover:text-[#7E3528] bg-[#9E4737]/8 px-2 py-0.5 rounded-[6px] whitespace-nowrap transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>{t('card.unlockedChat')}</span>
                </button>
              </div>
            )}
        </div>

        {canInlineEdit && onSaveInlineEdit && (
          <button
            type="button"
            onClick={handleOpenEdit}
            className="text-[11px] font-medium text-[#7A756E] hover:text-[#2C2A29] bg-[#F9F7F2] hover:bg-[#F2ECE0] border border-[#E6E1D6] px-2.5 py-1 rounded-[6px] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {t('card.editBtn')}
          </button>
        )}

        {!isOwnedByCurrentUser && (onReportAuthor || onBlockAuthor) && (
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={isMenuOpen}
              aria-label={t('card.reportBtn')}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-[#5F5A54] hover:text-[#2C2A29] hover:bg-[#F2ECE0] transition-colors cursor-pointer"
            >
              <MoreHorizontal className="w-5 h-5" aria-hidden="true" />
            </button>
            {isMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-1 z-20 min-w-[128px] rounded-[10px] border border-[#E6E1D6] bg-[#FFFDF9] shadow-[0_8px_24px_rgba(44,42,41,0.12)] py-1"
              >
                {onReportAuthor && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onReportAuthor({
                        targetUserId: diary.authorId,
                        targetName: displayAuthorName,
                        source: 'diary',
                        diaryId: diary.id,
                      });
                    }}
                    className="w-full min-h-[40px] px-3.5 text-left text-[13px] text-[#2C2A29] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    {t('card.reportBtn')}
                  </button>
                )}
                {onBlockAuthor && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onBlockAuthor({
                        targetUserId: diary.authorId,
                        targetName: displayAuthorName,
                        source: 'diary',
                        diaryId: diary.id,
                      });
                    }}
                    className="w-full min-h-[40px] px-3.5 text-left text-[13px] text-[#9E4737] hover:bg-[#9E4737]/10 transition-colors cursor-pointer"
                  >
                    {t('card.blockBtn')}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Diary Title & Prose */}
      <h2 className="font-serif text-[18px] font-semibold text-[#2C2A29] leading-snug mb-2.5">
        {displayTitle}
      </h2>
      <p className="font-serif text-[15px] text-[#2C2A29]/90 leading-[1.85] tracking-[0.01em] whitespace-pre-line">
        {diary.content}
      </p>

      {/* Reaction Buttons for other authors' diaries */}
      {!isOwnedByCurrentUser && onToggleReaction && (
        <div className="mt-4 pt-3.5 border-t border-[#E6E1D6]/80">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[13px] text-[#5F5A54]">
              {t('card.sendReactionPrompt')}
            </span>
            {diary.myReaction && (
              <span className="text-xs font-medium text-[#9E4737]">
                {t('card.reactedPrefix', {
                  reaction: t(`reaction.${diary.myReaction}` as TranslationKey),
                })}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {REACTION_OPTIONS.map((option) => {
              const isSelected = diary.myReaction === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  disabled={isReactionPending}
                  onClick={() => {
                    if (isReactionPending) return;
                    void onToggleReaction(diary.id, option.key);
                  }}
                  aria-pressed={isSelected}
                  className={`min-h-[38px] px-3 py-1.5 rounded-full border text-[13px] inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap cursor-pointer active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed ${
                    isSelected
                      ? 'bg-[#9E4737]/10 border-[#9E4737] text-[#9E4737] font-medium'
                      : 'bg-[#F9F7F2] border-[#E6E1D6] text-[#2C2A29] hover:border-[#7A756E]/50 hover:bg-[#F3EFE6]'
                  }`}
                >
                  <span className="leading-none">
                    {t(`reaction.${option.key}` as TranslationKey)}
                  </span>
                  <span aria-hidden="true" className="text-[14px] leading-none">
                    {option.emoji}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Received reactions display for my own diary */}
      {isOwnedByCurrentUser &&
        diary.receivedReactions &&
        diary.receivedReactions.length > 0 && (
          <div className="mt-4 pt-3 border-t border-[#E6E1D6]/70 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-[#5F5A54]">
            <span>{t('card.receivedReactions')}</span>
            {diary.receivedReactions.map((item, idx) => {
              const option = REACTION_OPTIONS.find(
                (r) => r.key === item.reaction,
              );
              const fromName =
                item.fromAuthorName === '匿名筆友'
                  ? t('app.anonymousPenpal')
                  : item.fromAuthorName;
              return (
                <span
                  key={`${item.fromAuthorId}-${idx}`}
                  className="text-[#5C6B54]"
                >
                  {fromName} (
                  {t(`reaction.${item.reaction}` as TranslationKey)}{' '}
                  {option?.emoji})
                </span>
              );
            })}
          </div>
        )}
    </article>
  );
}
