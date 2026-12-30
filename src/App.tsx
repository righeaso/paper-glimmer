import {useCallback, useEffect, useRef, useState} from 'react';
import {BookMarked, HeartHandshake, PenLine, Sparkles, X} from 'lucide-react';
import {AndroidApkDownloadButton} from './components/AndroidApkDownloadButton';
import {IOSPwaGuide} from './components/IOSPwaGuide';
import {AuthModal, type AuthActionResult} from './components/AuthModal';
import {BgmToggle} from './components/BgmToggle';
import {CompanionScene} from './components/CompanionScene';
import {ConnectionsTab} from './components/ConnectionsTab';
import {DiaryWall} from './components/DiaryWall';
import {MyNotebookTab} from './components/MyNotebookTab';
import {PrivacyPolicyPage} from './components/PrivacyPolicyPage';
import {PWAInstallButton} from './components/PWAInstallButton';
import {SafetyModals} from './components/SafetyModals';
import {BackgroundPlanets, SparkleStar} from './components/StarDecor';
import {UnlockBanner} from './components/UnlockBanner';
import {WelcomeHintCard} from './components/WelcomeHintCard';
import {WriteDiary} from './components/WriteDiary';
import {DEFAULT_EMPTY_PROFILE} from './data/diaryConstants';
import {useLanguage} from './i18n/LanguageContext';
import {LANGUAGE_LABELS, SUPPORTED_LANGUAGES} from './i18n/translations';
import {
  getSupabaseEnvDiagnostic,
  isSupabaseConfigured,
  supabase,
} from './lib/supabase';
import {
  computeWritingDaysFromDiaries,
  loadPublicDiariesFromSupabase,
  loadUserSnapshotFromSupabase,
  syncMessageToSupabase,
  syncProfileToSupabase,
  syncReactionToSupabase,
  syncUpdateDiaryToSupabase,
  syncUpsertDiaryToSupabase,
} from './services/supabaseSync';
import {
  EMPTY_FOX_TAMING_STATE,
  GUEST_AUTHOR_ID,
  getDiaryMergeFingerprint,
  hasSeenWelcomeHint,
  loadFoxTamingState,
  loadGuestDiaries,
  loadMergedGuestMeta,
  loadUserCache,
  markWelcomeHintSeen,
  purgeForeignUserCaches,
  removeGuestDiariesByIds,
  saveFoxTamingState,
  saveGuestDiaries,
  saveMergedGuestMeta,
  saveUserBlockedUsersCache,
  saveUserConnectionsCache,
  saveUserDiariesCache,
  saveUserProfileCache,
} from './services/userStorage';
import {
  BlockedUserItem,
  CompanionEvent,
  DiaryEntry,
  FoxTamingState,
  IncomingGlimmer,
  MoodFilter,
  MoodTag,
  ReactionKey,
  SafetyTarget,
  TabKey,
  UnlockedConnection,
  UserProfile,
} from './types/diary';
import {
  type CompanionKey,
  type CompanionProgressStats,
  getCompanionStage,
  getFoxTamingStage,
} from './utils/companionProgress';

function formatCurrentTime(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function formatTodayDateKey(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function generateDiaryId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const MIN_DIARY_CONTENT_LEN = 5;
const SUBMIT_COOLDOWN_MS = 1500;

function isOwnedByActor(diary: DiaryEntry, actorId: string): boolean {
  return diary.authorId === actorId || diary.userId === actorId;
}

export default function App() {
  const {language, setLanguage, t} = useLanguage();
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [activeTab, setActiveTab] = useState<TabKey>('wall');
  const [activeFilter, setActiveFilter] = useState<MoodFilter>('全部');

  const [userProfile, setUserProfile] = useState<UserProfile>(
    DEFAULT_EMPTY_PROFILE,
  );
  const [myDiaries, setMyDiaries] = useState<DiaryEntry[]>([]);
  const [wallDiaries, setWallDiaries] = useState<DiaryEntry[]>([]);

  const [pendingGlimmers, setPendingGlimmers] = useState<IncomingGlimmer[]>([]);
  const [unlockedConnections, setUnlockedConnections] = useState<
    UnlockedConnection[]
  >([]);

  const [highlightedDiaryId, setHighlightedDiaryId] = useState<string | null>(
    null,
  );
  const [activePartnerId, setActivePartnerId] = useState<string | null>(null);

  const [bannerInfo, setBannerInfo] = useState<{
    partnerId: string;
    partnerName: string;
  } | null>(null);

  const [authUserId, setAuthUserId] = useState<string | null>(null);
  const [authEmail, setAuthEmail] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [blockedUsers, setBlockedUsers] = useState<BlockedUserItem[]>([]);
  const [reportTarget, setReportTarget] = useState<SafetyTarget | null>(null);
  const [blockTarget, setBlockTarget] = useState<SafetyTarget | null>(null);
  const [safetyNotice, setSafetyNotice] = useState<string | null>(null);
  const [isPublicWallLoading, setIsPublicWallLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [guestDiaries, setGuestDiaries] = useState<DiaryEntry[]>(() =>
    loadGuestDiaries(),
  );
  const [mergeFeedback, setMergeFeedback] = useState<{
    type: 'success' | 'error';
    count: number;
    errorDetail?: string;
  } | null>(null);
  const [isWelcomeVisible, setIsWelcomeVisible] = useState(false);
  const [selectedCompanion, setSelectedCompanion] = useState<CompanionKey>(() => {
    if (typeof window === 'undefined') return 'prince';
    try {
      const saved = window.localStorage.getItem('pg_companion');
      if (saved === 'prince' || saved === 'rose' || saved === 'fox') {
        return saved;
      }
    } catch {
      // Ignore storage read errors
    }
    return 'prince';
  });

  const [pendingReactionDiaryIds, setPendingReactionDiaryIds] = useState<
    string[]
  >([]);
  const [foxTamingState, setFoxTamingState] = useState<FoxTamingState>(
    EMPTY_FOX_TAMING_STATE,
  );
  const [companionEvent, setCompanionEvent] = useState<CompanionEvent | null>(
    null,
  );

  const bannerTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const companionEventTimerRef = useRef<number | null>(null);
  const activeAuthIdRef = useRef<string | null>(null);
  const foxTamingStateRef = useRef<FoxTamingState>(foxTamingState);
  foxTamingStateRef.current = foxTamingState;
  const pendingReactionRef = useRef<Set<string>>(new Set());
  const lastReactionAtRef = useRef<Map<string, number>>(new Map());
  const isPublishingDiaryRef = useRef(false);
  const lastPublishedDiaryRef = useRef<{signature: string; at: number} | null>(
    null,
  );
  const isUpdatingDiaryRef = useRef(false);
  const lastUpdatedDiaryRef = useRef<{signature: string; at: number} | null>(
    null,
  );
  const isSendingMessageRef = useRef(false);
  const lastSentMessageRef = useRef<{
    partnerId: string;
    text: string;
    at: number;
  } | null>(null);
  const myDiariesRef = useRef<DiaryEntry[]>(myDiaries);
  myDiariesRef.current = myDiaries;
  const unlockedConnectionsRef =
    useRef<UnlockedConnection[]>(unlockedConnections);
  unlockedConnectionsRef.current = unlockedConnections;
  const tRef = useRef(t);
  tRef.current = t;

  const clearPendingTimers = useCallback(() => {
    if (bannerTimerRef.current) {
      window.clearTimeout(bannerTimerRef.current);
      bannerTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (companionEventTimerRef.current) {
      window.clearTimeout(companionEventTimerRef.current);
      companionEventTimerRef.current = null;
    }
  }, []);

  const triggerCompanionEvent = useCallback(
    (payload: Omit<CompanionEvent, 'id'>) => {
      if (companionEventTimerRef.current) {
        window.clearTimeout(companionEventTimerRef.current);
      }
      setCompanionEvent({
        id: Date.now() + Math.random(),
        ...payload,
      });
      companionEventTimerRef.current = window.setTimeout(() => {
        setCompanionEvent(null);
        companionEventTimerRef.current = null;
      }, 5500);
    },
    [],
  );

  const navigateTo = useCallback((path: string) => {
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    setIsAuthModalOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  /**
   * 切換帳號或登出時，徹底清空記憶體 state 與其他帳號的 localStorage 快取
   */
  const resetStateForAccount = useCallback(
    (nextUserId: string | null, metadataNickname?: string, email?: string | null) => {
      clearPendingTimers();
      purgeForeignUserCaches(nextUserId);

      setBannerInfo(null);
      setCompanionEvent(null);
      setHighlightedDiaryId(null);
      setActivePartnerId(null);
      setReportTarget(null);
      setBlockTarget(null);
      setSafetyNotice(null);
      setSyncError(null);
      setSyncNotice(null);
      setMergeFeedback(null);

      if (!nextUserId) {
        setUserProfile(DEFAULT_EMPTY_PROFILE);
        setMyDiaries([]);
        setWallDiaries([]);
        setPendingGlimmers([]);
        setUnlockedConnections([]);
        setBlockedUsers([]);
        setFoxTamingState(EMPTY_FOX_TAMING_STATE);
        setGuestDiaries(loadGuestDiaries());
        return;
      }

      const emailFallbackNick = email?.split('@')[0]?.trim();
      const fallbackNick =
        metadataNickname?.trim() ||
        emailFallbackNick ||
        DEFAULT_EMPTY_PROFILE.nickname;

      const cached = loadUserCache(nextUserId);
      const cachedMyDiaries = (cached.myDiaries ?? []).filter((d) =>
        isOwnedByActor(d, nextUserId),
      );

      const initialProfile: UserProfile = cached.profile
        ? {
            ...cached.profile,
            writingDays: computeWritingDaysFromDiaries(cachedMyDiaries),
          }
        : {
            ...DEFAULT_EMPTY_PROFILE,
            nickname: fallbackNick,
            writingDays: computeWritingDaysFromDiaries(cachedMyDiaries),
          };

      setUserProfile(initialProfile);
      setMyDiaries(cachedMyDiaries);
      setWallDiaries(cachedMyDiaries);
      setUnlockedConnections(cached.connections ?? []);
      setBlockedUsers(cached.blockedUsers ?? []);
      setFoxTamingState(loadFoxTamingState(nextUserId));
      setPendingGlimmers([]);
    },
    [clearPendingTimers],
  );

  /**
   * 雙向同步流程：
   * 1) 先讀取雲端現有資料並找出「本機有但雲端尚未寫入」的該帳號日記
   * 2) 將未同步的本機日記 upsert 上傳至 Supabase
   * 3) 合併雲端與本機資料（絕不用空的雲端陣列覆蓋本機日記），若寫入失敗則保留本機並顯示具體錯誤
   */
  const syncFromCloud = useCallback(
    async (
      userId: string,
      metadataNickname?: string,
      showSuccessNotice = false,
      email?: string | null,
    ) => {
      setIsSyncing(true);
      setSyncError(null);
      setSyncNotice(null);

      const emailFallbackNick = email?.split('@')[0]?.trim();
      const fallbackForUser: UserProfile = {
        ...DEFAULT_EMPTY_PROFILE,
        nickname:
          metadataNickname?.trim() ||
          emailFallbackNick ||
          DEFAULT_EMPTY_PROFILE.nickname,
        writingDays: 0,
      };

      // Gather all local diaries strictly owned by this userId (memory + user-scoped cache)
      const cachedBefore = loadUserCache(userId);
      const localMap = new Map<string, DiaryEntry>();
      for (const d of cachedBefore.myDiaries ?? []) {
        if (isOwnedByActor(d, userId)) {
          localMap.set(d.id, d);
        }
      }
      for (const d of myDiariesRef.current) {
        if (isOwnedByActor(d, userId)) {
          localMap.set(d.id, d);
        }
      }
      const localOwnedDiaries = Array.from(localMap.values());

      // Check unmerged guest diaries in localStorage before reading cloud snapshot
      const pendingGuestDiaries = loadGuestDiaries();
      const mergedMeta = loadMergedGuestMeta(userId);
      const mergedFingerprints = new Set(mergedMeta.fingerprints);
      const mergedDiaryIds = new Set(mergedMeta.diaryIds);

      // Step 1: Fetch current remote snapshot
      const initialFetch = await loadUserSnapshotFromSupabase(
        userId,
        fallbackForUser,
      );

      if (activeAuthIdRef.current !== userId) {
        return;
      }

      if (initialFetch.error || !initialFetch.data) {
        setIsSyncing(false);
        const errMessage =
          initialFetch.error || tRef.current('sync.cloudReadErrorFallback');
        if (pendingGuestDiaries.length > 0) {
          // Keep guest diaries untouched in localStorage when cloud fetch/merge fails
          setMergeFeedback({
            type: 'error',
            count: pendingGuestDiaries.length,
            errorDetail: errMessage,
          });
        } else {
          setSyncError(errMessage);
        }
        return;
      }

      let remoteData = initialFetch.data;
      const remoteMyDiariesInitial = remoteData.diaries.filter((d) =>
        isOwnedByActor(d, userId),
      );
      const remoteMyIds = new Set(remoteMyDiariesInitial.map((d) => d.id));

      // Deduplicate pending guest diaries against remote diaries, local owned diaries, and previously merged fingerprints
      const resolvedAuthorName =
        remoteData.profile?.nickname || fallbackForUser.nickname;
      const knownIdSet = new Set<string>([
        ...remoteMyIds,
        ...localOwnedDiaries.map((d) => d.id),
        ...mergedDiaryIds,
      ]);
      const knownFingerprintSet = new Set<string>([
        ...remoteMyDiariesInitial.map((d) => getDiaryMergeFingerprint(d)),
        ...localOwnedDiaries.map((d) => getDiaryMergeFingerprint(d)),
        ...mergedFingerprints,
      ]);

      const alreadyMergedGuestIds: string[] = [];
      const guestsToUpload: {originalGuestId: string; entry: DiaryEntry}[] = [];

      for (const guestEntry of pendingGuestDiaries) {
        const fp = getDiaryMergeFingerprint(guestEntry);
        if (knownIdSet.has(guestEntry.id) || knownFingerprintSet.has(fp)) {
          alreadyMergedGuestIds.push(guestEntry.id);
          mergedDiaryIds.add(guestEntry.id);
          mergedFingerprints.add(fp);
          continue;
        }

        const safeId = UUID_REGEX.test(guestEntry.id)
          ? guestEntry.id
          : generateDiaryId();
        const authoredGuestDiary: DiaryEntry = {
          ...guestEntry,
          id: safeId,
          authorId: userId,
          userId,
          authorName: resolvedAuthorName,
          isMine: true,
        };
        knownIdSet.add(safeId);
        knownFingerprintSet.add(fp);
        guestsToUpload.push({
          originalGuestId: guestEntry.id,
          entry: authoredGuestDiary,
        });
      }

      // Step 2: Upload any local owned diaries that aren't in Supabase yet
      const unsyncedLocalDiaries = localOwnedDiaries.filter(
        (d) => !remoteMyIds.has(d.id),
      );

      let uploadedCount = 0;
      let uploadError: string | null = null;

      for (const localDiary of unsyncedLocalDiaries) {
        const err = await syncUpsertDiaryToSupabase(
          userId,
          localDiary,
          remoteData.profile ?? fallbackForUser,
        );
        if (err) {
          uploadError = err;
          break;
        }
        uploadedCount += 1;
      }

      if (activeAuthIdRef.current !== userId) {
        return;
      }

      // Step 2b: Upload new guest diaries into Supabase (preserve any failed guest entries in localStorage)
      const succeededGuestEntries: DiaryEntry[] = [];
      const succeededOriginalGuestIds: string[] = [];
      const failedGuestItems: {
        originalGuestId: string;
        entry: DiaryEntry;
        error: string;
      }[] = [];

      for (const item of guestsToUpload) {
        const err = await syncUpsertDiaryToSupabase(
          userId,
          item.entry,
          remoteData.profile ?? fallbackForUser,
        );
        if (err) {
          failedGuestItems.push({...item, error: err});
        } else {
          succeededGuestEntries.push(item.entry);
          succeededOriginalGuestIds.push(item.originalGuestId);
          mergedDiaryIds.add(item.entry.id);
          mergedDiaryIds.add(item.originalGuestId);
          mergedFingerprints.add(getDiaryMergeFingerprint(item.entry));
        }
      }

      if (activeAuthIdRef.current !== userId) {
        return;
      }

      // Remove only deduplicated or successfully uploaded guest diaries; keep failed ones untouched!
      const idsToClearFromGuestStorage = [
        ...alreadyMergedGuestIds,
        ...succeededOriginalGuestIds,
      ];
      if (idsToClearFromGuestStorage.length > 0) {
        const remainingGuests = removeGuestDiariesByIds(
          idsToClearFromGuestStorage,
        );
        setGuestDiaries(remainingGuests);
      } else {
        setGuestDiaries(loadGuestDiaries());
      }

      saveMergedGuestMeta(userId, {
        fingerprints: Array.from(mergedFingerprints),
        diaryIds: Array.from(mergedDiaryIds),
      });

      // Re-fetch from Supabase if new diaries were uploaded so server timestamps/state match
      if (uploadedCount > 0 || succeededGuestEntries.length > 0) {
        const refreshed = await loadUserSnapshotFromSupabase(
          userId,
          fallbackForUser,
        );
        if (activeAuthIdRef.current !== userId) {
          return;
        }
        if (refreshed.data && !refreshed.error) {
          remoteData = refreshed.data;
        }
      }

      setIsSyncing(false);

      // Step 3: Merge remote + any still-unsynced local diaries + newly merged guest diaries (never wipe local!)
      const remoteMyDiaries = remoteData.diaries.filter((d) =>
        isOwnedByActor(d, userId),
      );
      const remoteIdsAfterUpload = new Set(remoteMyDiaries.map((d) => d.id));
      const remainingLocalOnly = localOwnedDiaries.filter(
        (d) => !remoteIdsAfterUpload.has(d.id),
      );
      const mergedGuestFallback = succeededGuestEntries.filter(
        (d) => !remoteIdsAfterUpload.has(d.id),
      );

      const mergedMyDiaries = [
        ...mergedGuestFallback,
        ...remainingLocalOnly,
        ...remoteMyDiaries,
      ];
      const otherRemoteDiaries = remoteData.diaries.filter(
        (d) => !isOwnedByActor(d, userId),
      );

      const realWritingDays = computeWritingDaysFromDiaries(mergedMyDiaries);
      const resolvedProfile: UserProfile = {
        ...(remoteData.profile ?? fallbackForUser),
        writingDays: realWritingDays,
      };

      setUserProfile(resolvedProfile);
      saveUserProfileCache(userId, resolvedProfile);

      setMyDiaries(mergedMyDiaries);
      saveUserDiariesCache(userId, mergedMyDiaries);

      setWallDiaries([...mergedMyDiaries, ...otherRemoteDiaries]);

      setUnlockedConnections(remoteData.connections);
      saveUserConnectionsCache(userId, remoteData.connections);

      setPendingGlimmers(remoteData.incomingGlimmers);

      if (succeededGuestEntries.length > 0) {
        void syncProfileToSupabase(userId, resolvedProfile);
      }

      if (failedGuestItems.length > 0) {
        setMergeFeedback({
          type: 'error',
          count: failedGuestItems.length,
          errorDetail: failedGuestItems[0].error,
        });
      } else if (succeededGuestEntries.length > 0) {
        setMergeFeedback({
          type: 'success',
          count: succeededGuestEntries.length,
        });
        setSyncNotice(
          tRef.current('sync.guestMergedSuccess', {
            count: succeededGuestEntries.length,
          }),
        );
      } else if (uploadError) {
        setSyncError(uploadError);
      } else if (showSuccessNotice) {
        setSyncNotice(
          uploadedCount > 0
            ? tRef.current('sync.syncedUploadedNotice', {
                uploaded: uploadedCount,
                total: mergedMyDiaries.length,
              })
            : tRef.current('sync.syncedAllNotice', {
                total: mergedMyDiaries.length,
              }),
        );
      }
    },
    [],
  );

  const loadPublicWall = useCallback(async () => {
    setIsPublicWallLoading(true);
    const {diaries, error} = await loadPublicDiariesFromSupabase();
    if (activeAuthIdRef.current !== null) {
      setIsPublicWallLoading(false);
      return;
    }
    setIsPublicWallLoading(false);
    setWallDiaries(diaries);
    if (error) {
      setSyncError(tRef.current('sync.publicWallLoadError', {error}));
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      if (!hasSeenWelcomeHint()) {
        setIsWelcomeVisible(true);
      }
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({data: {session}}) => {
      if (!mounted) return;
      const nextId = session?.user?.id ?? null;
      const nextEmail = session?.user?.email ?? null;
      const metaNickname =
        typeof session?.user?.user_metadata?.nickname === 'string'
          ? session.user.user_metadata.nickname
          : undefined;

      activeAuthIdRef.current = nextId;
      setAuthUserId(nextId);
      setAuthEmail(nextEmail);
      resetStateForAccount(nextId, metaNickname, nextEmail);

      if (nextId) {
        void syncFromCloud(nextId, metaNickname, false, nextEmail);
      } else {
        if (!hasSeenWelcomeHint()) {
          setIsWelcomeVisible(true);
        }
        void loadPublicWall();
      }
    });

    const {
      data: {subscription},
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const nextId = session?.user?.id ?? null;
      const nextEmail = session?.user?.email ?? null;
      const metaNickname =
        typeof session?.user?.user_metadata?.nickname === 'string'
          ? session.user.user_metadata.nickname
          : undefined;

      const userChanged = activeAuthIdRef.current !== nextId;
      activeAuthIdRef.current = nextId;
      setAuthUserId(nextId);
      setAuthEmail(nextEmail);

      if (userChanged) {
        resetStateForAccount(nextId, metaNickname, nextEmail);
        if (nextId) {
          setIsAuthModalOpen(false);
          markWelcomeHintSeen();
          setIsWelcomeVisible(false);
          void syncFromCloud(nextId, metaNickname, false, nextEmail);
        } else {
          void loadPublicWall();
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadPublicWall, resetStateForAccount, syncFromCloud]);

  useEffect(() => {
    return () => {
      clearPendingTimers();
    };
  }, [clearPendingTimers]);

  const handleDismissWelcome = useCallback(() => {
    markWelcomeHintSeen();
    setIsWelcomeVisible(false);
  }, []);

  const handleStartWritingFromWelcome = useCallback(() => {
    markWelcomeHintSeen();
    setIsWelcomeVisible(false);
    setActiveTab('write');
  }, []);

  const showUnlockBanner = useCallback(
    (partnerId: string, partnerName: string) => {
      setBannerInfo({partnerId, partnerName});
      if (bannerTimerRef.current) {
        window.clearTimeout(bannerTimerRef.current);
      }
      bannerTimerRef.current = window.setTimeout(() => {
        setBannerInfo(null);
      }, 6500);
    },
    [],
  );

  const todayDateStr = formatTodayDateKey();
  const mergedGuestIdSet = authUserId
    ? new Set(loadMergedGuestMeta(authUserId).diaryIds)
    : new Set<string>();

  const todaysDiary = authUserId
    ? myDiaries.find(
        (d) =>
          isOwnedByActor(d, authUserId) &&
          !mergedGuestIdSet.has(d.id) &&
          (d.publishedDate === todayDateStr || d.entryDate === todayDateStr),
      ) ?? null
    : null;

  const incrementFoxInteractionIfTarget = useCallback(
    (targetPartnerId: string, triggerBubble: boolean) => {
      const currentAuthId = activeAuthIdRef.current;
      if (!currentAuthId) return;
      const currentState = foxTamingStateRef.current;
      if (currentState.partnerId !== targetPartnerId) return;

      const nextCount =
        (currentState.countsByPartner[targetPartnerId] ?? 0) + 1;
      const nextState: FoxTamingState = {
        ...currentState,
        countsByPartner: {
          ...currentState.countsByPartner,
          [targetPartnerId]: nextCount,
        },
      };
      foxTamingStateRef.current = nextState;
      setFoxTamingState(nextState);
      saveFoxTamingState(currentAuthId, nextState);

      if (triggerBubble) {
        triggerCompanionEvent({
          target: 'fox',
          foxStage: getFoxTamingStage(nextCount),
        });
      }
    },
    [triggerCompanionEvent],
  );

  const handleSelectFoxPartner = useCallback(
    (partnerId: string, partnerName: string) => {
      if (!authUserId) return;
      const prev = foxTamingStateRef.current;
      const existingCount = prev.countsByPartner[partnerId] ?? 0;
      const nextState: FoxTamingState = {
        ...prev,
        partnerId,
        partnerName,
      };
      foxTamingStateRef.current = nextState;
      setFoxTamingState(nextState);
      saveFoxTamingState(authUserId, nextState);
      triggerCompanionEvent({
        target: 'fox',
        foxStage: getFoxTamingStage(existingCount),
      });
    },
    [authUserId, triggerCompanionEvent],
  );

  const handleFoxRitualSitCloser = useCallback(
    (partnerId: string) => {
      if (!authUserId) return;
      const prev = foxTamingStateRef.current;
      if (prev.lastRitualDateByPartner[partnerId] === todayDateStr) return;

      const nextCount = (prev.countsByPartner[partnerId] ?? 0) + 1;
      const nextState: FoxTamingState = {
        ...prev,
        countsByPartner: {
          ...prev.countsByPartner,
          [partnerId]: nextCount,
        },
        lastRitualDateByPartner: {
          ...prev.lastRitualDateByPartner,
          [partnerId]: todayDateStr,
        },
      };
      foxTamingStateRef.current = nextState;
      setFoxTamingState(nextState);
      saveFoxTamingState(authUserId, nextState);
      triggerCompanionEvent({
        target: 'fox',
        foxStage: getFoxTamingStage(nextCount),
      });
    },
    [authUserId, todayDateStr, triggerCompanionEvent],
  );

  const handleToggleReaction = async (
    diaryId: string,
    reaction: ReactionKey,
  ) => {
    if (!authUserId) {
      showSafetyFeedback(t('authPrompt.react'));
      setIsAuthModalOpen(true);
      return;
    }

    const targetDiary = wallDiaries.find((d) => d.id === diaryId);
    if (!targetDiary || isOwnedByActor(targetDiary, authUserId)) return;

    if (pendingReactionRef.current.has(diaryId)) return;

    const now = Date.now();
    const lastReactionAt = lastReactionAtRef.current.get(diaryId) ?? 0;
    if (now - lastReactionAt < SUBMIT_COOLDOWN_MS) {
      showSafetyFeedback(t('validation.cooldownActive'));
      return;
    }

    const requestAuthId = authUserId;
    pendingReactionRef.current.add(diaryId);
    setPendingReactionDiaryIds((prev) =>
      prev.includes(diaryId) ? prev : [...prev, diaryId],
    );

    try {
      const prevReaction = targetDiary.myReaction ?? null;
      const isDeselecting = prevReaction === reaction;
      const nextReaction = isDeselecting ? null : reaction;

      setWallDiaries((prev) =>
        prev.map((d) =>
          d.id === diaryId ? {...d, myReaction: nextReaction} : d,
        ),
      );

      setSyncError(null);
      const err = await syncReactionToSupabase(
        requestAuthId,
        diaryId,
        targetDiary.authorId,
        nextReaction,
      );

      if (activeAuthIdRef.current !== requestAuthId) {
        return;
      }

      if (err) {
        // 保留使用者此次選擇於本機畫面，並清楚提示雲端寫入狀況
        setSyncError(t('sync.reactionCloudError', {error: err}));
        return;
      }

      if (nextReaction) {
        triggerCompanionEvent({target: 'rose', reaction: nextReaction});
        incrementFoxInteractionIfTarget(targetDiary.authorId, false);
      }

      // Re-read latest reactions & connections from Supabase to evaluate mutual unlock
      const refreshed = await loadUserSnapshotFromSupabase(
        requestAuthId,
        userProfile,
      );

      if (activeAuthIdRef.current !== requestAuthId) {
        return;
      }

      if (refreshed.error || !refreshed.data) {
        if (refreshed.error) {
          setSyncError(
            t('sync.reactionRefreshError', {error: refreshed.error}),
          );
        }
        return;
      }

      const previouslyUnlockedIds = new Set(
        unlockedConnectionsRef.current.map((c) => c.partnerId),
      );
      const remoteData = refreshed.data;

      const remoteMyDiaries = remoteData.diaries.filter((d) =>
        isOwnedByActor(d, requestAuthId),
      );
      const remoteMyIds = new Set(remoteMyDiaries.map((d) => d.id));
      const localOnlyMyDiaries = myDiariesRef.current.filter(
        (d) => isOwnedByActor(d, requestAuthId) && !remoteMyIds.has(d.id),
      );
      const mergedMyDiaries = [...localOnlyMyDiaries, ...remoteMyDiaries];

      const otherRemoteDiaries = remoteData.diaries.filter(
        (d) => !isOwnedByActor(d, requestAuthId),
      );

      setMyDiaries(mergedMyDiaries);
      saveUserDiariesCache(requestAuthId, mergedMyDiaries);
      setWallDiaries([...mergedMyDiaries, ...otherRemoteDiaries]);

      setUnlockedConnections(remoteData.connections);
      saveUserConnectionsCache(requestAuthId, remoteData.connections);
      setPendingGlimmers(remoteData.incomingGlimmers);

      const remoteConnIds = new Set(
        remoteData.connections.map((c) => c.partnerId),
      );
      if (
        nextReaction &&
        remoteConnIds.has(targetDiary.authorId) &&
        !previouslyUnlockedIds.has(targetDiary.authorId)
      ) {
        showUnlockBanner(targetDiary.authorId, targetDiary.authorName);
      }
    } finally {
      pendingReactionRef.current.delete(diaryId);
      setPendingReactionDiaryIds((prev) => prev.filter((id) => id !== diaryId));
      lastReactionAtRef.current.set(diaryId, Date.now());
    }
  };

  const handlePublishDiary = async ({
    title,
    content,
    mood,
  }: {
    title: string;
    content: string;
    mood: MoodTag;
  }): Promise<boolean> => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    const meaningfulContent = cleanContent.replace(/[\r\n]+/g, '').trim();

    if (!cleanTitle) {
      setSyncError(t('write.errorTitle'));
      return false;
    }
    if (
      !cleanContent ||
      cleanContent.length < MIN_DIARY_CONTENT_LEN ||
      meaningfulContent.length < MIN_DIARY_CONTENT_LEN
    ) {
      setSyncError(
        t('validation.minContentLength', {min: MIN_DIARY_CONTENT_LEN}),
      );
      return false;
    }

    if (isPublishingDiaryRef.current) return false;

    const signature = `${authUserId ?? 'guest'}|${mood}|${cleanTitle}|${cleanContent}`;
    const now = Date.now();
    if (
      lastPublishedDiaryRef.current &&
      lastPublishedDiaryRef.current.signature === signature &&
      now - lastPublishedDiaryRef.current.at < SUBMIT_COOLDOWN_MS
    ) {
      showSafetyFeedback(t('validation.cooldownActive'));
      return false;
    }

    isPublishingDiaryRef.current = true;
    try {
      if (!authUserId) {
        const newId = generateDiaryId();
        const timeStr = `今天 ${formatCurrentTime()}`;
        const guestEntry: DiaryEntry = {
          id: newId,
          authorId: GUEST_AUTHOR_ID,
          authorName: t('notebook.guestAuthorLabel'),
          createdAt: timeStr,
          publishedDate: todayDateStr,
          entryDate: todayDateStr,
          updatedAt: timeStr,
          isEdited: false,
          mood,
          title: cleanTitle,
          content: cleanContent,
          isMine: true,
          receivedReactions: [],
        };
        const nextGuestDiaries = [guestEntry, ...guestDiaries];
        setGuestDiaries(nextGuestDiaries);
        saveGuestDiaries(nextGuestDiaries);
        lastPublishedDiaryRef.current = {signature, at: Date.now()};
        triggerCompanionEvent({target: 'prince', mood});
        return true;
      }

      if (todaysDiary) {
        setSyncError(t('sync.dailyLimitError'));
        return false;
      }

      const newId = generateDiaryId();
      const timeStr = `今天 ${formatCurrentTime()}`;
      const newEntry: DiaryEntry = {
        id: newId,
        authorId: authUserId,
        userId: authUserId,
        authorName: userProfile.nickname,
        createdAt: timeStr,
        publishedDate: todayDateStr,
        entryDate: todayDateStr,
        updatedAt: timeStr,
        isEdited: false,
        mood,
        title: cleanTitle,
        content: cleanContent,
        isMine: true,
        receivedReactions: [],
      };

      const nextMyDiaries = [newEntry, ...myDiaries];
      setMyDiaries(nextMyDiaries);
      saveUserDiariesCache(authUserId, nextMyDiaries);

      setWallDiaries((prev) => [newEntry, ...prev]);

      const nextWritingDays = computeWritingDaysFromDiaries(nextMyDiaries);
      const nextProfile = {...userProfile, writingDays: nextWritingDays};
      setUserProfile(nextProfile);
      saveUserProfileCache(authUserId, nextProfile);

      setSyncError(null);
      setSyncNotice(null);
      const err = await syncUpsertDiaryToSupabase(
        authUserId,
        newEntry,
        nextProfile,
      );
      if (err) {
        setSyncError(t('sync.publishCloudError', {error: err}));
      } else {
        await syncProfileToSupabase(authUserId, nextProfile);
      }

      lastPublishedDiaryRef.current = {signature, at: Date.now()};
      setActiveFilter('全部');
      setActiveTab('wall');
      setHighlightedDiaryId(newId);
      triggerCompanionEvent({target: 'prince', mood});
      window.scrollTo({top: 0, behavior: 'smooth'});
      return true;
    } finally {
      isPublishingDiaryRef.current = false;
    }
  };

  const handleUpdateTodaysDiary = async ({
    id,
    title,
    content,
    mood,
  }: {
    id: string;
    title: string;
    content: string;
    mood: MoodTag;
  }): Promise<boolean> => {
    if (!authUserId) return false;

    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    const meaningfulContent = cleanContent.replace(/[\r\n]+/g, '').trim();

    if (!cleanTitle) {
      setSyncError(t('card.inlineEditTitleRequired'));
      return false;
    }
    if (
      !cleanContent ||
      cleanContent.length < MIN_DIARY_CONTENT_LEN ||
      meaningfulContent.length < MIN_DIARY_CONTENT_LEN
    ) {
      setSyncError(
        t('validation.minContentLength', {min: MIN_DIARY_CONTENT_LEN}),
      );
      return false;
    }

    if (isUpdatingDiaryRef.current) return false;

    const signature = `${id}|${mood}|${cleanTitle}|${cleanContent}`;
    const now = Date.now();
    if (
      lastUpdatedDiaryRef.current &&
      lastUpdatedDiaryRef.current.signature === signature &&
      now - lastUpdatedDiaryRef.current.at < SUBMIT_COOLDOWN_MS
    ) {
      showSafetyFeedback(t('validation.cooldownActive'));
      return false;
    }

    isUpdatingDiaryRef.current = true;
    try {
      const updatedTimeStr = `今天 ${formatCurrentTime()}`;

      const applyUpdate = (entry: DiaryEntry): DiaryEntry =>
        entry.id === id && isOwnedByActor(entry, authUserId)
          ? {
              ...entry,
              title: cleanTitle,
              content: cleanContent,
              mood,
              isEdited: true,
              updatedAt: updatedTimeStr,
            }
          : entry;

      setMyDiaries((prev) => {
        const next = prev.map(applyUpdate);
        saveUserDiariesCache(authUserId, next);
        return next;
      });
      setWallDiaries((prev) => prev.map(applyUpdate));

      setSyncError(null);
      const err = await syncUpdateDiaryToSupabase(authUserId, {
        id,
        title: cleanTitle,
        content: cleanContent,
        mood,
      });
      if (err) {
        setSyncError(t('sync.updateCloudError', {error: err}));
      }
      lastUpdatedDiaryRef.current = {signature, at: Date.now()};
      return true;
    } finally {
      isUpdatingDiaryRef.current = false;
    }
  };

  const handleJumpToDiary = (diaryId: string) => {
    setActiveFilter('全部');
    setActiveTab('wall');
    setHighlightedDiaryId(diaryId);
  };

  const handleOpenPartnerChat = (partnerId: string) => {
    if (!authUserId) {
      showSafetyFeedback(t('authPrompt.chat'));
      setIsAuthModalOpen(true);
      return;
    }
    setActiveTab('connections');
    setActivePartnerId(partnerId);
    setBannerInfo(null);
  };

  const handleSendMessage = async (
    partnerId: string,
    text: string,
  ): Promise<boolean> => {
    if (!authUserId) return false;
    const cleanText = text.trim();
    if (!cleanText) return false;
    if (isSendingMessageRef.current) return false;

    const now = Date.now();
    if (
      lastSentMessageRef.current &&
      lastSentMessageRef.current.partnerId === partnerId &&
      lastSentMessageRef.current.text === cleanText &&
      now - lastSentMessageRef.current.at < SUBMIT_COOLDOWN_MS
    ) {
      showSafetyFeedback(t('validation.cooldownActive'));
      return false;
    }

    isSendingMessageRef.current = true;
    try {
      const msgId = `msg-${Date.now()}`;
      const timeStr = formatCurrentTime();

      setUnlockedConnections((prev) => {
        const updated = prev.map((conn) =>
          conn.partnerId === partnerId
            ? {
                ...conn,
                messages: [
                  ...conn.messages,
                  {
                    id: msgId,
                    sender: 'me' as const,
                    text: cleanText,
                    timestamp: timeStr,
                  },
                ],
              }
            : conn,
        );
        saveUserConnectionsCache(authUserId, updated);
        return updated;
      });

      setSyncError(null);
      const err = await syncMessageToSupabase(authUserId, partnerId, cleanText);
      if (err) {
        setSyncError(t('sync.messageSendError', {error: err}));
      } else {
        incrementFoxInteractionIfTarget(partnerId, true);
      }
      lastSentMessageRef.current = {
        partnerId,
        text: cleanText,
        at: Date.now(),
      };
      return true;
    } finally {
      isSendingMessageRef.current = false;
    }
  };

  const handleUpdateProfile = ({
    nickname,
    bio,
  }: {
    nickname: string;
    bio: string;
  }) => {
    if (!authUserId) return;

    const realWritingDays = computeWritingDaysFromDiaries(myDiaries);
    const updatedProfile = {
      ...userProfile,
      nickname,
      bio,
      writingDays: realWritingDays,
    };
    setUserProfile(updatedProfile);
    saveUserProfileCache(authUserId, updatedProfile);

    setMyDiaries((prev) => {
      const next = prev.map((d) =>
        isOwnedByActor(d, authUserId) ? {...d, authorName: nickname} : d,
      );
      saveUserDiariesCache(authUserId, next);
      return next;
    });
    setWallDiaries((prev) =>
      prev.map((d) =>
        isOwnedByActor(d, authUserId) ? {...d, authorName: nickname} : d,
      ),
    );

    void syncProfileToSupabase(authUserId, updatedProfile).then((err) => {
      if (err) setSyncError(err);
    });
  };

  const handleSignIn = async (
    email: string,
    password: string,
  ): Promise<AuthActionResult> => {
    if (!supabase) {
      return {
        error: t('app.supabaseMissingEnv', {
          diagnostic: getSupabaseEnvDiagnostic(),
        }),
      };
    }
    try {
      const {error} = await supabase.auth.signInWithPassword({email, password});
      if (error) {
        return {error: error.message};
      }
      return {error: null};
    } catch (err) {
      return {
        error:
          err instanceof Error
            ? err.message
            : t('app.signInFailedFallback'),
      };
    }
  };

  const handleSignUp = async (
    email: string,
    password: string,
    nickname?: string,
  ): Promise<AuthActionResult> => {
    if (!supabase) {
      return {
        error: t('app.supabaseMissingEnv', {
          diagnostic: getSupabaseEnvDiagnostic(),
        }),
      };
    }
    try {
      const emailFallbackNick = email.split('@')[0]?.trim();
      const cleanNick =
        nickname?.trim() || emailFallbackNick || DEFAULT_EMPTY_PROFILE.nickname;
      const {data, error} = await supabase.auth.signUp({
        email,
        password,
        options: {data: {nickname: cleanNick}},
      });
      if (error) return {error: error.message};

      if (data.user && data.session) {
        await syncProfileToSupabase(data.user.id, {
          ...DEFAULT_EMPTY_PROFILE,
          nickname: cleanNick,
          writingDays: 0,
        });
        return {error: null};
      }

      if (data.user && !data.session) {
        return {
          error: null,
          notice: t('app.signUpVerifyEmailNotice'),
        };
      }

      return {error: null};
    } catch (err) {
      return {
        error:
          err instanceof Error
            ? err.message
            : t('app.signUpFailedFallback'),
      };
    }
  };

  const handleSignOut = async () => {
    activeAuthIdRef.current = null;
    setAuthUserId(null);
    setAuthEmail(null);
    resetStateForAccount(null);
    if (activeTab === 'connections') {
      setActiveTab('wall');
    }
    if (supabase) {
      await supabase.auth.signOut();
      void loadPublicWall();
    }
  };

  const handleManualSync = async () => {
    if (!authUserId) return;
    await syncFromCloud(authUserId, userProfile.nickname, true, authEmail);
  };

  const clearHighlight = useCallback(() => {
    setHighlightedDiaryId(null);
  }, []);

  const showSafetyFeedback = useCallback((message: string) => {
    setSafetyNotice(message);
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
    }
    safetyTimerRef.current = window.setTimeout(() => {
      setSafetyNotice(null);
    }, 5500);
  }, []);

  const handleRequestReport = (target: SafetyTarget) => {
    if (!authUserId) {
      showSafetyFeedback(t('authPrompt.report'));
      setIsAuthModalOpen(true);
      return;
    }
    setReportTarget(target);
  };

  const handleRequestBlock = (target: SafetyTarget) => {
    if (!authUserId) {
      showSafetyFeedback(t('authPrompt.block'));
      setIsAuthModalOpen(true);
      return;
    }
    setBlockTarget(target);
  };

  const handleSubmitReport = (reason: string, details: string) => {
    if (reportTarget && supabase && authUserId) {
      void supabase
        .from('reports')
        .insert({
          reporter_id: authUserId,
          reported_user_id: reportTarget.targetUserId,
          diary_id: reportTarget.diaryId ?? null,
          reason,
          details: details || null,
        })
        .then(() => {
          // Best-effort persistence if reports table exists
        });
    }
    setReportTarget(null);
    showSafetyFeedback(t('safety.reportSubmittedNotice'));
  };

  const handleConfirmBlock = () => {
    if (!blockTarget) return;
    const {targetUserId, targetName} = blockTarget;
    const blockedAt = formatCurrentTime();
    setBlockedUsers((prev) => {
      const exists = prev.some((u) => u.userId === targetUserId);
      const next = exists
        ? prev
        : [...prev, {userId: targetUserId, name: targetName || '匿名筆友', blockedAt}];
      if (authUserId) {
        saveUserBlockedUsersCache(authUserId, next);
      }
      return next;
    });
    if (activePartnerId === targetUserId) {
      setActivePartnerId(null);
    }
    if (bannerInfo?.partnerId === targetUserId) {
      setBannerInfo(null);
    }
    setBlockTarget(null);
    const resolvedTargetName =
      !targetName || targetName === '匿名筆友'
        ? t('app.anonymousPenpal')
        : targetName;
    showSafetyFeedback(t('safety.blockedNotice', {name: resolvedTargetName}));
  };

  const handleUnblockUser = (userId: string) => {
    const target = blockedUsers.find((u) => u.userId === userId);
    setBlockedUsers((prev) => {
      const next = prev.filter((u) => u.userId !== userId);
      if (authUserId) {
        saveUserBlockedUsersCache(authUserId, next);
      }
      return next;
    });
    const resolvedName =
      !target?.name || target.name === '匿名筆友'
        ? t('app.anonymousPenpal')
        : target.name;
    showSafetyFeedback(t('safety.unblockedNotice', {name: resolvedName}));
  };

  const blockedSet = new Set(blockedUsers.map((u) => u.userId));
  const visibleWallDiaries = wallDiaries.filter(
    (d) => !blockedSet.has(d.authorId),
  );
  const visiblePendingGlimmers = pendingGlimmers.filter(
    (g) => !blockedSet.has(g.fromAuthorId),
  );
  const visibleConnections = unlockedConnections.filter(
    (c) => !blockedSet.has(c.partnerId),
  );

  const companionStats: CompanionProgressStats = {
    isLoggedIn: Boolean(authUserId),
    diaryCount: authUserId ? myDiaries.length : 0,
    connectionUserCount: authUserId
      ? new Set(unlockedConnections.map((c) => c.partnerId)).size
      : 0,
    reactionCount: authUserId
      ? wallDiaries.filter(
          (d) => !isOwnedByActor(d, authUserId) && Boolean(d.myReaction),
        ).length
      : 0,
  };

  const companionStage = getCompanionStage(
    companionStats.isLoggedIn ? companionStats.diaryCount : 0,
  );
  const foxInteractionCount = foxTamingState.partnerId
    ? foxTamingState.countsByPartner[foxTamingState.partnerId] ?? 0
    : 0;
  const foxTamingStage = getFoxTamingStage(foxInteractionCount);

  const handleSelectCompanion = useCallback((companion: CompanionKey) => {
    setSelectedCompanion(companion);
    try {
      window.localStorage.setItem('pg_companion', companion);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const handleSelectCompanionFromScene = useCallback(
    (companion: CompanionKey) => {
      handleSelectCompanion(companion);
      if (activeTab !== 'wall' && activeTab !== 'notebook') {
        setActiveTab('wall');
      }
      window.setTimeout(() => {
        const el = document.getElementById('glimmer-companion-section');
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'center'});
        }
      }, 100);
    },
    [activeTab, handleSelectCompanion],
  );

  const navItems: {
    key: TabKey;
    label: string;
    icon: typeof Sparkles;
    badgeCount?: number;
  }[] = [
    {key: 'wall', label: t('nav.wall'), icon: Sparkles},
    {key: 'write', label: t('nav.write'), icon: PenLine},
    {
      key: 'connections',
      label: t('nav.connections'),
      icon: HeartHandshake,
      badgeCount: visiblePendingGlimmers.length,
    },
    {key: 'notebook', label: t('nav.notebook'), icon: BookMarked},
  ];

  const isPrivacyRoute =
    currentPath === '/privacy' || currentPath === '/privacy/';

  if (isPrivacyRoute) {
    return <PrivacyPolicyPage onBackHome={() => navigateTo('/')} />;
  }

  return (
    <div className="min-h-screen desktop-backdrop relative">
      <div className="starfield" aria-hidden="true" />
      <div className="shooting-star" aria-hidden="true" />
      <BackgroundPlanets />

      {/* Auth Modal (Sign In / Sign Up) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        isSupabaseReady={isSupabaseConfigured}
        onClose={() => setIsAuthModalOpen(false)}
        onNavigateToPrivacy={() => navigateTo('/privacy')}
        onSignIn={handleSignIn}
        onSignUp={handleSignUp}
      />

      {/* Safety Report & Block Modals */}
      <SafetyModals
        reportTarget={reportTarget}
        blockTarget={blockTarget}
        onCloseReport={() => setReportTarget(null)}
        onSubmitReport={handleSubmitReport}
        onCloseBlock={() => setBlockTarget(null)}
        onConfirmBlock={handleConfirmBlock}
      />

      {/* Mutual Unlock Notification Banner */}
      <UnlockBanner
        partnerName={bannerInfo?.partnerName ?? null}
        onDismiss={() => setBannerInfo(null)}
        onGoToChat={() => {
          if (bannerInfo) {
            handleOpenPartnerChat(bannerInfo.partnerId);
          }
        }}
      />

      {/* Mobile-First Centered App Shell */}
      <div className="relative z-10 max-w-[480px] lg:max-w-[1120px] mx-auto min-h-screen bg-[#101935]/85 backdrop-blur-[2px] sm:border-x sm:border-[#33406E] sm:shadow-[0_12px_48px_rgba(2,6,20,0.16)] flex flex-col">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 bg-[#101935]/95 backdrop-blur-sm border-b border-[#33406E] px-3 sm:px-4 lg:px-8 py-2 sm:py-0 sm:h-[56px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center justify-between gap-2 min-w-0 min-h-[34px]">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src="/prince-icon.png"
                alt={t('app.title')}
                className="w-8 h-8 rounded-lg object-cover shrink-0"
              />
              <div className="flex items-baseline gap-2 min-w-0">
                <h1 className="font-serif text-[16px] sm:text-[18px] font-semibold text-[#F4EFE0] tracking-wide whitespace-nowrap shrink-0">
                  {t('app.title')}
                </h1>
                <span className="hidden sm:inline text-[12px] text-[#C6CCE0] tracking-wider whitespace-nowrap">
                  {t('app.subtitle')}
                </span>
                <SparkleStar className="pg-sparkle hidden h-3.5 w-3.5 sm:block" />
              </div>
            </div>

            {/* Account / Sign-in on top row for < 640px */}
            <div className="flex sm:hidden items-center shrink-0">
              {authUserId ? (
                <span className="text-xs text-[#A9B2D0] whitespace-nowrap max-w-[120px] truncate">
                  {userProfile.nickname === '匿名筆友'
                    ? t('app.anonymousPenpal')
                    : userProfile.nickname}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(true)}
                  className="min-h-[34px] px-2.5 rounded-[8px] text-xs text-[#D9B36A] hover:text-[#F4EFE0] hover:bg-[#182142] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  {t('app.signIn')}
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-1.5 shrink-0 min-h-[34px]">
            <div className="hidden md:flex items-center gap-2 sm:gap-1.5 shrink-0">
              <BgmToggle />
              <PWAInstallButton variant="compact" />
            </div>
            <div
              role="group"
              aria-label={t('app.langSwitcherLabel')}
              className="inline-flex items-center p-0.5 rounded-[8px] border border-[#D9B36A]/35 bg-[#182142] shrink-0"
            >
              {SUPPORTED_LANGUAGES.map((langCode) => {
                const isSelected = language === langCode;
                return (
                  <button
                    key={langCode}
                    type="button"
                    onClick={() => setLanguage(langCode)}
                    aria-pressed={isSelected}
                    className={`min-h-[28px] px-2 sm:px-1.5 rounded-[6px] text-[11px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#D9B36A] text-[#1A1408] font-semibold'
                        : 'text-[#D9B36A] hover:bg-[#2A3560]'
                    }`}
                  >
                    {LANGUAGE_LABELS[langCode]}
                  </button>
                );
              })}
            </div>
            {/* Account / Sign-in at end of single row for >= 640px */}
            <div className="hidden sm:flex items-center shrink-0">
              {authUserId ? (
                <span className="text-xs text-[#A9B2D0] whitespace-nowrap max-w-[72px] truncate">
                  {userProfile.nickname === '匿名筆友'
                    ? t('app.anonymousPenpal')
                    : userProfile.nickname}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(true)}
                  className="min-h-[34px] px-2 rounded-[8px] text-xs text-[#D9B36A] hover:text-[#F4EFE0] hover:bg-[#182142] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  {t('app.signIn')}
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Visible Sync Error Alert (only shown if a Supabase write/read fails) */}
        {syncError && (
          <div
            role="alert"
            className="bg-[#E08A6D]/10 border-b border-[#E08A6D]/25 px-4 py-2.5 flex items-start justify-between gap-2 text-xs text-[#E08A6D]"
          >
            <span className="leading-relaxed break-all">
              {t('sync.cloudErrorPreserveLocal', {error: syncError})}
            </span>
            <button
              type="button"
              onClick={() => setSyncError(null)}
              aria-label={t('app.closeAlert')}
              className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded hover:bg-[#E08A6D]/10 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Guest Local Diaries Auto-Merge Notice / Error */}
        {mergeFeedback && (
          <div
            role={mergeFeedback.type === 'error' ? 'alert' : 'status'}
            className={`border-b px-4 py-2.5 flex items-start justify-between gap-2 text-xs ${
              mergeFeedback.type === 'error'
                ? 'bg-[#E08A6D]/10 border-[#E08A6D]/25 text-[#E08A6D]'
                : 'bg-[#182142] border-[#D9B36A]/30 text-[#D9B36A]'
            }`}
          >
            <span className="leading-relaxed">
              {mergeFeedback.type === 'error'
                ? t('sync.guestMergeCloudError', {
                    count: mergeFeedback.count,
                    error: mergeFeedback.errorDetail ?? '',
                  })
                : t('sync.guestMergedSuccess', {count: mergeFeedback.count})}
            </span>
            <button
              type="button"
              onClick={() => setMergeFeedback(null)}
              aria-label={t('app.closeAlert')}
              className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded hover:bg-white/5 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Safety Report / Block / Login Prompt Notice */}
        {safetyNotice && (
          <div
            role="status"
            className="bg-[#93A7DE]/10 border-b border-[#93A7DE]/25 px-4 py-2.5 flex items-center justify-between gap-2 text-xs text-[#F4EFE0]"
          >
            <span className="leading-relaxed">{safetyNotice}</span>
            <button
              type="button"
              onClick={() => setSafetyNotice(null)}
              aria-label={t('app.closeAlert')}
              className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded hover:bg-[#93A7DE]/10 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Mobile (< 768px) Unlocked Companions Top Edge Strip */}
        <CompanionScene
          stats={companionStats}
          variant="mobile-top-strip"
          foxTamingStage={foxTamingStage}
          activeEvent={companionEvent}
          onDismissEvent={() => setCompanionEvent(null)}
          onSelectCompanion={handleSelectCompanionFromScene}
        />

        {/* First-visit hint, inline so it never covers content */}
        <div className="px-4 lg:px-8">
          <WelcomeHintCard
            isOpen={isWelcomeVisible}
            onDismiss={handleDismissWelcome}
            onStartWriting={handleStartWritingFromWelcome}
          />
        </div>

        {/* Scrollable Main Content */}
        <main className={`flex-1 px-4 lg:px-8 pb-6 w-full ${activeTab === 'wall' ? '' : 'lg:max-w-[800px] lg:mx-auto'}`}>
          {activeTab === 'wall' && (
            <DiaryWall
              diaries={visibleWallDiaries}
              currentUserId={authUserId}
              currentUserName={authUserId ? userProfile.nickname : null}
              companionStats={companionStats}
              selectedCompanion={selectedCompanion}
              foxTamingStage={foxTamingStage}
              foxPartnerName={foxTamingState.partnerName}
              activeEvent={companionEvent}
              onSelectCompanion={handleSelectCompanion}
              isLoading={isPublicWallLoading}
              todayDateStr={todayDateStr}
              activeFilter={activeFilter}
              onSelectFilter={setActiveFilter}
              pendingGlimmers={visiblePendingGlimmers}
              unlockedConnections={visibleConnections}
              highlightedDiaryId={highlightedDiaryId}
              pendingReactionDiaryIds={pendingReactionDiaryIds}
              onClearHighlight={clearHighlight}
              onToggleReaction={handleToggleReaction}
              onOpenPartnerChat={handleOpenPartnerChat}
              onUpdateTodaysDiary={handleUpdateTodaysDiary}
              onGoToWriteOrSignIn={() => {
                setActiveTab('write');
              }}
              onOpenSignIn={() => setIsAuthModalOpen(true)}
              onReportAuthor={handleRequestReport}
              onBlockAuthor={handleRequestBlock}
            />
          )}

          {activeTab === 'write' && (
            <WriteDiary
              isAuthenticated={Boolean(authUserId)}
              todayDateStr={todayDateStr}
              todaysDiary={todaysDiary}
              guestDiaryCount={guestDiaries.length}
              onPublishDiary={handlePublishDiary}
              onUpdateTodaysDiary={handleUpdateTodaysDiary}
              onGoToSignIn={() => setIsAuthModalOpen(true)}
              onViewLocalNotebook={() => setActiveTab('notebook')}
            />
          )}

          {activeTab === 'connections' && (
            <ConnectionsTab
              pendingGlimmers={visiblePendingGlimmers}
              unlockedConnections={visibleConnections}
              activePartnerId={activePartnerId}
              foxTamingState={foxTamingState}
              foxTamingStage={foxTamingStage}
              companionStage={companionStage}
              todayDateStr={todayDateStr}
              onSelectFoxPartner={handleSelectFoxPartner}
              onFoxRitualSitCloser={handleFoxRitualSitCloser}
              onSelectPartner={setActivePartnerId}
              onJumpToDiary={handleJumpToDiary}
              onSendMessage={handleSendMessage}
              onReportPartner={handleRequestReport}
              onBlockPartner={handleRequestBlock}
            />
          )}

          {activeTab === 'notebook' && (
            <MyNotebookTab
              currentUserId={authUserId}
              profile={userProfile}
              myDiaries={myDiaries}
              guestDiaries={guestDiaries}
              companionStats={companionStats}
              selectedCompanion={selectedCompanion}
              foxTamingStage={foxTamingStage}
              foxPartnerName={foxTamingState.partnerName}
              activeEvent={companionEvent}
              onSelectCompanion={handleSelectCompanion}
              blockedUsers={blockedUsers}
              isSupabaseReady={isSupabaseConfigured}
              authEmail={authEmail}
              isSyncing={isSyncing}
              syncError={syncError}
              syncNotice={syncNotice}
              onUpdateProfile={handleUpdateProfile}
              onUnblockUser={handleUnblockUser}
              onSignIn={handleSignIn}
              onSignUp={handleSignUp}
              onSignOut={handleSignOut}
              onManualSync={handleManualSync}
              onReplayWelcomeHint={() => setIsWelcomeVisible(true)}
            />
          )}
        </main>

        {/* Home Footer with Android APK Download, iPhone PWA Guide & Public Privacy Policy Link */}
        <footer className="relative px-4 pt-4 pb-24 text-center border-t border-[#33406E]/60 space-y-3">
          <img src={`/companions/fox-${companionStage}.png`} alt="" aria-hidden="true" draggable={false} className="hidden sm:block absolute left-2 lg:left-10 bottom-16 w-20 lg:w-28 h-auto object-contain select-none pointer-events-none drop-shadow-[0_6px_12px_rgba(68,54,38,0.24)]" />
          <img src={`/companions/prince-${companionStage}.png`} alt="" aria-hidden="true" draggable={false} className="hidden sm:block absolute right-2 lg:right-10 bottom-16 w-24 lg:w-32 h-auto object-contain select-none pointer-events-none drop-shadow-[0_6px_12px_rgba(68,54,38,0.24)]" />
          {/* 角色身邊的小星星 */}
          <SparkleStar className="pg-sparkle absolute bottom-40 left-16 hidden h-4 w-4 sm:block lg:left-32" />
          <SparkleStar className="pg-sparkle absolute bottom-32 left-6 hidden h-3 w-3 opacity-80 sm:block lg:left-16" style={{animationDelay: '1.1s'}} />
          <SparkleStar className="pg-sparkle absolute right-20 bottom-44 hidden h-4 w-4 sm:block lg:right-40" style={{animationDelay: '0.6s'}} />
          <SparkleStar className="pg-sparkle absolute right-8 bottom-36 hidden h-3 w-3 opacity-80 sm:block lg:right-20" style={{animationDelay: '1.7s'}} />
          <div className="space-y-3">
            <AndroidApkDownloadButton variant="footer" />
            <IOSPwaGuide variant="footer" />
          </div>
          <div className="flex items-center justify-center gap-3 text-[11px] text-[#A9B2D0]">
            <SparkleStar className="h-3 w-3 opacity-80" />
            <span>{t('app.footerBrand')}</span>
            <span aria-hidden="true">·</span>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/privacy');
              }}
              className="text-[#93A7DE] hover:text-[#F4EFE0] underline underline-offset-2 font-medium transition-colors"
            >
              {t('app.privacyPolicy')}
            </a>
          </div>
          <p className="text-[12px] text-[#C6CCE0] leading-relaxed max-w-[560px] mx-auto">
            {t('app.footerTrustNote')}
          </p>
        </footer>

        {/* Fixed Bottom 4-Tab Navigation Bar */}
        <nav
          aria-label={t('nav.ariaLabel')}
          className="fixed bottom-0 lg:bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[480px] lg:max-w-[560px] z-40 h-[64px] bg-[#1C2547]/95 backdrop-blur-md border-t lg:border border-[#33406E] lg:rounded-full lg:shadow-[0_8px_32px_rgba(2,6,20,0.14)] grid grid-cols-4 items-center"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  if (!authUserId && item.key === 'connections') {
                    showSafetyFeedback(t('authPrompt.connections'));
                    setIsAuthModalOpen(true);
                    return;
                  }
                  setActiveTab(item.key);
                  if (item.key !== 'connections') {
                    setActivePartnerId(null);
                  }
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative h-full min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#E08A6D]'
                    : 'text-[#A9B2D0] hover:text-[#F4EFE0]'
                }`}
              >
                <div className="relative">
                  <Icon
                    className="w-[20px] h-[20px]"
                    strokeWidth={isActive ? 2.1 : 1.75}
                  />
                  {typeof item.badgeCount === 'number' &&
                    item.badgeCount > 0 && (
                      <span
                        aria-label={t('nav.badgePending', {
                          count: item.badgeCount,
                        })}
                        className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#E08A6D] text-[#1A1408] text-[10px] font-medium leading-[16px] text-center tabular-nums"
                      >
                        {item.badgeCount}
                      </span>
                    )}
                </div>
                <span
                  className={`text-[11px] whitespace-nowrap leading-none ${
                    isActive ? 'font-medium' : 'font-normal'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

      </div>
    </div>
  );
}
