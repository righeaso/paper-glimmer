import {FormEvent, useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Feather,
  Send,
  Sparkles,
} from 'lucide-react';
import {REACTION_OPTIONS} from '../data/diaryConstants';
import {
  IncomingGlimmer,
  ReactionKey,
  SafetyTarget,
  UnlockedConnection,
} from '../types/diary';

interface ConnectionsTabProps {
  pendingGlimmers: IncomingGlimmer[];
  unlockedConnections: UnlockedConnection[];
  activePartnerId: string | null;
  onSelectPartner: (partnerId: string | null) => void;
  onJumpToDiary: (diaryId: string) => void;
  onSendMessage: (partnerId: string, text: string) => void;
  onReportPartner?: (target: SafetyTarget) => void;
  onBlockPartner?: (target: SafetyTarget) => void;
}

function getReactionLabelWithEmoji(reaction: ReactionKey): string {
  const found = REACTION_OPTIONS.find((item) => item.key === reaction);
  return found ? `${found.label} ${found.emoji}` : reaction;
}

export function ConnectionsTab({
  pendingGlimmers,
  unlockedConnections,
  activePartnerId,
  onSelectPartner,
  onJumpToDiary,
  onSendMessage,
  onReportPartner,
  onBlockPartner,
}: ConnectionsTabProps) {
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeChat = unlockedConnections.find(
    (conn) => conn.partnerId === activePartnerId,
  );

  useEffect(() => {
    if (activeChat) {
      messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  }, [activeChat, activeChat?.messages.length]);

  const handleSubmitMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!activeChat) return;
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(activeChat.partnerId, trimmed);
    setDraft('');
  };

  if (activeChat) {
    return (
      <section
        aria-label="專屬對話空間"
        className="pt-2 flex flex-col min-h-[calc(100vh-160px)]"
      >
        {/* Chat Sub-Header */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6E1D6]">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => onSelectPartner(null)}
              className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-[#7A756E] hover:text-[#2C2A29] rounded-[10px] transition-colors cursor-pointer shrink-0"
              aria-label="返回心意連結列表"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-[17px] font-semibold text-[#2C2A29] truncate">
                {activeChat.partnerName}
              </h2>
              <p className="text-[11px] text-[#7A756E] truncate">
                {activeChat.unlockedAt} 開啟對話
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
                    targetName: activeChat.partnerName,
                    source: 'chat',
                  })
                }
                className="min-h-[32px] px-2.5 rounded-[6px] border border-[#E6E1D6] bg-[#FFFDF9] hover:bg-[#F2ECE0] text-[11px] font-medium text-[#7A756E] hover:text-[#2C2A29] transition-colors whitespace-nowrap cursor-pointer"
              >
                檢舉
              </button>
            )}
            {onBlockPartner && (
              <button
                type="button"
                onClick={() =>
                  onBlockPartner({
                    targetUserId: activeChat.partnerId,
                    targetName: activeChat.partnerName,
                    source: 'chat',
                  })
                }
                className="min-h-[32px] px-2.5 rounded-[6px] border border-[#E6E1D6] bg-[#FFFDF9] hover:bg-[#9E4737]/10 hover:border-[#9E4737]/40 text-[11px] font-medium text-[#7A756E] hover:text-[#9E4737] transition-colors whitespace-nowrap cursor-pointer"
              >
                封鎖
              </button>
            )}
          </div>
        </div>

        {/* Mutual Glimmer Context Card */}
        <div className="mt-3 bg-[#FFFDF9] border border-[#E6E1D6] rounded-[10px] p-3.5 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 text-[#5C6B54] font-medium">
            <span>彼此留下的微光印記</span>
            <button
              type="button"
              onClick={() => onJumpToDiary(activeChat.theirDiaryId)}
              className="text-[11px] underline underline-offset-2 text-[#5C6B54] hover:text-[#2C2A29] cursor-pointer"
            >
              重讀對方日記
            </button>
          </div>
          <p className="text-[#7A756E] leading-relaxed">
            對方對你的〈{activeChat.myDiaryTitle}〉送出「
            {getReactionLabelWithEmoji(activeChat.partnerReactionToMe)}」；你對〈
            {activeChat.theirDiaryTitle}〉送出「
            {getReactionLabelWithEmoji(activeChat.myReactionToThem)}」。
          </p>
        </div>

        {/* Messages Thread */}
        <div className="flex-1 py-4 space-y-3 overflow-y-auto">
          {activeChat.messages.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#7A756E] font-serif">
              你們已經交換了微光，寫下第一句安靜的問候吧。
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
                        ? 'bg-[#5C6B54] text-[#FFFDF9]'
                        : 'bg-[#FFFDF9] border border-[#E6E1D6] text-[#2C2A29]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.timestamp && (
                    <span className="mt-1 text-[10px] text-[#7A756E] px-1 tabular-nums">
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
          className="pt-2 pb-16 flex items-center gap-2 border-t border-[#E6E1D6]/80"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="寫一句溫暖的訊息…"
            className="flex-1 min-h-[42px] px-3.5 rounded-[10px] border border-[#E6E1D6] bg-[#FFFDF9] text-sm text-[#2C2A29] placeholder:text-[#B5AEA4] focus:outline-none focus:border-[#5C6B54]"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="送出訊息"
            className="min-w-[44px] min-h-[42px] px-3.5 rounded-[10px] bg-[#5C6B54] hover:bg-[#4D5B46] disabled:opacity-45 text-[#FFFDF9] inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>
    );
  }

  return (
    <section aria-label="心意連結" className="pt-4 space-y-6 pb-8">
      {/* Pending Incoming Glimmers */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#5C6B54]" />
          <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
            收到的微光回應
          </h2>
        </div>

        {pendingGlimmers.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-5 text-center text-xs text-[#7A756E] leading-relaxed">
            目前沒有待回應的微光。寫下日記並對有共鳴的文章送出回應，就有機會開啟一對一對話。
          </div>
        ) : (
          <div className="space-y-2.5">
            {pendingGlimmers.map((item) => (
              <div
                key={`${item.fromAuthorId}-${item.myDiaryId}`}
                className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-4 flex items-center justify-between gap-3 shadow-[0_2px_10px_rgba(44,42,41,0.02)]"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="font-medium text-[#2C2A29]">
                      {item.fromAuthorName}
                    </span>
                    <span className="text-[#5C6B54]">
                      送出了 {getReactionLabelWithEmoji(item.reaction)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7A756E] truncate">
                    給你的〈{item.myDiaryTitle}〉 · {item.reactedAt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToDiary(item.theirDiaryId)}
                  className="min-h-[36px] px-3 rounded-[8px] bg-[#EFECE2] hover:bg-[#E5E0D3] text-[#4A5D4E] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  去讀他的日記
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Unlocked Mutual Connections */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <Feather className="w-4 h-4 text-[#9E4737]" />
          <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
            已開啟的一對一筆友
          </h2>
        </div>

        {unlockedConnections.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-5 text-center text-xs text-[#7A756E] leading-relaxed">
            尚未解鎖雙向對話。當你與某位作者彼此送出心意回應後，這裡會為你們保留專屬的書信對話空間。
          </div>
        ) : (
          <div className="space-y-2.5">
            {unlockedConnections.map((conn) => {
              const lastMsg = conn.messages[conn.messages.length - 1];
              return (
                <button
                  key={conn.partnerId}
                  type="button"
                  onClick={() => onSelectPartner(conn.partnerId)}
                  className="w-full text-left bg-[#FFFDF9] border border-[#E6E1D6] hover:border-[#5C6B54]/50 rounded-[12px] p-4 flex items-center justify-between gap-3 shadow-[0_2px_10px_rgba(44,42,41,0.02)] cursor-pointer transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-[15px] font-semibold text-[#2C2A29] truncate">
                        {conn.partnerName}
                      </span>
                      <span className="text-[11px] text-[#7A756E]">
                        {conn.unlockedAt}
                      </span>
                    </div>
                    <p className="text-xs text-[#7A756E] truncate">
                      {lastMsg
                        ? lastMsg.text
                        : `因〈${conn.theirDiaryTitle}〉產生共鳴`}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#7A756E] shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
