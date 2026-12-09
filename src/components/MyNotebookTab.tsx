import {FormEvent, useEffect, useState} from 'react';
import {
  Check,
  Cloud,
  LogOut,
  Pencil,
  RefreshCw,
  ShieldBan,
  X,
} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import {getSupabaseEnvDiagnostic} from '../lib/supabase';
import {computeWritingDaysFromDiaries} from '../services/supabaseSync';
import {
  BlockedUserItem,
  CompanionEvent,
  DiaryEntry,
  FoxTamingStage,
  UserProfile,
} from '../types/diary';
import {
  type CompanionKey,
  type CompanionProgressStats,
} from '../utils/companionProgress';
import type {AuthActionResult} from './AuthModal';
import {AndroidApkDownloadButton} from './AndroidApkDownloadButton';
import {DiaryCard} from './DiaryCard';
import {GlimmerCompanionCard} from './GlimmerCompanionCard';
import {IOSPwaGuide} from './IOSPwaGuide';
import {PWAInstallButton} from './PWAInstallButton';

interface MyNotebookTabProps {
  currentUserId: string | null;
  profile: UserProfile;
  myDiaries: DiaryEntry[];
  guestDiaries?: DiaryEntry[];
  companionStats: CompanionProgressStats;
  selectedCompanion?: CompanionKey;
  foxTamingStage?: FoxTamingStage;
  foxPartnerName?: string | null;
  activeEvent?: CompanionEvent | null;
  onSelectCompanion?: (companion: CompanionKey) => void;
  blockedUsers: BlockedUserItem[];
  isSupabaseReady: boolean;
  authEmail: string | null;
  isSyncing: boolean;
  syncError: string | null;
  syncNotice: string | null;
  onUpdateProfile: (updates: {nickname: string; bio: string}) => void;
  onUnblockUser: (userId: string) => void;
  onSignIn: (email: string, password: string) => Promise<AuthActionResult>;
  onSignUp: (
    email: string,
    password: string,
    nickname?: string,
  ) => Promise<AuthActionResult>;
  onSignOut: () => Promise<void>;
  onManualSync: () => Promise<void>;
  onReplayWelcomeHint?: () => void;
}

export function MyNotebookTab({
  currentUserId,
  profile,
  myDiaries,
  guestDiaries = [],
  companionStats,
  selectedCompanion,
  foxTamingStage = 0,
  foxPartnerName = null,
  activeEvent = null,
  onSelectCompanion,
  blockedUsers,
  isSupabaseReady,
  authEmail,
  isSyncing,
  syncError,
  syncNotice,
  onUpdateProfile,
  onUnblockUser,
  onSignIn,
  onSignUp,
  onSignOut,
  onManualSync,
  onReplayWelcomeHint,
}: MyNotebookTabProps) {
  const {t} = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [nicknameDraft, setNicknameDraft] = useState(profile.nickname);
  const [bioDraft, setBioDraft] = useState(profile.bio);

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [signupNicknameInput, setSignupNicknameInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  useEffect(() => {
    setIsEditing(false);
    setNicknameDraft(profile.nickname);
    setBioDraft(profile.bio);
  }, [currentUserId, profile.nickname, profile.bio]);

  const handleStartEdit = () => {
    setNicknameDraft(profile.nickname);
    setBioDraft(profile.bio);
    setIsEditing(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = nicknameDraft.trim() || t('app.anonymousPenpal');
    const cleanBio = bioDraft.trim();
    onUpdateProfile({nickname: cleanName, bio: cleanBio});
    setIsEditing(false);
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);

    if (!isSupabaseReady) {
      setAuthError(
        t('notebook.supabaseSetupError', {
          diagnostic: getSupabaseEnvDiagnostic(),
        }),
      );
      return;
    }

    const cleanEmail = emailInput.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setAuthError(t('auth.errorInvalidEmail'));
      return;
    }
    if (passwordInput.length < 6) {
      setAuthError(t('auth.errorShortPassword'));
      return;
    }

    setAuthBusy(true);
    const result =
      authMode === 'signin'
        ? await onSignIn(cleanEmail, passwordInput)
        : await onSignUp(
            cleanEmail,
            passwordInput,
            signupNicknameInput.trim() || undefined,
          );
    setAuthBusy(false);

    if (result.error) {
      setAuthError(result.error);
    } else if (result.notice) {
      setAuthNotice(result.notice);
    }
  };

  const writingDays = computeWritingDaysFromDiaries(myDiaries);
  const displayNickname =
    profile.nickname === '匿名筆友'
      ? t('app.anonymousPenpal')
      : profile.nickname;

  return (
    <section aria-label={t('notebook.ariaLabel')} className="pt-4 space-y-5 pb-8">
      {!currentUserId ? (
        <>
          <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-5 shadow-[0_2px_12px_rgba(44,42,41,0.03)] space-y-4">
            <div className="space-y-1">
              <h2 className="font-serif text-[17px] font-semibold text-[#2C2A29]">
                {t('notebook.cloudTitle')}
              </h2>
              <p className="text-xs text-[#7A756E] leading-relaxed">
                {t('notebook.cloudDesc')}
              </p>
            </div>

            <div className="grid grid-cols-2 p-1 rounded-[10px] bg-[#F3EFE6] border border-[#E6E1D6]">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setAuthError(null);
                  setAuthNotice(null);
                }}
                className={`min-h-[34px] rounded-[7px] text-xs font-medium cursor-pointer transition-colors ${
                  authMode === 'signin'
                    ? 'bg-[#FFFDF9] text-[#2C2A29] shadow-sm'
                    : 'text-[#7A756E]'
                }`}
              >
                {t('auth.tabSignIn')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthError(null);
                  setAuthNotice(null);
                }}
                className={`min-h-[34px] rounded-[7px] text-xs font-medium cursor-pointer transition-colors ${
                  authMode === 'signup'
                    ? 'bg-[#FFFDF9] text-[#2C2A29] shadow-sm'
                    : 'text-[#7A756E]'
                }`}
              >
                {t('auth.tabSignUp')}
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === 'signup' && (
                <input
                  type="text"
                  value={signupNicknameInput}
                  onChange={(e) => setSignupNicknameInput(e.target.value)}
                  maxLength={20}
                  placeholder={t('auth.nicknameLabel')}
                  className="w-full min-h-[40px] px-3 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 text-xs text-[#2C2A29] focus:outline-none focus:border-[#5C6B54]"
                />
              )}
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
                placeholder={t('auth.emailLabel')}
                className="w-full min-h-[40px] px-3 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 text-xs text-[#2C2A29] focus:outline-none focus:border-[#5C6B54]"
              />
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
                minLength={6}
                placeholder={t('auth.passwordLabel')}
                className="w-full min-h-[40px] px-3 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 text-xs text-[#2C2A29] focus:outline-none focus:border-[#5C6B54]"
              />

              {authError && (
                <p role="alert" className="text-xs text-[#9E4737]">
                  {authError}
                </p>
              )}
              {authNotice && (
                <p role="status" className="text-xs text-[#5C6B54]">
                  {authNotice}
                </p>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="w-full min-h-[42px] rounded-[8px] bg-[#5C6B54] hover:bg-[#4D5B46] disabled:opacity-60 text-[#FFFDF9] text-xs font-medium cursor-pointer transition-colors"
              >
                {authBusy
                  ? t('auth.busyBtn')
                  : authMode === 'signin'
                    ? t('auth.tabSignIn')
                    : t('auth.submitSignUp')}
              </button>
            </form>
          </div>

          {guestDiaries.length > 0 && (
            <div className="space-y-3">
              <div className="space-y-1">
                <h3 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
                  {t('notebook.guestLocalTitle', {count: guestDiaries.length})}
                </h3>
                <p className="text-xs text-[#7A756E] leading-relaxed">
                  {t('notebook.guestLocalHint')}
                </p>
              </div>
              <div className="space-y-3">
                {guestDiaries.map((diary) => (
                  <DiaryCard
                    key={`guest-${diary.id}`}
                    diary={{
                      ...diary,
                      authorName: t('notebook.guestAuthorLabel'),
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Profile Card */}
          <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-5 shadow-[0_2px_12px_rgba(44,42,41,0.03)] space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-[18px] font-semibold text-[#2C2A29] truncate">
                    {displayNickname}
                  </h2>
                  <span className="text-[11px] px-2 py-0.5 rounded-[6px] bg-[#EFECE2] text-[#4A5D4E] font-medium whitespace-nowrap tabular-nums">
                    {t('notebook.writingDaysBadge', {days: writingDays})}
                  </span>
                </div>
                {authEmail && (
                  <p className="text-[11px] text-[#7A756E] truncate">
                    {authEmail}
                  </p>
                )}
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={handleStartEdit}
                  className="min-h-[34px] px-2.5 rounded-[7px] border border-[#E6E1D6] bg-[#F9F7F2] hover:bg-[#EFECE2] text-xs text-[#7A756E] hover:text-[#2C2A29] inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                >
                  <Pencil className="w-3 h-3" />
                  <span>{t('notebook.editProfileBtn')}</span>
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-3">
                <div>
                  <label
                    htmlFor="profile-nickname"
                    className="block text-xs text-[#7A756E] mb-1"
                  >
                    {t('notebook.nicknameField')}
                  </label>
                  <input
                    id="profile-nickname"
                    type="text"
                    value={nicknameDraft}
                    onChange={(e) => setNicknameDraft(e.target.value)}
                    maxLength={20}
                    className="w-full min-h-[38px] px-3 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 text-xs text-[#2C2A29] focus:outline-none focus:border-[#5C6B54]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="profile-bio"
                    className="block text-xs text-[#7A756E] mb-1"
                  >
                    {t('notebook.bioField')}
                  </label>
                  <textarea
                    id="profile-bio"
                    value={bioDraft}
                    onChange={(e) => setBioDraft(e.target.value)}
                    rows={2}
                    maxLength={120}
                    placeholder={t('notebook.bioPlaceholder')}
                    className="w-full px-3 py-2 rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 text-xs text-[#2C2A29] resize-none focus:outline-none focus:border-[#5C6B54]"
                  />
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="min-h-[36px] px-3 rounded-[8px] border border-[#E6E1D6] text-xs text-[#7A756E] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>{t('card.cancel')}</span>
                  </button>
                  <button
                    type="submit"
                    className="min-h-[36px] px-3.5 rounded-[8px] bg-[#5C6B54] text-[#FFFDF9] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{t('notebook.saveBtn')}</span>
                  </button>
                </div>
              </form>
            ) : (
              <p className="text-xs text-[#7A756E] leading-relaxed">
                {profile.bio || t('notebook.defaultBio')}
              </p>
            )}

            {/* Cloud Sync & Sign Out Actions */}
            <div className="pt-3 border-t border-[#E6E1D6]/80 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => void onManualSync()}
                disabled={isSyncing}
                className="min-h-[36px] px-3 rounded-[8px] border border-[#4A5D4E]/35 bg-[#EFECE2] hover:bg-[#E5E0D3] disabled:opacity-60 text-[#4A5D4E] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                {isSyncing ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Cloud className="w-3.5 h-3.5" />
                )}
                <span>
                  {isSyncing
                    ? t('notebook.syncingBtn')
                    : t('notebook.syncNowBtn')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void onSignOut()}
                className="min-h-[36px] px-3 rounded-[8px] border border-[#E6E1D6] bg-[#FFFDF9] hover:bg-[#F3EFE6] text-xs text-[#7A756E] hover:text-[#2C2A29] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t('notebook.signOutBtn')}</span>
              </button>
            </div>

            {syncError && (
              <p role="alert" className="text-xs text-[#9E4737]">
                {syncError}
              </p>
            )}
            {syncNotice && (
              <p role="status" className="text-xs text-[#5C6B54]">
                {syncNotice}
              </p>
            )}
          </div>

          {/* Companion Widget */}
          <GlimmerCompanionCard
            stats={companionStats}
            selectedCompanion={selectedCompanion}
            foxTamingStage={foxTamingStage}
            foxPartnerName={foxPartnerName}
            activeEvent={activeEvent}
            onSelectCompanion={onSelectCompanion}
          />

          {/* My Diaries History */}
          <div className="space-y-3">
            <h3 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              {t('notebook.myDiariesTitle', {count: myDiaries.length})}
            </h3>
            {myDiaries.length === 0 ? (
              <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-6 text-center text-xs text-[#7A756E]">
                {t('notebook.emptyDiaries')}
              </div>
            ) : (
              <div className="space-y-4">
                {myDiaries.map((diary) => (
                  <DiaryCard
                    key={diary.id}
                    diary={diary}
                    currentUserId={currentUserId}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Blocked Users Management */}
          {blockedUsers.length > 0 && (
            <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-[12px] p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#2C2A29]">
                <ShieldBan className="w-3.5 h-3.5 text-[#9E4737]" />
                <span>
                  {t('notebook.blockedTitle', {count: blockedUsers.length})}
                </span>
              </div>
              <div className="space-y-2">
                {blockedUsers.map((item) => (
                  <div
                    key={item.userId}
                    className="flex items-center justify-between gap-2 text-xs py-1.5 border-t border-[#E6E1D6]/60 first:border-t-0"
                  >
                    <span className="text-[#2C2A29] truncate">
                      {item.name === '匿名筆友'
                        ? t('app.anonymousPenpal')
                        : item.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUnblockUser(item.userId)}
                      className="min-h-[30px] px-2.5 rounded-[6px] border border-[#E6E1D6] bg-[#F9F7F2] hover:bg-[#EFECE2] text-[11px] text-[#5C6B54] cursor-pointer shrink-0"
                    >
                      {t('notebook.unblockBtn')}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Install & App Options */}
      <div className="space-y-3 pt-2">
        <PWAInstallButton variant="card" />
        <AndroidApkDownloadButton variant="card" />
        <IOSPwaGuide variant="card" />
      </div>

      {onReplayWelcomeHint && (
        <div className="pt-1 text-center">
          <button
            type="button"
            onClick={onReplayWelcomeHint}
            className="min-h-[36px] px-2 text-[11px] text-[#7A756E] hover:text-[#4A5D4E] underline underline-offset-2 transition-colors cursor-pointer"
          >
            {t('welcome.replayLink')}
          </button>
        </div>
      )}
    </section>
  );
}
