import {FormEvent, useState} from 'react';
import {X} from 'lucide-react';
import {getSupabaseEnvDiagnostic} from '../lib/supabase';

export interface AuthActionResult {
  error: string | null;
  notice?: string;
}

interface AuthModalProps {
  isOpen: boolean;
  isSupabaseReady: boolean;
  onClose: () => void;
  onNavigateToPrivacy: () => void;
  onSignIn: (email: string, password: string) => Promise<AuthActionResult>;
  onSignUp: (
    email: string,
    password: string,
    nickname?: string,
  ) => Promise<AuthActionResult>;
}

export function AuthModal({
  isOpen,
  isSupabaseReady,
  onClose,
  onNavigateToPrivacy,
  onSignIn,
  onSignUp,
}: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setNoticeMsg(null);

    if (!isSupabaseReady) {
      setErrorMsg(
        `尚未設定 Supabase 環境變數（${getSupabaseEnvDiagnostic()}）。`,
      );
      return;
    }

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('請輸入有效的電子信箱。');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('密碼至少需 6 個字元。');
      return;
    }

    setBusy(true);
    const result =
      mode === 'signin'
        ? await onSignIn(cleanEmail, password)
        : await onSignUp(cleanEmail, password, nickname.trim() || undefined);
    setBusy(false);

    if (result.error) {
      setErrorMsg(result.error);
    } else if (result.notice) {
      setNoticeMsg(result.notice);
    } else {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 bg-[#2C2A29]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="w-full max-w-[400px] bg-[#FFFDF9] border border-[#E6E1D6] rounded-[16px] p-6 shadow-[0_16px_48px_rgba(44,42,41,0.18)] space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2
              id="auth-modal-title"
              className="font-serif text-[19px] font-semibold text-[#2C2A29]"
            >
              {mode === 'signin' ? '回到紙間微光' : '建立你的紙間帳號'}
            </h2>
            <p className="text-xs text-[#7A756E] leading-relaxed">
              {mode === 'signin'
                ? '登入後即可完整瀏覽日記牆、寫下心情並送出微光回應。'
                : '只需電子信箱即可加入，所有心事都在安靜的紙頁之間。'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉登入視窗"
            className="min-w-[34px] min-h-[34px] -mr-1 -mt-1 rounded-[8px] flex items-center justify-center text-[#7A756E] hover:text-[#2C2A29] hover:bg-[#F2ECE0] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="grid grid-cols-2 p-1 rounded-[10px] bg-[#F3EFE6] border border-[#E6E1D6]">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMsg(null);
              setNoticeMsg(null);
            }}
            className={`min-h-[36px] rounded-[8px] text-xs font-medium transition-colors cursor-pointer ${
              mode === 'signin'
                ? 'bg-[#FFFDF9] text-[#2C2A29] shadow-sm'
                : 'text-[#7A756E] hover:text-[#2C2A29]'
            }`}
          >
            登入帳號
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg(null);
              setNoticeMsg(null);
            }}
            className={`min-h-[36px] rounded-[8px] text-xs font-medium transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-[#FFFDF9] text-[#2C2A29] shadow-sm'
                : 'text-[#7A756E] hover:text-[#2C2A29]'
            }`}
          >
            註冊新帳號
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label
                htmlFor="auth-modal-nickname"
                className="block text-xs text-[#7A756E] mb-1"
              >
                筆友暱稱（選填）
              </label>
              <input
                id="auth-modal-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                maxLength={20}
                placeholder="例如：月下茶席"
                className="w-full min-h-[42px] px-3 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 text-sm text-[#2C2A29] placeholder:text-[#B5AEA4] focus:outline-none focus:border-[#5C6B54]"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-modal-email"
              className="block text-xs text-[#7A756E] mb-1"
            >
              電子信箱
            </label>
            <input
              id="auth-modal-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full min-h-[42px] px-3 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 text-sm text-[#2C2A29] placeholder:text-[#B5AEA4] focus:outline-none focus:border-[#5C6B54]"
            />
          </div>

          <div>
            <label
              htmlFor="auth-modal-password"
              className="block text-xs text-[#7A756E] mb-1"
            >
              密碼（至少 6 碼）
            </label>
            <input
              id="auth-modal-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete={
                mode === 'signin' ? 'current-password' : 'new-password'
              }
              placeholder="••••••"
              className="w-full min-h-[42px] px-3 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 text-sm text-[#2C2A29] placeholder:text-[#B5AEA4] focus:outline-none focus:border-[#5C6B54]"
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="text-xs text-[#9E4737] bg-[#9E4737]/8 border border-[#9E4737]/20 rounded-[8px] px-3 py-2 leading-relaxed"
            >
              {errorMsg}
            </p>
          )}

          {noticeMsg && (
            <p
              role="status"
              className="text-xs text-[#5C6B54] bg-[#5C6B54]/10 border border-[#5C6B54]/25 rounded-[8px] px-3 py-2 leading-relaxed"
            >
              {noticeMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full min-h-[44px] rounded-[10px] bg-[#5C6B54] hover:bg-[#4D5B46] disabled:opacity-60 text-[#FFFDF9] text-sm font-medium transition-colors cursor-pointer"
          >
            {busy
              ? '處理中…'
              : mode === 'signin'
                ? '登入並同步日記'
                : '註冊並加入'}
          </button>
        </form>

        <p className="text-[11px] text-[#7A756E] text-center leading-relaxed">
          繼續即表示同意我們的
          <button
            type="button"
            onClick={onNavigateToPrivacy}
            className="text-[#5C6B54] hover:text-[#2C2A29] underline underline-offset-2 mx-1 cursor-pointer"
          >
            隱私權政策
          </button>
          ，我們不會公開顯示你的信箱。
        </p>
      </div>
    </div>
  );
}
