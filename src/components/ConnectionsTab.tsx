import {FormEvent, useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Feather,
  Send,
  Sparkles,
} from 'lucide-react';
import {REACTION_OPTIONS} from '../data/diaryConstants';
import {useLanguage} from '../i18n/LanguageContext';
import type {Language, TranslationKey} from '../i18n/translations';
import {
  FoxTamingStage,
  FoxTamingState,
  IncomingGlimmer,
  ReactionKey,
  SafetyTarget,
  UnlockedConnection,
} from '../types/diary';

interface ConnectionsTabProps {
  pendingGlimmers: IncomingGlimmer[];
  unlockedConnections: UnlockedConnection[];
  activePartnerId: string | null;
  foxTamingState: FoxTamingState;
  foxTamingStage: FoxTamingStage;
  companionStage?: 1 | 2 | 3;
  todayDateStr: string;
  onSelectFoxPartner: (partnerId: string, partnerName: string) => void;
  onFoxRitualSitCloser: (partnerId: string) => void;
  onSelectPartner: (partnerId: string | null) => void;
  onJumpToDiary: (diaryId: string) => void;
  onSendMessage: (
    partnerId: string,
    text: string,
  ) => Promise<boolean> | boolean | void;
  onReportPartner?: (target: SafetyTarget) => void;
  onBlockPartner?: (target: SafetyTarget) => void;
}

function formatLocalizedTime(rawTime: string, lang: Language): string {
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

export function ConnectionsTab({
  pendingGlimmers,
  unlockedConnections,
  activePartnerId,
  foxTamingState,
  foxTamingStage,
  companionStage = 1,
  todayDateStr,
  onSelectFoxPartner,
  onFoxRitualSitCloser,
  onSelectPartner,
  onJumpToDiary,
  onSendMessage,
  onReportPartner,
  onBlockPartner,
}: ConnectionsTabProps) {
  const {lang, t} = useLanguage();
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const isSendingRef = useRef(false);
  const lastSentRef = useRef<{partnerId: string; text: string; at: number} | null>(
    null,
  );

  const getReactionLabelWithEmoji = (reaction: ReactionKey): string => {
    const found = REACTION_OPTIONS.find((item) => item.key === reaction);
    const label = t(`reaction.${reaction}` as TranslationKey);
    return found ? `${label} ${found.emoji}` : label;
  };

  const localizeName = (name: string): string =>
    name === '匿名筆友' ? t('app.anonymousPenpal') : name;

  const localizeDiaryTitle = (title: string): string =>
    title === '無題日記' ? t('card.untitledDiary') : title;

  const activeChat = unlockedConnections.find(
    (conn) => conn.partnerId === activePartnerId,
  );
  const chosenFoxPartner = foxTamingState.partnerId
    ? unlockedConnections.find((c) => c.partnerId === foxTamingState.partnerId)
    : null;
  const effectiveFoxPartnerName = chosenFoxPartner
    ? localizeName(chosenFoxPartner.partnerName)
    : foxTamingState.partnerName
      ? localizeName(foxTamingState.partnerName)
      : null;
  const hasDoneRitualToday = Boolean(
    foxTamingState.partnerId &&
      foxTamingState.lastRitualDateByPartner[foxTamingState.partnerId] ===
        todayDateStr,
  );

  useEffect(() => {
    if (activeChat) {
      messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  }, [activeChat, activeChat?.messages.length]);

  const handleSubmitMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeChat || isSendingRef.current) return;
    const trimmed = draft.trim();
    if (!trimmed) return;

    const now = Date.now();
    if (
      lastSentRef.current &&
      lastSentRef.current.partnerId === activeChat.partnerId &&
      lastSentRef.current.text === trimmed &&
      now - lastSentRef.current.at < 1500
    ) {
      return;
    }

    isSendingRef.current = true;
    setIsSending(true);
    try {
      const result = await onSendMessage(activeChat.partnerId, trimmed);
      if (result !== false) {
        lastSentRef.current = {
          partnerId: activeChat.partnerId,
          text: trimmed,
          at: Date.now(),
        };
        setDraft('');
      }
    } finally {
      isSendingRef.current = false;
      setIsSending(false);
    }
  };

  if (activeChat) {
    return (
      <section
        aria-label={t('connections.chatAriaLabel')}
        className="pt-2 flex flex-col min-h-[calc(100vh-160px)]"
      >
        {/* Chat Sub-Header */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#33406E]">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => onSelectPartner(null)}
              className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-[#A9B2D0] hover:text-[#F4EFE0] rounded-[10px] transition-colors cursor-pointer shrink-0"
              aria-label={t('connections.backAria')}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-[17px] font-semibold text-[#F4EFE0] truncate">
                {localizeName(activeChat.partnerName)}
              </h2>
              <p className="text-[11px] text-[#A9B2D0] truncate">
                {t('connections.unlockedAt', {
                  time: formatLocalizedTime(activeChat.unlockedAt, lang),
                })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onReportPartner && (
              <button
                type="button"
                onClick={() =>
                  onReportPartner({
                    targetUserId: activeChat.partnerId,
                    targetName: localizeName(activeChat.partnerName),
                    source: 'chat',
                  })
                }
                className="min-h-[32px] px-2.5 rounded-[6px] border border-[#33406E] bg-[#1C2547] hover:bg-[#202A4E] text-[11px] font-medium text-[#A9B2D0] hover:text-[#F4EFE0] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t('card.reportBtn')}
              </button>
            )}
            {onBlockPartner && (
              <button
                type="button"
                onClick={() =>
                  onBlockPartner({
                    targetUserId: activeChat.partnerId,
                    targetName: localizeName(activeChat.partnerName),
                    source: 'chat',
                  })
                }
                className="min-h-[32px] px-2.5 rounded-[6px] border border-[#33406E] bg-[#1C2547] hover:bg-[#E08A6D]/10 hover:border-[#E08A6D]/40 text-[11px] font-medium text-[#A9B2D0] hover:text-[#E08A6D] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t('card.blockBtn')}
              </button>
            )}
          </div>
        </div>

        {/* Mutual Glimmer Context Card */}
        <div className="mt-3 bg-[#1C2547] border border-[#33406E] rounded-[10px] p-3.5 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 text-[#93A7DE] font-medium">
            <span>{t('connections.contextTitle')}</span>
            <button
              type="button"
              onClick={() => onJumpToDiary(activeChat.theirDiaryId)}
              className="text-[11px] underline underline-offset-2 text-[#93A7DE] hover:text-[#F4EFE0] cursor-pointer whitespace-nowrap"
            >
              {t('connections.rereadDiary')}
            </button>
          </div>
          <p className="text-[#A9B2D0] leading-relaxed">
            {t('connections.contextSummary', {
              myTitle: localizeDiaryTitle(activeChat.myDiaryTitle),
              theirReaction: getReactionLabelWithEmoji(
                activeChat.partnerReactionToMe,
              ),
              theirTitle: localizeDiaryTitle(activeChat.theirDiaryTitle),
              myReaction: getReactionLabelWithEmoji(
                activeChat.myReactionToThem,
              ),
            })}
          </p>
          <div className="pt-2 border-t border-[#33406E]/70 flex flex-wrap items-center justify-between gap-2">
            {foxTamingState.partnerId === activeChat.partnerId ? (
              <>
                <span className="text-[11px] text-[#D9B36A] font-medium">
                  {t('foxTame.selectedBadge')} ·{' '}
                  {t(`foxTame.stage${foxTamingStage}Name` as const)}
                </span>
                <button
                  type="button"
                  disabled={hasDoneRitualToday}
                  onClick={() => onFoxRitualSitCloser(activeChat.partnerId)}
                  className="min-h-[32px] px-3 rounded-[7px] bg-[#D9B36A] hover:bg-[#C7A055] disabled:bg-[#182142] disabled:text-[#A9B2D0] disabled:border disabled:border-[#33406E] disabled:cursor-default text-[#1A1408] text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  {hasDoneRitualToday
                    ? t('foxTame.satCloserDoneBtn')
                    : t('foxTame.sitCloserBtn')}
                </button>
              </>
            ) : (
              <div className="w-full flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#A9B2D0]">
                  {t('foxTame.sectionTitle')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectFoxPartner(
                      activeChat.partnerId,
                      activeChat.partnerName,
                    )
                  }
                  className="min-h-[32px] px-3 rounded-[7px] border border-[#D9B36A]/35 bg-[#182142] hover:bg-[#2A3560] text-[#D9B36A] text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t('foxTame.chooseBtn')}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Messages Thread */}
        <div className="flex-1 py-4 space-y-3 overflow-y-auto">
          {activeChat.messages.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#A9B2D0] font-serif">
              {t('connections.emptyMessages')}
            </div>
          ) : (
            activeChat.messages.map((msg) => {
              const isMe = msg.sender === 'me';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-[12px] px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
                      isMe
                        ? 'bg-[#93A7DE] text-[#1A1408]'
                        : 'bg-[#1C2547] border border-[#33406E] text-[#F4EFE0]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.timestamp && (
                    <span className="mt-1 text-[10px] text-[#A9B2D0] px-1 tabular-nums">
                      {msg.timestamp}
                    </span>
                  )}
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Composer */}
        <form
          onSubmit={handleSubmitMessage}
          className="pt-2 pb-16 flex items-center gap-2 border-t border-[#33406E]/80"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t('connections.messagePlaceholder')}
            className="flex-1 min-h-[42px] px-3.5 rounded-[10px] border border-[#33406E] bg-[#1C2547] text-sm text-[#F4EFE0] placeholder:text-[#8B95B8] focus:outline-none focus:border-[#93A7DE]"
          />
          <button
            type="submit"
            disabled={!draft.trim() || isSending}
            aria-label={t('connections.sendAria')}
            className="min-w-[44px] min-h-[42px] px-3.5 rounded-[10px] bg-[#93A7DE] hover:bg-[#C7A055] disabled:opacity-45 disabled:cursor-not-allowed text-[#1A1408] inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>
    );
  }

  return (
    <section
      aria-label={t('connections.ariaLabel')}
      className="pt-4 space-y-6 pb-8"
    >
      {/* Pending Incoming Glimmers */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#93A7DE]" />
          <h2 className="font-serif text-[16px] font-semibold text-[#F4EFE0]">
            {t('connections.incomingTitle')}
          </h2>
        </div>

        {pendingGlimmers.length === 0 ? (
          <div className="bg-[#1C2547] border border-[#33406E] rounded-[12px] p-5 text-center text-xs text-[#A9B2D0] leading-relaxed">
            {t('connections.incomingEmpty')}
          </div>
        ) : (
          <div className="space-y-2.5">
            {pendingGlimmers.map((item) => (
              <div
                key={`${item.fromAuthorId}-${item.myDiaryId}`}
                className="bg-[#1C2547] border border-[#33406E] rounded-[12px] p-4 flex items-center justify-between gap-3 shadow-[0_2px_10px_rgba(2,6,20,0.02)]"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="font-medium text-[#F4EFE0]">
                      {localizeName(item.fromAuthorName)}
                    </span>
                    <span className="text-[#93A7DE]">
                      {t('connections.sentReactionPrefix', {
                        reaction: getReactionLabelWithEmoji(item.reaction),
                      })}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A9B2D0] truncate">
                    {t('connections.incomingDiaryMeta', {
                      title: localizeDiaryTitle(item.myDiaryTitle),
                      time: formatLocalizedTime(item.reactedAt, lang),
                    })}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToDiary(item.theirDiaryId)}
                  className="min-h-[36px] px-3 rounded-[8px] bg-[#182142] hover:bg-[#2A3560] text-[#D9B36A] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  {t('connections.readTheirDiary')}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Unlocked Mutual Connections */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <Feather className="w-4 h-4 text-[#E08A6D]" />
          <h2 className="font-serif text-[16px] font-semibold text-[#F4EFE0]">
            {t('connections.partnersTitle')}
          </h2>
        </div>

        {/* Fox Taming Ritual Card */}
        <div className="bg-[#182142]/90 border border-[#D9B36A]/35 rounded-[12px] p-4 space-y-2.5 shadow-[0_2px_10px_rgba(2,6,20,0.02)]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#1C2547] border border-[#D9B36A]/25 p-1 flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={`/companions/fox-${companionStage}.png`}
                alt={t('companion.fox.name')}
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-contain select-none"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="font-serif text-[14px] font-semibold text-[#D9B36A]">
                  {t('foxTame.sectionTitle')}
                </h3>
                {foxTamingState.partnerId && (
                  <span className="text-[11px] font-medium text-[#D9B36A]">
                    {t(`foxTame.stage${foxTamingStage}Name` as const)}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#A9B2D0] leading-relaxed">
                {t('foxTame.sectionDesc')}
              </p>
            </div>
          </div>

          {unlockedConnections.length === 0 ? (
            <p className="text-xs text-[#D9B36A] pt-1">
              {t('foxTame.noConnections')}
            </p>
          ) : !foxTamingState.partnerId ? (
            <p className="text-xs text-[#D9B36A] pt-1">
              {t('foxTame.selectPrompt')}
            </p>
          ) : (
            <div className="pt-2 border-t border-[#D9B36A]/15 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-[#F4EFE0] min-w-0">
                  <span className="text-[#A9B2D0]">
                    {t('foxTame.currentPartnerLabel')}
                  </span>
                  <span aria-hidden="true" className="mx-1.5 text-[#A9B2D0]">
                    ·
                  </span>
                  <span className="font-serif font-semibold">
                    {effectiveFoxPartnerName}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={hasDoneRitualToday}
                  onClick={() =>
                    foxTamingState.partnerId &&
                    onFoxRitualSitCloser(foxTamingState.partnerId)
                  }
                  className="min-h-[36px] px-3 rounded-[8px] bg-[#D9B36A] hover:bg-[#C7A055] disabled:bg-[#1C2547] disabled:text-[#A9B2D0] disabled:border disabled:border-[#33406E] disabled:cursor-default text-[#1A1408] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {hasDoneRitualToday
                    ? t('foxTame.satCloserDoneBtn')
                    : t('foxTame.sitCloserBtn')}
                </button>
              </div>
              <p className="font-serif text-xs text-[#D9B36A] leading-relaxed">
                {t(`foxTame.stage${foxTamingStage}Quote` as const)}
              </p>
              <p className="text-[11px] text-[#A9B2D0]">
                {t('foxTame.changePartnerHint')}
              </p>
            </div>
          )}
        </div>

        {unlockedConnections.length === 0 ? (
          <div className="bg-[#1C2547] border border-[#33406E] rounded-[12px] p-5 text-center text-xs text-[#A9B2D0] leading-relaxed">
            {t('connections.partnersEmpty')}
          </div>
        ) : (
          <div className="space-y-2.5">
            {unlockedConnections.map((conn) => {
              const lastMsg = conn.messages[conn.messages.length - 1];
              const isFoxTarget = foxTamingState.partnerId === conn.partnerId;
              return (
                <div
                  key={conn.partnerId}
                  className={`bg-[#1C2547] border rounded-[12px] p-4 space-y-2.5 shadow-[0_2px_10px_rgba(2,6,20,0.02)] transition-colors ${
                    isFoxTarget
                      ? 'border-[#D9B36A]/50'
                      : 'border-[#33406E] hover:border-[#93A7DE]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectPartner(conn.partnerId)}
                    className="w-full text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-[15px] font-semibold text-[#F4EFE0] truncate">
                          {localizeName(conn.partnerName)}
                        </span>
                        <span className="text-[11px] text-[#A9B2D0]">
                          {formatLocalizedTime(conn.unlockedAt, lang)}
                        </span>
                      </div>
                      <p className="text-xs text-[#A9B2D0] truncate">
                        {lastMsg
                          ? lastMsg.text
                          : t('connections.resonatedFrom', {
                              title: localizeDiaryTitle(conn.theirDiaryTitle),
                            })}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#A9B2D0] shrink-0" />
                  </button>

                  <div className="pt-2 border-t border-[#33406E]/60 flex items-center justify-between gap-2">
                    {isFoxTarget ? (
                      <span className="text-[11px] font-medium text-[#D9B36A]">
                        {t('foxTame.selectedBadge')} ·{' '}
                        {t(`foxTame.stage${foxTamingStage}Name` as const)}
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#A9B2D0]">
                        {t('foxTame.cardSubLabel')}
                      </span>
                    )}
                    {!isFoxTarget && (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectFoxPartner(conn.partnerId, conn.partnerName)
                        }
                        className="min-h-[32px] px-2.5 rounded-[7px] border border-[#D9B36A]/30 bg-[#182142] hover:bg-[#2A3560] text-[11px] font-medium text-[#D9B36A] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                      >
                        {t('foxTame.chooseBtn')}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
